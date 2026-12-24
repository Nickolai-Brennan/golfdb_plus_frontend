import {useState} from 'react';
import type { AssetDefinition } from './registry';
import { specifications, type AssetPayload } from './specs';
import './assets.css';
type Value=AssetPayload['values'][number];
export type AssetState='ready'|'loading'|'empty'|'error'|'stale';
export type Provenance='FIXTURE'|'IMPORTED'|'BACKEND';
const numeric=(rows:Value[])=>rows.map(v=>Number(v.value));
function Metrics({rows}:{rows:Value[]}){return <dl className="ga-metrics">{rows.map(r=><div key={r.label}><dt>{r.label}</dt><dd dir="auto">{r.value}</dd></div>)}</dl>}
function DataTable({rows}:{rows:Value[]}){const [filter,setFilter]=useState(''),[reverse,setReverse]=useState(false);const shown=rows.filter(r=>(r.label+' '+r.value).toLowerCase().includes(filter.toLowerCase()));return <><div className="ga-mini-controls"><input aria-label="Filter rows" placeholder="Filter rows" value={filter} onChange={e=>setFilter(e.target.value)}/><button onClick={()=>setReverse(!reverse)} aria-pressed={reverse}>Reverse order</button></div><div className="ga-scroll"><table className="ga-table"><thead><tr><th scope="col">Item</th><th scope="col">Value</th></tr></thead><tbody>{(reverse?[...shown].reverse():shown).map(r=><tr key={r.label}><th scope="row">{r.label}</th><td>{r.value}</td></tr>)}</tbody></table>{!shown.length&&<p>No matching rows.</p>}</div></>}
function Carousel({rows}:{rows:Value[]}){const [index,setIndex]=useState(0);const i=Math.min(index,rows.length-1);return <div className="ga-slide"><small>{i+1} / {rows.length}</small><strong>{rows[i]?.label}</strong><p>{rows[i]?.value}</p><div className="ga-mini-controls"><button disabled={i===0} onClick={()=>setIndex(i-1)}>Previous</button><button disabled={i>=rows.length-1} onClick={()=>setIndex(i+1)}>Next</button></div></div>}
function Bars({rows}:{rows:Value[]}){return <div className="ga-bars">{rows.map(r=><div key={r.label}><span>{r.label}</span><meter min={0} max={100} value={Number(r.value)} aria-label={r.label}/><strong>{r.value}</strong></div>)}</div>}
function Chart({rows}:{rows:Value[]}){const [mode,setMode]=useState<'line'|'bar'>('line');const nums=numeric(rows),lo=Math.min(...nums,0),hi=Math.max(...nums,0),span=hi-lo||1;const xy=nums.map((n,i)=>[20+i*280/Math.max(1,nums.length-1),125-100*(n-lo)/span]);const baseline=125-100*(0-lo)/span;return <><div className="ga-mini-controls"><button aria-pressed={mode==='line'} onClick={()=>setMode('line')}>Line</button><button aria-pressed={mode==='bar'} onClick={()=>setMode('bar')}>Bars</button></div><svg role="img" aria-label="Chart; values listed below" viewBox="0 0 320 140" className="ga-chart"><path d="M20 125 H300 M20 75 H300 M20 25 H300" stroke="currentColor" opacity=".15"/>{mode==='line'?<polyline points={xy.map(p=>p.join(',')).join(' ')} stroke="#4aad83" fill="none" strokeWidth="3"/>:xy.map(([x,y],i)=><rect key={i} x={x-5} y={Math.min(y,baseline)} width="10" height={Math.abs(baseline-y)} fill="#4aad83"/>)}{xy.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="3" fill="#4aad83"><title>{rows[i].label+": "+nums[i]}</title></circle>)}</svg><Metrics rows={rows}/></>}
function Radar({rows}:{rows:Value[]}){const point=(n:number,i:number)=>[100+80*n/100*Math.sin(i*2*Math.PI/rows.length),100-80*n/100*Math.cos(i*2*Math.PI/rows.length)];return <><svg className="ga-chart" viewBox="0 0 200 200" role="img" aria-label="Attribute radar chart; values below">{[25,50,75,100].map(n=><polygon key={n} points={rows.map((_,i)=>point(n,i).join(',')).join(' ')} fill="none" stroke="currentColor" opacity=".2"/>)}{rows.map((r,i)=><line key={r.label} x1="100" y1="100" x2={point(100,i)[0]} y2={point(100,i)[1]} stroke="currentColor" opacity=".18"/>)}<polygon points={rows.map((r,i)=>point(Number(r.value),i).join(',')).join(' ')} fill="#4aad83" fillOpacity=".35" stroke="#4aad83" strokeWidth="2"/></svg><Bars rows={rows}/></>}
function WorldStrength({rows}:{rows:Value[]}){
 const [active,setActive]=useState<string|null>(null);
 // Small representative country-centroid markers over a hand-drawn schematic;
 // no boundary precision or choropleth claim.
 const centers:Record<string,[number,number]>={USA:[75,57],CAN:[68,34],KOR:[273,58],AUS:[279,126]};
 return <><svg role="img" aria-label="Schematic global strength markers; exact values listed below" viewBox="0 0 320 160" className="ga-chart" style={{background:'#e7f1ef',borderRadius:8}}>
 <g fill="#abc2b1" stroke="#90a998"><path d="M17 24 L42 11 78 12 106 26 112 49 94 70 74 73 60 62 42 55 27 39Z"/><path d="M90 78 L111 78 130 101 119 133 104 151 92 119Z"/><path d="M135 30 L153 20 175 24 180 39 164 52 145 46Z"/><path d="M147 55 L182 50 197 72 183 113 165 129 151 98Z"/><path d="M180 20 L227 11 281 24 305 42 286 63 266 66 248 87 218 65 189 50Z"/><path d="M257 110 L281 101 307 115 299 139 269 138Z"/></g>
 {rows.map(r=>{const p=centers[r.label];return p?<g key={r.label}><circle cx={p[0]} cy={p[1]} r={active===r.label?8:5} fill="#186447" stroke="white" strokeWidth="2"/><text x={p[0]+7} y={p[1]-5} fontSize="9" fill="#143e2d">{r.label}</text></g>:null})}
 </svg><div className="ga-mini-controls">{rows.map(r=><button key={r.label} aria-pressed={active===r.label} onClick={()=>setActive(active===r.label?null:r.label)}>{r.label} · {r.value}</button>)}</div><small>Schematic markers; no geographic boundaries or verified rankings.</small></>
}
function Spatial({kind,assetId,rows}:{kind:'map'|'flight'|'surface';assetId:string;rows:Value[]}){const [angle,setAngle]=useState(25),[overlay,setOverlay]=useState(true);const radians=angle*Math.PI/180;
 const zone=assetId==='CA-08.07'||assetId==='CA-08.20';
 const putting=assetId==='CA-08.09'||assetId==='CA-05.16';
 function project(x:number,y:number,z:number){return [160+(x*Math.cos(radians)-y*Math.sin(radians))*1.1,140+(x*Math.sin(radians)+y*Math.cos(radians))*.35-z]}
 const flight=Array.from({length:41},(_,i)=>{const t=i/40;return project(-120+240*t,20*Math.sin(Math.PI*t),95*4*t*(1-t)).join(',')}).join(' ');
 const grid=(axis:number,i:number)=>Array.from({length:21},(_,j)=>{const a=-105+i*21,b=-105+j*10.5;const x=axis?a:b,y=axis?b:a;return project(x,y,25+10*Math.sin(x/45)+8*Math.cos(y/40)).join(',')}).join(' ');
 return <><div className="ga-mini-controls">{kind==='map'?<label><input type="checkbox" checked={overlay} onChange={e=>setOverlay(e.target.checked)}/> Show overlays</label>:<label>View angle <input type="range" min="-70" max="70" value={angle} onChange={e=>setAngle(+e.target.value)}/></label>}</div>
 <svg role="img" aria-label="Synthetic schematic, not measured geometry" viewBox="0 0 320 175" className="ga-chart" style={{background:'#183d2b',borderRadius:8}}>
 {kind==='map'?<><path d="M105 175 Q65 95 125 55 L150 0 H220 L245 65 Q190 120 220 175Z" fill="#729b67"/><ellipse cx="184" cy="34" rx="46" ry="23" fill="#a5bd83"/><ellipse cx="125" cy="55" rx="20" ry="11" fill="#d7c391"/>{overlay&&<>{zone&&<><ellipse cx="170" cy="99" rx="49" ry="31" fill="#e9c64b" opacity=".65"/><ellipse cx="170" cy="99" rx="26" ry="17" fill="#1c9b64"/></>}{putting?<path d="M150 48 Q164 58 184 34" fill="none" stroke="white" strokeDasharray="4 3"/>:Array.from({length:13},(_,i)=><circle key={i} cx={170+Math.sin(i*2.3)*36} cy={99+Math.cos(i*1.8)*27} r="3" fill="white"/>)}<path d="M184 34 V14 l16 6 -16 6" stroke="white" fill="white"/></>}</>:kind==='flight'?<><path d="M15 148 L305 148 M30 161 L290 161" stroke="#b0c5b3" opacity=".5"/><polyline points={flight} fill="none" stroke="#a0f3ba" strokeWidth="3"/><circle cx={project(-120,0,0)[0]} cy={project(-120,0,0)[1]} r="4" fill="white"/></>:<g>{[0,1].flatMap(axis=>Array.from({length:11},(_,i)=><polyline key={axis+":"+i} points={grid(axis,i)} fill="none" stroke="#a1d6a5" opacity=".8"/>))}</g>}
 </svg><small>Illustrative projection · geometry does not derive from displayed metrics</small><Metrics rows={rows}/></>}
