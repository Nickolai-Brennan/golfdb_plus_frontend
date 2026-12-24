import {test} from 'node:test';
import assert from 'node:assert/strict';
import {isLocalRequest,scheduleParams} from '../../asset-gateway.js';
test('gateway requires loopback and rejects cross-site, arbitrary paths and duplicate parameters',()=>{
 const local={headers:{host:'localhost:5173'},socket:{remoteAddress:'127.0.0.1'}};
 assert.equal(isLocalRequest(local),true);
 assert.equal(isLocalRequest({...local,headers:{host:'evil.example'}}),false);
 assert.equal(isLocalRequest({...local,headers:{host:'localhost:5173',origin:'https://evil.example'}}),false);
 assert.equal(isLocalRequest({...local,socket:{remoteAddress:'10.0.0.2'}}),false);
 assert.equal(scheduleParams(new URL('http://localhost/api/assets/schedule?season=2027')).get('season'),'2027');
 assert.equal(scheduleParams(new URL('http://localhost/api/assets/schedule?season=2027&season=2028')),null);
 assert.equal(scheduleParams(new URL('http://localhost/api/assets/schedule?limit=201')),null);
 assert.equal(scheduleParams(new URL('http://localhost/api/v1/data-ops/models')),null);
});
import {assetGateway} from '../../asset-gateway.js';
import {createServer} from 'node:http';
const listen=server=>new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const close=server=>new Promise(resolve=>server.close(resolve));
test('local gateway integration calls exact authorized upstream only when explicitly enabled',async()=>{
 const priorFlag=process.env.GOLFDB_ASSET_LOCAL_API,priorToken=process.env.DATA_OPS_API_TOKEN;
 const demoToken='test-only-credential-not-a-real-secret-123';
 let received=null;
 const upstream=createServer((req,res)=>{received={path:req.url,auth:req.headers.authorization};res.setHeader('Content-Type','application/json');res.end('[]')});
 await listen(upstream);
 let middleware;
 assetGateway(new URL('http://127.0.0.1:'+upstream.address().port)).configureServer({middlewares:{use(fn){middleware=fn}}});
 const gateway=createServer((req,res)=>middleware(req,res,()=>{res.statusCode=404;res.end()}));
 await listen(gateway);
 const url='http://127.0.0.1:'+gateway.address().port+'/api/assets/schedule?season=2027';
 try{
  delete process.env.GOLFDB_ASSET_LOCAL_API;
  assert.equal((await fetch(url)).status,403);
  assert.equal(received,null);
  process.env.GOLFDB_ASSET_LOCAL_API='1';process.env.DATA_OPS_API_TOKEN=demoToken;
  const response=await fetch(url);
  assert.equal(response.status,200);assert.deepEqual(await response.json(),[]);
  assert.deepEqual(received,{path:'/api/v1/schedule?season=2027&limit=200&offset=0',auth:'Bearer '+demoToken});
  assert.equal(response.headers.get('cache-control'),'private, no-store');
  assert.equal((await fetch(url,{method:'POST'})).status,405);
  assert.equal((await fetch(url,{headers:{Origin:'https://other.example'}})).status,403);
 }finally{
  if(priorFlag===undefined)delete process.env.GOLFDB_ASSET_LOCAL_API;else process.env.GOLFDB_ASSET_LOCAL_API=priorFlag;
  if(priorToken===undefined)delete process.env.DATA_OPS_API_TOKEN;else process.env.DATA_OPS_API_TOKEN=priorToken;
  await close(gateway);await close(upstream);
 }
});
