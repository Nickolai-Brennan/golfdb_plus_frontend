import type { ReactNode } from 'react';
import type { AssetDefinition } from './registry';
import { fixture } from './fixtures';
import './assets.css';

const signed=(n:number)=>n>0?'+'+n:String(n);
function Metrics({items}:{items:readonly (readonly [string,string])[]}){return <dl className="ga-metrics">{items.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>}
function Bars({items}:{items:readonly (readonly [string,number])[]}){return <div className="ga-bars">{items.map(([label,n])=><div key={label}><span>{label}</span><meter min={0} max={100} value={n} aria-label={label}/><strong>{n}</strong></div>)}</div>}
function Player({index=0,trading=false}:{index?:number;trading?:boolean}){const p=fixture.players[index];return <div className={trading?'ga-trading':'ga-player'}><div className="ga-player-head"><span className="ga-avatar" aria-hidden="true">{p.initials}</span><div><strong>{p.name}</strong><small>{p.country} · Demo player</small></div><b className="ga-score">{p.rating}<small>Rating</small></b></div>{trading&&<Bars items={['Power','Accuracy','Approach','Putting'].map((n,i)=>[n,p.attrs[i]])}/>}</div>}
function Leaderboard({ranking=false}:{ranking?:boolean}){return <table className="ga-table"><thead><tr><th scope="col">Pos</th><th scope="col">Player</th><th scope="col">{ranking?'Rating':'Score'}</th></tr></thead><tbody>{fixture.players.map(p=><tr key={p.name}><td>{p.rank}</td><td>{p.name}</td><td>{ranking?p.rating:signed(p.score)}</td></tr>)}</tbody></table>}
function ShotMap({zone=false}:{zone?:boolean}){return <svg role="img" aria-label={zone?'Illustrative shot locations with green and yellow target zones':'Illustrative shot dispersion map'} viewBox="0 0 100 90" className="ga-map"><rect width="100" height="90" rx="4" fill="#183d2b"/><path d="M20 90 Q10 52 35 25 L38 0 H69 L81 35 Q60 68 82 90Z" fill="#669361"/><ellipse cx="53" cy="19" rx="20" ry="12" fill="#a5bd83"/><ellipse cx="27" cy="27" rx="8" ry="5" fill="#d7c391"/>{zone&&<><ellipse cx="51" cy="50" rx="23" ry="19" fill="#e9c64b" fillOpacity=".45" stroke="#ffdf68"/><ellipse cx="51" cy="50" rx="12" ry="10" fill="#2cbf83" fillOpacity=".8" stroke="#aef3c6"/></>}{fixture.shots.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="1.7" fill="#fff"/>)}<path d="M50 85 Q28 70 51 50" stroke="white" fill="none" strokeDasharray="2 2"/><circle cx="50" cy="85" r="2" fill="#fff"/></svg>}
function Tracer(){return <><svg role="img" aria-label="Illustrative flight arc, 315 yards carry and 127 foot apex" viewBox="0 0 320 140" className="ga-chart"><path d="M12 125 H308 M12 85 H308 M12 45 H308" stroke="currentColor" opacity=".15"/><path d="M15 125 Q150 -47 305 125" stroke="#4aad83" strokeWidth="3" fill="none"/><circle cx="305" cy="125" r="4" fill="#4aad83"/><text x="147" y="35" fontSize="12" fill="currentColor" textAnchor="middle">127 ft apex</text><text x="160" y="138" fontSize="11" fill="currentColor" textAnchor="middle">315 yd carry</text></svg><Metrics items={fixture.metrics}/></>}
function Trend(){return <><svg role="img" aria-label="Synthetic strokes gained trend increasing from 0.6 to 2.6" viewBox="0 0 300 100" className="ga-chart"><path d="M5 95 H295 M5 50 H295 M5 5 H295" stroke="currentColor" opacity=".15"/><polyline points={fixture.trend.map((n,i)=>[8+i*47,95-n*32].join(',')).join(' ')} stroke="#4aad83" fill="none" strokeWidth="3"/></svg><Metrics items={fixture.trend.map((n,i)=>['R'+(i+1),signed(n)])}/></>}
function Schedule({multiple=false}:{multiple?:boolean}){const e=fixture.event;return <><strong className="ga-feature-title">{e.name}</strong><p>{e.dates}</p><p>{e.course}</p><small>{e.location}</small>{multiple&&<ul className="ga-list"><li>August · Ridge Open</li><li>September · Lakeside Classic</li></ul>}</>}

