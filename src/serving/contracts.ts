import {z} from 'zod';
import {validateSchedule} from '../component-assets/contracts.ts';

// Versioned shared-catalog projections. Null explicitly means unavailable;
// no provider ID, measured coordinates, model version or score is invented.
const id=z.string().min(1).max(120);
const name=z.string().min(1).max(200);
const isoDate=z.iso.date();
const finite=z.number().finite();
const player=z.strictObject({player_id:id,display_name:name,country_code:z.string().regex(/^[A-Z]{3}$/).nullable(),active:z.boolean().nullable()});
const course=z.strictObject({course_id:id,course_name:name,country_code:z.string().regex(/^[A-Z]{3}$/).nullable(),par:z.number().int().min(1).max(100).nullable(),yardage:z.number().int().positive().nullable()});
const event=z.strictObject({event_id:id,event_name:name,season:z.number().int().min(2000).max(2100),start_date:isoDate.nullable(),end_date:isoDate.nullable(),course_id:id.nullable()}).refine(r=>!r.start_date||!r.end_date||r.start_date<=r.end_date,'Event dates reversed');
const shot=z.strictObject({shot_id:id,player_id:id,event_id:id,course_id:id,round_number:z.number().int().min(1).max(10),hole_number:z.number().int().min(1).max(18),stroke_number:z.number().int().min(1).max(30),distance_yards:finite.nonnegative().nullable(),start_lie:name.nullable(),end_lie:name.nullable()});
const model=z.strictObject({model_id:id,model_name:name,version:name.nullable(),validation_status:name.nullable()});
export const schemas={players:player,courses:course,events:event,shots:shot,models:model};
export const resources=['players','courses','events','shots','models','schedule'] as const;
export type Resource=typeof resources[number];
export type ServingQuery={resource:Resource;limit:number;offset:number;season?:number};
export const policy:Record<Resource,{ttl:number;maxStale:number;scope:string;upstream:string;existing:boolean}> = {
 players:{ttl:300000,maxStale:900000,scope:'golfdb:read:players',upstream:'/api/v1/serving/players',existing:false},
 courses:{ttl:900000,maxStale:1800000,scope:'golfdb:read:courses',upstream:'/api/v1/serving/courses',existing:false},
 events:{ttl:120000,maxStale:300000,scope:'golfdb:read:events',upstream:'/api/v1/serving/events',existing:false},
 shots:{ttl:15000,maxStale:60000,scope:'golfdb:read:shots',upstream:'/api/v1/serving/shots',existing:false},
 models:{ttl:300000,maxStale:900000,scope:'golfdb:read:models',upstream:'/api/v1/data-ops/models',existing:true},
 schedule:{ttl:300000,maxStale:900000,scope:'golfdb:read:schedule',upstream:'/api/v1/schedule',existing:true},
};
export function parseQuery(params:URLSearchParams):ServingQuery {
 for(const k of params.keys())if(!['resource','limit','offset','season'].includes(k)||params.getAll(k).length!==1)throw Error('Invalid parameter');
 const resource=params.get('resource') as Resource;if(!resources.includes(resource))throw Error('Unknown resource');
 function number(key:string,fallback:number,min:number,max:number){const raw=params.get(key)??String(fallback);if(!/^\d+$/.test(raw))throw Error('Invalid parameter');const n=Number(raw);if(!Number.isSafeInteger(n)||n<min||n>max)throw Error('Invalid parameter');return n}
 const limit=number('limit',50,1,200),offset=number('offset',0,0,100000);
 if(params.has('season')&&resource!=='schedule'&&resource!=='events')throw Error('Season not supported');
 return {resource,limit,offset,...(resource==='schedule'||resource==='events'?{season:number('season',2027,2000,2100)}:{})};
}
export function queryString(q:ServingQuery){const p=new URLSearchParams({resource:q.resource,limit:String(q.limit),offset:String(q.offset)});if(q.season!==undefined)p.set('season',String(q.season));return p.toString()}
export type ServingRow=Record<string,unknown>;
export type ServingEnvelope={version:'golfdb.serving.v1';resource:Resource;limit:number;offset:number;season?:number;fetched_at:string;rows:ServingRow[]};
const envelope=z.strictObject({version:z.literal('golfdb.serving.v1'),resource:z.enum(resources),limit:z.number().int().min(1).max(200),offset:z.number().int().min(0).max(100000),season:z.number().int().optional(),fetched_at:z.iso.datetime(),rows:z.array(z.record(z.string(),z.unknown())).max(200)});
export function validateRows(q:ServingQuery,rows:unknown):ServingRow[]{
 if(!Array.isArray(rows)||rows.length>q.limit)throw Error('Invalid row count');
 if(q.resource==='schedule')return validateSchedule(rows,q.season!);
 const parsed=z.array(schemas[q.resource]).parse(rows);
 const key={players:'player_id',courses:'course_id',events:'event_id',shots:'shot_id',models:'model_id'}[q.resource];
 const seen=new Set<string>();
 return parsed.map(row=>{const r=row as ServingRow;const value=String(r[key]);if(seen.has(value))throw Error('Duplicate entity ID');seen.add(value);if(q.resource==='events'&&r.season!==q.season)throw Error('Wrong event season');return r});
}
export function validateEnvelope(q:ServingQuery,raw:unknown):ServingEnvelope{
 const v=envelope.parse(raw);if(v.resource!==q.resource||v.limit!==q.limit||v.offset!==q.offset||v.season!==q.season)throw Error('Response query mismatch');
 return {...v,rows:validateRows(q,v.rows)};
}
export function adaptUpstream(q:ServingQuery,raw:unknown):ServingEnvelope{
 // Existing model registry exports only model_key and owner_schema. The
 // authenticated UI receives public catalog fields only, never schema names.
 const rows=q.resource==='models'?z.array(z.strictObject({model_key:id,owner_schema:name})).max(q.limit).parse(raw).map(r=>({model_id:r.model_key,model_name:r.model_key,version:null,validation_status:null})):raw;
 return {version:'golfdb.serving.v1',resource:q.resource,limit:q.limit,offset:q.offset,...(q.season===undefined?{}:{season:q.season}),fetched_at:new Date().toISOString(),rows:validateRows(q,rows)};
}
