import {createRemoteJWKSet,jwtVerify,type JWTVerifyGetKey} from 'jose';
import {parseQuery,policy,adaptUpstream,type Resource} from '../src/serving/contracts.ts';
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store','Vercel-CDN-Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Authorization'};
const response=(status:number,data:unknown)=>new Response(JSON.stringify(data),{status,headers});
const https=(raw:string)=>{const u=new URL(raw);if(u.protocol!=='https:'||u.username||u.password||u.hash)throw Error('HTTPS configuration required');return u};
type Config={issuer:string;audience:string;jwks:string;upstream:string;token:string;enabled:Set<Resource>};
function config(env:NodeJS.ProcessEnv):Config{
 const {GOLFDB_AUTH_ISSUER:issuer,GOLFDB_AUTH_AUDIENCE:audience,GOLFDB_AUTH_JWKS_URL:jwks,GOLFDB_API_ORIGIN:upstream,DATA_OPS_API_TOKEN:token}=env;
 if(!issuer||!audience||audience===env.GOLFDB_AUTH_CLIENT_ID||!jwks||!upstream||!token||token.length<32)throw Error('Gateway not configured');
 https(issuer);https(jwks);const u=https(upstream);if(u.pathname!=='/'||u.search)throw Error('Backend origin required');
 const enabled=new Set((env.GOLFDB_SERVING_ENABLED??'').split(',').filter(Boolean) as Resource[]);
 return {issuer,audience,jwks,upstream:u.origin,token,enabled};
}
function concat(chunks:Uint8Array[],size:number){const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length}return bytes}
const resolvers=new Map<string,ReturnType<typeof createRemoteJWKSet>>();
export function publicAuthConfig(env:NodeJS.ProcessEnv){
 const authority=env.GOLFDB_AUTH_ISSUER,client_id=env.GOLFDB_AUTH_CLIENT_ID,audience=env.GOLFDB_AUTH_AUDIENCE;
 if(!authority||!client_id||!audience||client_id===audience)return null;
 https(authority);return {authority,client_id,audience,scope:'openid profile '+Object.values(policy).map(p=>p.scope).join(' ')};
}
export function makeGateway(env:NodeJS.ProcessEnv=process.env,fetcher:typeof fetch=fetch,keyResolver?:JWTVerifyGetKey){
 return async(request:Request):Promise<Response>=>{
  if(request.method!=='GET')return response(405,{error:'method_not_allowed'});
  let q;try{q=parseQuery(new URL(request.url).searchParams)}catch{return response(400,{error:'invalid_query'})}
  let c:Config;try{c=config(env)}catch{return response(503,{error:'gateway_not_configured'})}
  const auth=request.headers.get('Authorization');
  if(!auth||!/^Bearer [A-Za-z0-9._-]+$/.test(auth)||auth.length>8192)return response(401,{error:'authentication_required'});
  let payload;
  try{
   let resolver=keyResolver;
   if(!resolver){if(!resolvers.has(c.jwks))resolvers.set(c.jwks,createRemoteJWKSet(https(c.jwks),{timeoutDuration:5000,cooldownDuration:30000}));resolver=resolvers.get(c.jwks)!}
   ({payload}=await jwtVerify(auth.slice(7),resolver as JWTVerifyGetKey,{issuer:c.issuer,audience:c.audience,algorithms:['RS256','ES256'],requiredClaims:['sub','exp','iat'],maxTokenAge:'15m',clockTolerance:5}));
   if(typeof payload.sub!=='string'||!payload.sub)throw Error('Subject required');
  }catch{return response(401,{error:'invalid_access_token'})}
  // Explicit resource grants only. A generic identity token cannot access data.
  const scopes=typeof payload.scope==='string'?payload.scope.split(/\s+/):[];
  if(!scopes.includes(policy[q.resource].scope))return response(403,{error:'insufficient_scope'});
  if(!c.enabled.has(q.resource))return response(503,{error:'resource_not_enabled'});
  try{
   const url=new URL(policy[q.resource].upstream,c.upstream);
   url.searchParams.set('limit',String(q.limit));url.searchParams.set('offset',String(q.offset));if(q.season!==undefined)url.searchParams.set('season',String(q.season));
   const upstream=await fetcher(url,{method:'GET',headers:{Authorization:'Bearer '+c.token,Accept:'application/json'},redirect:'error',cache:'no-store',signal:AbortSignal.timeout(12000)});
   if(!upstream.ok||!upstream.headers.get('content-type')?.includes('application/json'))return response(upstream.status===404?503:502,{error:'upstream_unavailable'});
   const reader=upstream.body?.getReader();if(!reader)return response(502,{error:'invalid_upstream'});
   const chunks:Uint8Array[]=[];let size=0;for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>1_000_000){await reader.cancel();return response(502,{error:'response_too_large'})}chunks.push(value)}
   const data=JSON.parse(new TextDecoder().decode(concat(chunks,size)));
   return response(200,adaptUpstream(q,data));
  }catch{return response(502,{error:'invalid_or_unavailable_upstream'})}
 };
}