export function AssetRenderer({asset,title='',state='ready'}:{asset:AssetDefinition;title?:string;state?:'ready'|'loading'|'empty'|'error'|'stale'}){
 let content:ReactNode;
 if(state==='loading')content=<p role="status">Loading asset…</p>;
 else if(state==='empty')content=<p role="status">No observations available.</p>;
 else if(state==='error')content=<p role="alert">Asset data unavailable. Try again later.</p>;
 else switch(asset.kind){
 case 'hero':content=<div className="ga-hero"><span>GOLFDB+</span><h3>Beyond the scorecard.</h3><p>Explore shot intelligence, course strategy and competitive performance.</p></div>;break;
 case 'banner':content=<p className="ga-banner">Research update · Explore the component library and shot analytics.</p>;break;
 case 'schedule':content=<Schedule multiple={asset.id==='CA-02.06'}/>;break;
 case 'countdown':content=<><strong>Opening round</strong><Metrics items={[['Days','12'],['Hours','08'],['Minutes','34']]}/><small>Static example countdown</small></>;break;
 case 'player':case 'trading':content=<Player trading={asset.kind==='trading'}/>;break;
 case 'event':content=<><Schedule/><Metrics items={[['Purse',fixture.event.purse],['Field','144 players'],['Par','72']]}/></>;break;
 case 'course':content=<><strong className="ga-feature-title">{fixture.event.course}</strong><Metrics items={[['Par','72'],['Length','7,350 yd'],['Difficulty','86 / 100']]}/><Bars items={[['Accuracy',88],['Approach',96],['Short game',92]]}/></>;break;
 case 'scorecard':content=<div className="ga-scroll"><table className="ga-table"><thead><tr><th>Hole</th>{fixture.holes.map((_,i)=><th key={i} scope="col">{i+1}</th>)}</tr></thead><tbody><tr><th scope="row">Par</th>{fixture.holes.map((n,i)=><td key={i}>{n}</td>)}</tr></tbody></table></div>;break;
 case 'leaderboard':case 'rankings':content=<Leaderboard ranking={asset.kind==='rankings'}/>;break;
 case 'ticker':content=<div className="ga-ticker">{fixture.players.map(p=><div key={p.name}><small>{p.rank} · {p.name}</small><strong>{signed(p.score)}</strong></div>)}</div>;break;
 case 'shotmetrics':content=<Metrics items={fixture.metrics}/>;break;
 case 'metric':content=<><p>Field driving distance</p><strong className="ga-big">298.4 <small>yd</small></strong><p>+4.1 yd vs prior fixture period</p></>;break;
 case 'trend':content=<Trend/>;break;
 case 'sg':content=<Metrics items={[['Off tee','+0.6'],['Approach','+1.2'],['Around green','+0.3'],['Putting','+0.4']]}/>;break;
 case 'tracer':content=<Tracer/>;break;
 case 'dispersion':case 'zone':content=<><ShotMap zone={asset.kind==='zone'}/>{asset.kind==='zone'&&<p><span className="ga-dot green"/> Green zone · <span className="ga-dot yellow"/> Yellow zone</p>}<small>{fixture.shots.length} synthetic shots; illustrative boundaries only</small></>;break;
 case 'forecast':content=<><Player/><p>Projected finish T8</p><Bars items={fixture.forecast}/><small>Illustrative probabilities (%) — not a model forecast</small></>;break;
 case 'range':content=<><p>Expected round outcome</p><div className="ga-range"><span>Floor +2</span><b>Expected −2</b><span>Ceiling −6</span></div><small>Illustrative outcomes, not calibrated bounds</small></>;break;
 case 'article':content=<><strong className="ga-feature-title">Measuring approach quality</strong><p>Explore how distance, lie and expected strokes inform a shot-quality baseline.</p><small>Sample editorial excerpt</small></>;break;
 case 'formula':content=<><strong>Strokes gained</strong><p className="ga-equation">E(start) − E(end) − 1</p><p>Example: 3.8 − 2.4 − 1 = +0.4</p></>;break;
 case 'coverage':content=<><Metrics items={[['Expected','100'],['Observed','92'],['Missing','8']]}/><progress value="92" max="100" aria-label="Fixture coverage 92 percent"/><p>92% synthetic data coverage</p></>;break;
 case 'membership':content=<><strong className="ga-feature-title">Research membership</strong><p>Proposed access to model documentation, baselines and data exploration.</p><small>No purchase or subscription offered in this preview.</small></>;break;
 case 'collection':content=<div className="ga-ticker">{fixture.players.map((p,i)=><Player key={p.name} index={i}/>)}</div>;break;
 default:content=<p>Planned asset — no implementation yet.</p>;
 }
 return <section className="ga-asset" aria-label={title||asset.name}><header><h3>{title||asset.name}</h3><span className="ga-fixture">FIXTURE</span></header>{state==='stale'&&<p role="status">Stale sample — last fixture snapshot</p>}{content}</section>;
}
