import {useEffect,useState,useSyncExternalStore} from 'react';
import {finishLogin,getServing,sessionSnapshot,signIn,signOut,subscribeSession,servingCache} from './session';
import {resources,policy,type Resource,type ServingQuery} from './contracts';
import type {CacheResult} from './cache';
import './data-hub.css';
const cell=(v:unknown)=>v===null?'—':typeof v==='object'?JSON.stringify(v):String(v??'—');
export default function DataHub(){
 const session=useSyncExternalStore(subscribeSession,sessionSnapshot);
 const [resource,setResource]=useState<Resource>('players'),[season,setSeason]=useState(2027),[offset,setOffset]=useState(0),[limit,setLimit]=useState(25),[result,setResult]=useState<CacheResult|null>(null),[loading,setLoading]=useState(false),[error,setError]=useState(''),[selected,setSelected]=useState<number|null>(null);
 const [revision,setRevision]=useState(0),[force,setForce]=useState(false);
 useEffect(()=>{void finishLogin()},[]);
 // No background polling. Query changes or explicit refresh trigger a single
 // validated request; stale responses cannot overwrite another active query.
 useEffect(()=>{
  let active=true;setResult(null);setError('');setSelected(null);
  if(session.state!=='signed-in'){setLoading(false);return}
  const q:ServingQuery={resource,limit,offset,...(['schedule','events'].includes(resource)?{season}:{})};
  setLoading(true);getServing(q,force).then(r=>{if(active)setResult(r)}).catch(e=>{if(active)setError(e instanceof Error?e.message:'Request failed')}).finally(()=>{if(active)setLoading(false)});
  return()=>{active=false}
 },[session.epoch,session.state,resource,season,offset,limit,revision,force]);
 function changeResource(r:Resource){setResource(r);setOffset(0);setForce(false)}
 function refresh(){setForce(true);setRevision(n=>n+1)}
 function clear(){servingCache.clear();setForce(false);setRevision(n=>n+1)}
 const columns=session.state==='signed-in'&&result?.data.rows.length?Object.keys(result.data.rows[0]):[];const stats=servingCache.stats();
 return <section className="gdh"><header><div><p>GOLFDB+ / DATA ACCESS</p><h1>Serving & Cache</h1><span>Authenticated, read-only catalog data</span></div><div>{session.state==='signed-in'?<button onClick={()=>void signOut()}>Sign out</button>:<button onClick={()=>void signIn()} disabled={session.state==='authenticating'}>{session.state==='authenticating'?'Signing in…':'Sign in to data'}</button>}</div></header>
 <p role="status">{session.state==='signed-in'?'Authenticated session · cache is isolated to this browser session':session.message??'No authenticated session. No protected data is requested.'}</p>
 <div className="gdh-resources">{resources.map(r=><button key={r} aria-pressed={resource===r} onClick={()=>changeResource(r)}><strong>{r}</strong><small>{policy[r].existing?'Existing backend contract':'Proposed contract'}</small></button>)}</div>
 <div className="gdh-stats">{Object.entries(stats).map(([k,v])=><div key={k}><small>{k}</small><b>{v}</b></div>)}</div>
 <section className="gdh-panel"><div className="gdh-tools"><div><h2>{resource[0].toUpperCase()+resource.slice(1)}</h2><small>TTL {policy[resource].ttl/1000}s · max age {policy[resource].maxStale/1000}s · scope {policy[resource].scope}</small></div>{['events','schedule'].includes(resource)&&<label>Season<input type="number" min={2000} max={2100} value={season} onChange={e=>{const v=Number(e.target.value);if(Number.isInteger(v)&&v>=2000&&v<=2100){setSeason(v);setOffset(0);setForce(false)}}}/></label>}<label>Rows<select value={limit} onChange={e=>{setLimit(+e.target.value);setOffset(0);setForce(false)}}>{[25,50,100,200].map(n=><option key={n}>{n}</option>)}</select></label><button disabled={session.state!=='signed-in'||loading} onClick={refresh}>Refresh</button><button disabled={session.state!=='signed-in'} onClick={clear}>Clear cache</button></div>
 {!policy[resource].existing&&<p>Serving contract defined; upstream endpoint must be implemented and explicitly enabled before use.</p>}
 {session.state!=='signed-in'?<p>Sign in to load data from the approved gateway.</p>:loading?<p role="status">Loading authorized data…</p>:error?<p role="alert">{error}</p>:result?<><p role="status">Source: {result.status} · fetched {result.data.fetched_at} · age at read {Math.round(result.ageMs/1000)}s</p>{result.status==='stale'&&<p role="alert">Stale snapshot: upstream temporarily unavailable.</p>}{result.data.rows.length?<div className="gdh-scroll"><table><thead><tr>{columns.map(c=><th key={c}>{c}</th>)}<th>Details</th></tr></thead><tbody>{result.data.rows.map((row,i)=><tr key={i}>{columns.map(c=><td key={c}>{cell(row[c])}</td>)}<td><button onClick={()=>setSelected(i)}>View</button></td></tr>)}</tbody></table></div>:<p>No matching rows.</p>}<div className="gdh-tools"><button disabled={offset===0} onClick={()=>{setOffset(Math.max(0,offset-limit));setForce(false)}}>Previous</button><span>Offset {offset} · {result.data.rows.length} rows</span><button disabled={result.data.rows.length<limit||offset+limit>100000} onClick={()=>{setOffset(offset+limit);setForce(false)}}>Next</button></div>{selected!==null&&result.data.rows[selected]&&<pre>{JSON.stringify(result.data.rows[selected],null,2)}</pre>}</>:<p>Sign in to load data from the approved gateway.</p>}</section>
 </section>
}
