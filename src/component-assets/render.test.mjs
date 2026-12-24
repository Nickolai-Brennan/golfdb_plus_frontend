import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';

test('every fixture-ready asset renders with an explicit fixture label',async()=>{
 const server=await createServer({server:{middlewareMode:true},optimizeDeps:{noDiscovery:true,include:[]},appType:'custom'});
 try{
  const {readyAssets}=await server.ssrLoadModule('/src/component-assets/registry.ts');
  const {AssetRenderer}=await server.ssrLoadModule('/src/component-assets/AssetRenderer.tsx');
  for(const asset of readyAssets){
   const html=renderToStaticMarkup(createElement(AssetRenderer,{asset}));
   assert.match(html,/FIXTURE/);
   assert.ok(html.includes(asset.name.replaceAll('&','&amp;')),asset.id);
   assert.doesNotMatch(html,/Planned asset/);
  }
  const imported=renderToStaticMarkup(createElement(AssetRenderer,{asset:readyAssets[0],payload:{headline:'Imported banner',values:[{label:'Text',value:'Imported value'}]},provenance:'IMPORTED'}));
  assert.match(imported,/Imported value/);assert.match(imported,/IMPORTED/);assert.doesNotMatch(imported,/FIXTURE/);
  for(const state of ['loading','empty','error','stale']){
   const html=renderToStaticMarkup(createElement(AssetRenderer,{asset:readyAssets[0],state}));
   assert.match(html,/role="(alert|status)"/);
  }
 }finally{await server.close()}
});
