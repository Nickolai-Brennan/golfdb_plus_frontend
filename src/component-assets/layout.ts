import { assetById, type Span } from './registry.ts';
export type AssetPlacement={key:string; assetId:string; width:Span; title:string};
export type PageLayout={version:1; items:AssetPlacement[]};
export const defaultLayout:PageLayout={version:1,items:['CA-01.01','CA-02.01','CA-03.04','CA-02.08','CA-06.01','CA-08.07','CA-10.02','CA-07.07'].map((assetId,i)=>({key:'initial-'+i,assetId,width:assetById(assetId)!.width,title:''}))};
export const spans:Span[]=[3,4,6,8,12];
// Imports are deliberately restricted to known fixture-ready assets and bounded text.
export function parseLayout(raw:string):PageLayout {
 const value:unknown=JSON.parse(raw);
 if(!value||typeof value!=='object') throw Error('Expected a layout object.');
 const candidate=value as Partial<PageLayout>;
 if(candidate.version!==1||!Array.isArray(candidate.items)||candidate.items.length>100) throw Error('Invalid layout version or item count.');
 const keys=new Set<string>();
 for(const entry of candidate.items){
  if(!entry||typeof entry.key!=='string'||!entry.key||entry.key.length>100||keys.has(entry.key)||
   typeof entry.assetId!=='string'||assetById(entry.assetId)?.status!=='fixture-ready'||!spans.includes(entry.width)||
   typeof entry.title!=='string'||entry.title.length>100) throw Error('Invalid or unavailable asset placement.');
  keys.add(entry.key);
 }
 return {version:1,items:candidate.items.map(({key,assetId,width,title})=>({key,assetId,width,title}))};
}
export function moveItem(items:AssetPlacement[],index:number,delta:-1|1){
 if(index<0||index>=items.length||index+delta<0||index+delta>=items.length)return items;
 const result=[...items];[result[index],result[index+delta]]=[result[index+delta],result[index]];return result;
}
