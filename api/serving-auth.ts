import {publicAuthConfig} from '../server/serving-gateway.ts';
// Only public OIDC metadata, never a token or secret.
export default {fetch(request:Request){
 const headers={'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
 if(request.method!=='GET')return new Response(JSON.stringify({error:'method_not_allowed'}),{status:405,headers});
 try{const config=publicAuthConfig(process.env);return new Response(JSON.stringify(config??{error:'identity_provider_not_configured'}),{status:config?200:503,headers})}catch{return new Response(JSON.stringify({error:'invalid_identity_configuration'}),{status:503,headers})}
}};
