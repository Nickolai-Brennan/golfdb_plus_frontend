import type {UserManager,User} from 'oidc-client-ts';
import {ServingCache,ServingError} from './cache';
import type {ServingQuery} from './contracts';
export const servingCache=new ServingCache();
type Session={state:'signed-out'|'authenticating'|'signed-in'|'error';subject?:string;expiresAt?:number;message?:string;epoch:number};
let snapshot:Session={state:'signed-out',epoch:0};
let user:User|null=null,manager:UserManager|null=null,initializing:Promise<UserManager>|null=null,callback:Promise<void>|null=null,expiry:ReturnType<typeof setTimeout>|undefined;
const listeners=new Set<()=>void>();
export const subscribeSession=(fn:()=>void)=>{listeners.add(fn);return()=>{listeners.delete(fn)}};
export const sessionSnapshot=()=>snapshot;
function publish(next:Session){snapshot=next;for(const fn of listeners)fn()}
function reset(message?:string){clearTimeout(expiry);user=null;servingCache.clear();publish({state:'signed-out',epoch:snapshot.epoch+1,message})}
function accept(u:User){
 if(!u.access_token||!u.profile.sub||!u.expires_at||u.expires_at*1000<=Date.now())throw Error('Missing or expired access token.');
 servingCache.clear();user=u;const expiresAt=Math.min(u.expires_at*1000,Date.now()+14*60*1000);publish({state:'signed-in',subject:u.profile.sub,expiresAt,epoch:snapshot.epoch+1});
 clearTimeout(expiry);expiry=setTimeout(()=>reset('Session expired. Sign in again.'),Math.max(0,Math.min(2_147_000_000,expiresAt-Date.now())));
}
async function getManager(){
 if(manager)return manager;
 if(initializing)return initializing;
 initializing=(async()=>{
  const response=await fetch('/api/serving-auth',{cache:'no-store'});
  if(!response.ok)throw Error('Identity provider not configured.');
  const config=await response.json();
  if(typeof config.authority!=='string'||new URL(config.authority).protocol!=='https:'||typeof config.client_id!=='string'||typeof config.audience!=='string'||typeof config.scope!=='string')throw Error('Invalid identity configuration.');
  const {UserManager,WebStorageStateStore,InMemoryWebStorage}=await import('oidc-client-ts');
  manager=new UserManager({authority:config.authority,client_id:config.client_id,redirect_uri:location.origin+'/',response_type:'code',scope:config.scope,
   extraQueryParams:{audience:config.audience},automaticSilentRenew:false,monitorSession:false,loadUserInfo:false,
   userStore:new WebStorageStateStore({store:new InMemoryWebStorage()}),stateStore:new WebStorageStateStore({store:sessionStorage})});
  manager.events.addAccessTokenExpired(()=>reset('Session expired.'));return manager;
 })();
 try{return await initializing}finally{initializing=null}
}
export async function signIn(){
 publish({...snapshot,state:'authenticating',message:undefined});
 try{await (await getManager()).signinRedirect()}catch{publish({...snapshot,state:'error',message:'Identity provider unavailable. Configure the frontend gateway.'})}
}
export function finishLogin(){
 if(callback)return callback;
 const query=new URLSearchParams(location.search);if(!query.has('state')||!query.has('code')&&!query.has('error'))return Promise.resolve();
 publish({...snapshot,state:'authenticating'});
 callback=(async()=>{try{const u=await (await getManager()).signinRedirectCallback();accept(u)}catch{reset('Sign-in failed. Try again.')}finally{history.replaceState(null,'','/#/data');window.dispatchEvent(new HashChangeEvent('hashchange'))}})();
 return callback;
}
export async function signOut(){const m=manager;reset('Signed out locally.');try{await m?.removeUser()}catch{/* local credential and cache already cleared */}}
export async function getServing(q:ServingQuery,force=false){
 if(!user||!snapshot.expiresAt||snapshot.expiresAt<=Date.now()){reset('Sign in to access serving data.');throw new ServingError(401,'Authentication required.')}
 const epoch=snapshot.epoch;
 try{return await servingCache.get(q,user.access_token,snapshot.expiresAt,force)}catch(e){if(snapshot.epoch===epoch&&e instanceof ServingError&&[401,403].includes(e.status))reset('Session rejected. Sign in again.');throw e}
}