function Calculator({rows}:{rows:Value[]}){const [values,setValues]=useState(numeric(rows));const valid=values.every(v=>Number.isFinite(v)&&v>=0)&&values[2]>0;return <><div className="ga-calculator">{rows.map((r,i)=><label key={r.label}>{r.label}<input type="number" step=".1" min={i===2?.1:0} value={Number.isFinite(values[i])?values[i]:''} onChange={e=>setValues(old=>old.map((v,j)=>j===i?(e.target.value===''?NaN:Number(e.target.value)):v))}/></label>)}</div><p aria-live="polite">{valid?'SG = '+(values[0]-values[1]-values[2]).toFixed(2):'Enter valid nonnegative inputs and positive cost.'}</p></>}
export function AssetRenderer({asset,title='',state='ready',payload,provenance='FIXTURE',error}:{asset:AssetDefinition;title?:string;state?:AssetState;payload?:AssetPayload;provenance?:Provenance;error?:string}){
 const data=payload??specifications[asset.id].payload;const rows=data.values;
 const body=()=>{
 switch(asset.kind){
 case 'banner':return <div className="ga-hero"><h3>{data.headline}</h3>{rows.map(r=><p key={r.label}><b>{r.label}</b> · {r.value}</p>)}</div>;
 case 'profile':return <div className="ga-player"><div className="ga-player-head"><span className="ga-avatar" aria-hidden="true">{data.headline.split(' ').slice(0,2).map(x=>x[0]).join('').toUpperCase()}</span><strong>{data.headline}</strong></div><Metrics rows={rows}/></div>;
 case 'article':return <><h4>{data.headline}</h4>{rows.map(r=><p key={r.label}>{r.value}</p>)}</>;
 case 'table':case 'calendar':return <DataTable rows={rows}/>;
 case 'carousel':return <Carousel rows={rows}/>;
 case 'chart':return <Chart rows={rows}/>;
 case 'radar':return <Radar rows={rows}/>;
 case 'probability':return <><Bars rows={rows}/><small>Values in %; categories may overlap</small></>;
 case 'progress':return <><strong className="ga-big">{rows[0].value}%</strong><progress value={Number(rows[0].value)} max={100} aria-label={rows[0].label}/><p>{rows[0].label}</p></>;
 case 'range':return <><div className="ga-range">{rows.map(r=><span key={r.label}><small>{r.label}</small><b>{r.value}</b></span>)}</div><small>Displayed endpoints, not a confidence interval</small></>;
 case 'map':if(asset.id==='CA-08.16')return <WorldStrength rows={rows}/>;
 case 'flight':case 'surface':return <Spatial kind={asset.kind} assetId={asset.id} rows={rows}/>;
 case 'calculator':return <Calculator key={JSON.stringify(rows)} rows={rows}/>;
 default:return <Metrics rows={rows}/>;
 }};
 return <section className="ga-asset" aria-label={title||asset.name}><header><h3>{title||asset.name}</h3><span className="ga-fixture">{provenance}</span></header>
 {state==='loading'?<p role="status">Loading asset…</p>:state==='empty'?<p role="status">No observations available.</p>:state==='error'?<p role="alert">{error||'Asset data unavailable.'}</p>:<>{state==='stale'&&<p role="status">Stale · last successful snapshot</p>}{asset.kind!=='banner'&&asset.kind!=='profile'&&asset.kind!=='article'&&<h4>{data.headline}</h4>}{body()}</>}</section>;
}
