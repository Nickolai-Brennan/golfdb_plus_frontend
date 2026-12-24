// Local developer-only read adapter. No service token, protected route or new
// public rewrite is exposed in production. Fail closed on non-loopback clients.
const loopbackHost=/^(localhost|127\.0\.0\.1|\[::1\])(:\d{1,5})?$/;
const loopbackAddress=new Set(['127.0.0.1','::1','::ffff:127.0.0.1']);
export function isLocalRequest(req){
 const host=req.headers.host;
 return typeof host==='string'&&loopbackHost.test(host)&&loopbackAddress.has(req.socket.remoteAddress)&&
  (!req.headers.origin||req.headers.origin==='http://'+host||req.headers.origin==='https://'+host)&&
  !['cross-site','same-site'].includes(req.headers['sec-fetch-site']);
}
export function scheduleParams(url){
 if(url.pathname!=='/api/assets/schedule'||[...url.searchParams.keys()].some(k=>!['season','limit','offset'].includes(k)))return null;
 const get=(key,fallback)=>{const all=url.searchParams.getAll(key);if(all.length>1)return NaN;const raw=all[0]??String(fallback);return /^\d+$/.test(raw)?Number(raw):NaN};
 const season=get('season',2027),limit=get('limit',200),offset=get('offset',0);
 if(!Number.isInteger(season)||season<2000||season>2100||!Number.isInteger(limit)||limit<1||limit>200||!Number.isInteger(offset)||offset<0||offset>100000)return null;
 return new URLSearchParams({season:String(season),limit:String(limit),offset:String(offset)});
}
export function assetGateway(apiOrigin){
 return {name:'golfdb-local-asset-gateway',configureServer(server){
  server.middlewares.use(async(req,res,next)=>{
   const url=new URL(req.url||'/', 'http://localhost');
   if(url.pathname!=='/api/assets/schedule')return next();
   const send=(status,value)=>{res.statusCode=status;res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control','private, no-store');res.setHeader('X-Content-Type-Options','nosniff');res.end(JSON.stringify(value))};
   if(req.method!=='GET')return send(405,{detail:'Read only'});
   if(process.env.GOLFDB_ASSET_LOCAL_API!=='1'||!isLocalRequest(req))return send(403,{detail:'Local authorized gateway disabled'});
   const token=process.env.DATA_OPS_API_TOKEN;
   if(!token||token.length<32)return send(503,{detail:'Local backend token not configured'});
   if(apiOrigin.protocol!=='https:'&&!['127.0.0.1','localhost','[::1]'].includes(apiOrigin.hostname))return send(503,{detail:'Backend requires HTTPS or loopback'});
   const query=scheduleParams(url);if(!query)return send(400,{detail:'Invalid schedule parameters'});
   try{
    const upstream=new URL('/api/v1/schedule',apiOrigin);upstream.search=query.toString();
    const result=await fetch(upstream,{headers:{Authorization:'Bearer '+token,Accept:'application/json'},redirect:'error',signal:AbortSignal.timeout(15000)});
    if(!result.ok||!result.headers.get('content-type')?.includes('application/json'))return send(result.status>=400&&result.status<600?result.status:502,{detail:'Upstream schedule unavailable'});
    const reader=result.body?.getReader();if(!reader)return send(502,{detail:'Missing schedule response'});
    const chunks=[];let bytes=0;for(;;){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>1000000){await reader.cancel();return send(502,{detail:'Response exceeds limit'})}chunks.push(Buffer.from(value))}
    const data=JSON.parse(Buffer.concat(chunks).toString('utf8'));if(!Array.isArray(data)||data.length>200)return send(502,{detail:'Unexpected schedule shape'});
    return send(200,data);
   }catch{return send(502,{detail:'Schedule backend unavailable'})}
  });
 }};
}
