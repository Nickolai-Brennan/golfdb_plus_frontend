import { assetById, type Span } from './registry.ts';
export type SourceMode='fixture'|'imported'|'schedule'|'health';
export type AssetPlacement={key:string;assetId:string;width:Span;title:string;source?:SourceMode};
export type PageLayout={version:1;items:AssetPlacement[]};
export const defaultLayout:PageLayout={version:1,items:['CA-01.01','CA-02.01','CA-03.04','CA-02.08','CA-06.01','CA-08.07','CA-10.02','CA-07.07'].map((assetId,i)=>({key:'initial-'+i,assetId,width:assetById(assetId)!.width,title:''}))};
export const spans:Span[]=[3,4,6,8,12];
export function allowedSources(id:string):SourceMode[]{const a=assetById(id);return a?['fixture','imported',...a.bindings.filter((b):b is 'schedule'|'health'=>b!=='custom')]:[]}
// v1 remains backward-compatible. No executable expressions, source URLs or data payloads.
export function parseLayout(raw:string):PageLayout{
 if(raw.length>200000)throw Error('Layout exceeds 200 KB.');
 const value:unknown=JSON.parse(raw);
 if(!value||typeof value!=='object')throw Error('Expected a layout object.');
 const candidate=value as Partial<PageLayout>;
 if(candidate.version!==1||!Array.isArray(candidate.items)||candidate.items.length>100)throw Error('Invalid layout version or item count.');
 const keys=new Set<string>();
 for(const entry of candidate.items){
  if(!entry||typeof entry.key!=='string'||!entry.key||entry.key.length>100||keys.has(entry.key)||
   typeof entry.assetId!=='string'||!assetById(entry.assetId)||!spans.includes(entry.width)||
   typeof entry.title!=='string'||entry.title.length>100||
   (entry.source!==undefined&&!allowedSources(entry.assetId).includes(entry.source)))throw Error('Invalid asset placement or source binding.');
  keys.add(entry.key);
 }
 return {version:1,items:candidate.items.map(({key,assetId,width,title,source})=>({...{key,assetId,width,title},...(source?{source}:{})}))};
}
export function moveItem(items:AssetPlacement[],index:number,delta:-1|1){return moveTo(items,index,index+delta)}
export function moveTo(items:AssetPlacement[],from:number,to:number){
 if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||from>=items.length||to<0||to>=items.length||from===to)return items;
 const result=[...items];const [item]=result.splice(from,1);result.splice(to,0,item);return result;
}
export type DragPayload={kind:'asset'|'placement';id:string};
export function readDrag(raw:string):DragPayload|null{try{const v=JSON.parse(raw);if((v.kind==='asset'||v.kind==='placement')&&typeof v.id==='string'&&v.id.length<=100)return {kind:v.kind,id:v.id}}catch{}return null}
export function insertPlacement(items:AssetPlacement[],assetId:string,key:string,index=items.length){
 const a=assetById(assetId);if(!a||items.length>=100||!key||key.length>100||items.some(item=>item.key===key)||!Number.isInteger(index)||index<0||index>items.length)return items;
 const result=[...items];result.splice(index,0,{key,assetId,width:a.width,title:'',source:'fixture'});return result;
}
