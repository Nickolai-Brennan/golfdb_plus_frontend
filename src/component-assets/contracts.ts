import type {AssetPayload, VisualKind} from './specs.ts';

// Only display data, not executable code or URLs, may cross this boundary.
const record=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
const str=(v:unknown,max=300):v is string=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
const numeric=(v:string)=>Number(v);
export const visualKinds:VisualKind[]=['banner','metrics','profile','table','chart','map','flight','surface','radar','probability','calculator','article','carousel','calendar','progress','range'];
export function validatePayload(v:unknown,kind:VisualKind):AssetPayload {
 if(!record(v)||!str(v.headline,150)||!Array.isArray(v.values)||v.values.length<1||v.values.length>200)throw Error('Expected headline and 1–200 label/value rows.');
 const keys=new Set<string>();
 const values=v.values.map(row=>{
  if(!record(row)||!str(row.label,100)||!str(row.value,500)||keys.has(row.label))throw Error('Rows require unique labels and bounded text values.');
  keys.add(row.label);return {label:row.label,value:row.value};
 });
 const nums=values.map(r=>numeric(r.value));
 if(['chart','radar','probability','progress','range','calculator'].includes(kind)&&nums.some(n=>!Number.isFinite(n)))throw Error('This visual requires finite numeric values.');
 if(['radar','probability','progress'].includes(kind)&&nums.some(n=>n<0||n>100))throw Error('Percent and rating values must be in 0–100.');
 if(kind==='range'&&(values.length!==3||nums[1]<Math.min(nums[0],nums[2])||nums[1]>Math.max(nums[0],nums[2])))throw Error('Range needs three values; center must be between endpoints.');
 if(kind==='calculator'&&(values.length!==3||nums.some(n=>n<0)||nums[2]===0))throw Error('Calculator requires three nonnegative values and a positive stroke cost.');
 if(kind==='progress'&&values.length!==1)throw Error('Progress requires one value.');
 if(kind==='radar'&&(values.length<3||values.length>8))throw Error('Radar requires 3–8 attributes.');
 return {headline:v.headline,values};
}

export type ScheduleRow={schedule_id:string;season:number;event_name:string;week_start:string;week_end:string;course_name:string|null;location_name:string|null;fedexcup_points:number|null;event_category:string;pga_event_id:string|null;identity_status:string;date_basis:string;source_url:string;source_published:string;notes:string|null};
const date=(d:unknown):d is string=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
const nullable=(v:unknown)=>v===null||str(v,2000);
export function validateSchedule(value:unknown,season:number):ScheduleRow[] {
 if(!Array.isArray(value)||value.length>200)throw Error('Invalid schedule response.');
 const seen=new Set<string>();
 return value.map(r=>{
  if(!record(r)||!str(r.schedule_id)||seen.has(r.schedule_id)||r.season!==season||!str(r.event_name)||!date(r.week_start)||!date(r.week_end)||r.week_end<r.week_start||
    !nullable(r.course_name)||!nullable(r.location_name)||!(r.fedexcup_points===null||Number.isSafeInteger(r.fedexcup_points)&&Number(r.fedexcup_points)>=0)||!str(r.event_category)||!nullable(r.pga_event_id)||!str(r.identity_status)||!str(r.date_basis)||!str(r.source_url,2000)||!date(r.source_published)||!nullable(r.notes))throw Error('Schedule row failed backend contract validation.');
  try{const u=new URL(r.source_url);if(!['https:','http:'].includes(u.protocol)||u.username||u.password)throw Error()}catch{throw Error('Invalid schedule provenance URL.')}
  if(Object.keys(r).length!==15)throw Error('Unexpected schedule fields.');
  seen.add(r.schedule_id);return r as ScheduleRow;
 });
}
export function schedulePayload(rows:ScheduleRow[],view:'list'|'single',index=0):AssetPayload|null{
 if(!rows.length)return null;
 if(view==='single'){
 const r=rows[Math.min(index,rows.length-1)];
 return {headline:r.event_name,values:[{label:'Tournament week',value:r.week_start+' – '+r.week_end},{label:'Course',value:r.course_name??'Not supplied'},{label:'Location',value:r.location_name??'Not supplied'},{label:'Category',value:r.event_category},{label:'Date basis',value:r.date_basis},{label:'Identity',value:r.identity_status},{label:'Published',value:r.source_published},{label:'Source',value:r.source_url}]};
 }
 return {headline:rows[0].season+' tournament weeks (not confirmed competition dates)',values:rows.map(r=>({label:r.event_name+' · '+r.week_start,value:r.week_end+' · '+(r.course_name??'Course not supplied')+' · '+r.identity_status+' · '+r.date_basis}))};
}
export async function loadSchedule(season:number,signal:AbortSignal):Promise<ScheduleRow[]>{
 if(!Number.isInteger(season)||season<2000||season>2100)throw Error('Season must be 2000–2100.');
 const res=await fetch('/api/assets/schedule?season='+season+'&limit=200&offset=0',{signal,cache:'no-store',headers:{Accept:'application/json'}});
 if(!res.ok||!res.headers.get('content-type')?.includes('application/json'))throw Error('Authorized schedule gateway unavailable ('+res.status+').');
 return validateSchedule(await res.json(),season);
}
