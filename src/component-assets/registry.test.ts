import {test} from 'node:test';
import assert from 'node:assert/strict';
import {assetRegistry,readyAssets,assetFamilies} from './registry.ts';
import {defaultLayout,parseLayout,moveItem} from './layout.ts';
test('registry IDs unique and all 14 families present',()=>{assert.equal(new Set(assetRegistry.map(a=>a.id)).size,assetRegistry.length);assert.equal(assetFamilies.length,14);assert.equal(readyAssets.length,28);assert.ok(readyAssets.every(a=>a.kind&&a.dataSource==='fixture'))});
test('layout round trips',()=>assert.deepEqual(parseLayout(JSON.stringify(defaultLayout)),defaultLayout));
test('rejects unknown assets, duplicates, unsafe widths, titles and versions',()=>{for(const value of [{version:2,items:[]},{version:1,items:[{...defaultLayout.items[0],assetId:'CA-99.99'}]},{version:1,items:[{...defaultLayout.items[0],assetId:'CA-01.02'}]},{version:1,items:[{...defaultLayout.items[0],width:7}]},{version:1,items:[{...defaultLayout.items[0],title:'x'.repeat(101)}]},{version:1,items:[defaultLayout.items[0],defaultLayout.items[0]]}])assert.throws(()=>parseLayout(JSON.stringify(value)))});
test('reorder preserves original and clamps boundaries',()=>{const original=defaultLayout.items;assert.equal(moveItem(original,0,-1),original);assert.equal(moveItem(original,0,1)[1],original[0]);assert.equal(defaultLayout.items[0].key,'initial-0')});
