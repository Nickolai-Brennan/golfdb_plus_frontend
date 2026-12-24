import {policy,queryString,validateEnvelope,type ServingQuery,type ServingEnvelope} from './contracts.ts';
export class ServingError extends Error{readonly status:number;constructor(status:number,message:string){super(message);this.status=status}}
export type CacheResult={data:ServingEnvelope;status:'network'|'cache'|'stale';ageMs:number};
type Entry={data:ServingEnvelope;stored:number};
type Pending={promise:Promise<CacheResult>;controller:AbortController};
// Per authenticated browser session, memory only. No shared/CDN/user data persistence.
export class ServingCache{
 private entries=new Map<string,Entry>();
 private pending=new Map<string,Pending>();
 private generation=0;
 private hits=0;private misses=0;private stale=0;
 private token:string|null=null;
 private clock:()=>number;private capacity:number;private fetcher:typeof fetch;
 constructor(clock=()=>Date.now(),capacity=64,fetcher:typeof fetch=fetch){this.clock=clock;this.capacity=capacity;this.fetcher=fetcher}
 clear(){this.token=null;this.generation++;for(const p of this.pending.values())p.controller.abort();this.pending.clear();this.entries.clear();this.hits=0;this.misses=0;this.stale=0}
 stats(){return {entries:this.entries.size,inFlight:this.pending.size,hits:this.hits,misses:this.misses,stale:this.stale}}
 async get(q:ServingQuery,accessToken:string,expiresAt:number,force=false):Promise<CacheResult>{
  if(!accessToken||this.clock()>=expiresAt){this.clear();throw new ServingError(401,'Sign in again.')}
  if(this.token!==accessToken){this.clear();this.token=accessToken}
  const key=queryString(q),entry=this.entries.get(key),age=entry?this.clock()-entry.stored:Infinity,p=policy[q.resource];
  if(!force&&entry&&age<p.ttl){this.entries.delete(key);this.entries.set(key,entry);this.hits++;return {data:entry.data,status:'cache',ageMs:age}}
  if(this.pending.has(key)) {this.hits++;return this.pending.get(key)!.promise}
  if(this.pending.size>=8)throw new ServingError(429,'Too many in-flight requests.');
  this.misses++;const controller=new AbortController(),generation=this.generation;
  const promise=(async()=>{
   try{
    const result=await this.fetcher('/api/serving?'+key,{headers:{Authorization:'Bearer '+accessToken,Accept:'application/json'},cache:'no-store',signal:AbortSignal.any([controller.signal,AbortSignal.timeout(15000)])});
    if(!result.ok)throw new ServingError(result.status,'Serving request failed ('+result.status+').');
    if(!result.headers.get('content-type')?.includes('application/json'))throw new ServingError(422,'Unexpected response type.');
    const data=validateEnvelope(q,await result.json());
    if(generation!==this.generation)throw new ServingError(409,'Cache request cancelled.');
    if(this.clock()>=expiresAt)throw new ServingError(401,'Session expired.');
    this.entries.delete(key);this.entries.set(key,{data,stored:this.clock()});
    while(this.entries.size>this.capacity)this.entries.delete(this.entries.keys().next().value!);
    return {data,status:'network' as const,ageMs:0};
   }catch(error){
    if(generation!==this.generation||controller.signal.aborted)throw new ServingError(409,'Cache request cancelled.');
    if(this.clock()>=expiresAt)throw new ServingError(401,'Session expired.');
    if(error instanceof ServingError&&[401,403].includes(error.status)){this.clear();throw error}
    const transient=error instanceof ServingError?[502,504].includes(error.status):error instanceof TypeError||(error instanceof DOMException&&error.name==='TimeoutError');
    const currentAge=entry?this.clock()-entry.stored:Infinity;
    if(transient&&entry&&currentAge<=p.maxStale){this.stale++;return {data:entry.data,status:'stale' as const,ageMs:currentAge}}
    // Validation errors never cause stale fallback.
    throw error;
   }finally{if(generation===this.generation)this.pending.delete(key)}
  })();
  this.pending.set(key,{promise,controller});return promise;
 }
}
