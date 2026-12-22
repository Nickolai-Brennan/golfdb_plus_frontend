import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { checkHealth } from './health';
import './styles.css';

const backend = 'https://golfdb-plus-fastapi-7vak.onrender.com';
const backstage = 'https://golfdb-plus-backstage.vercel.app';
type Status = 'checking' | 'online' | 'unavailable';

function App() {
  const [status, setStatus] = useState<Status>('checking');
  const [checkedAt, setCheckedAt] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 60000);
    let current = true;
    setStatus('checking');
    checkHealth(controller.signal)
      .then(() => { if (current) setStatus('online'); })
      .catch(() => { if (current) setStatus('unavailable'); })
      .finally(() => {
        window.clearTimeout(timeout);
        if (current) setCheckedAt(new Date().toISOString());
      });
    return () => { current = false; controller.abort(); window.clearTimeout(timeout); };
  }, [attempt]);

  return (
    <div className="shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="GolfDB+ home"><span className="brand-mark">G+</span><span>GolfDB<span className="plus">+</span><small>PLATFORM</small></span></a>
        <nav aria-label="Main navigation">
          <a className="nav active" href="#overview"><span className="nav-icon">◫</span> Overview</a>
          <a className="nav" href="#connection"><span className="nav-icon">⌁</span> API connection</a>
          <a className="nav" href={backstage}><span className="nav-icon">↗</span> Backstage</a>
          <a className="nav" href={backend + '/docs'}><span className="nav-icon">↗</span> API reference</a>
        </nav>
        <div className="side-footer"><span className="dot" /> Frontend v0.1.0</div>
      </aside>
      <main id="overview">
        <header><span>GolfDB+ / Platform</span><a href={backstage} className="admin">Developer portal ↗</a></header>
        <section className="hero">
          <div className="eyebrow">GOLF DATA & ANALYTICS</div>
          <h1>GolfDB+ platform</h1>
          <p>Explore the foundation connecting our analytics frontend, developer API and data operations.</p>
          <div className="hero-actions"><a className="primary" href={backend + '/docs'}>Explore API ↗</a><a className="secondary" href={backstage}>Open Backstage ↗</a></div>
        </section>
        <section id="connection" className="section">
          <div className="section-heading"><div><h2>Platform connection</h2><p>Live liveness check for the existing FastAPI service.</p></div><button onClick={() => setAttempt(n => n+1)} disabled={status==='checking'}>{status === 'checking' ? 'Checking…' : 'Refresh status'}</button></div>
          <div className="status-grid">
            <article className="panel">
              <span className="label">Frontend</span><div className="panel-title"><h3>React + Vite</h3><span className="state online">Loaded</span></div><p>Independent application hosted on Vercel.</p>
            </article>
            <article className="panel" aria-live="polite">
              <span className="label">Backend</span><div className="panel-title"><h3>FastAPI</h3><span className={'state '+status}>{status === 'online' ? 'Online' : status === 'checking' ? 'Checking' : 'Unverified'}</span></div><p>{status === 'online' ? 'Verified response from the developer API.' : status === 'checking' ? 'Waiting for the API. Free hosting may need time to wake.' : 'No verified response. Try refreshing after the service wakes.'}</p>
              {checkedAt && <small>Last check: {new Date(checkedAt).toLocaleString()}</small>}
            </article>
            <article className="panel">
              <span className="label">Data layer</span><div className="panel-title"><h3>Neon PostgreSQL</h3><span className="state neutral">Protected</span></div><p>Database readiness requires authenticated backend access. No credentials are exposed here.</p>
            </article>
          </div>
          <div className="endpoint"><div><span className="label">Public API base URL</span><p><code>{backend}</code></p></div><a href={backend + '/health'}>Health endpoint ↗</a></div>
        </section>
        <section className="section">
          <div className="section-heading"><div><h2>Platform directories</h2><p>Planned customer-facing data views. Not yet connected to customer API routes.</p></div></div>
          <div className="directory-grid">
            {[
              ['Players','Profiles, performance and rankings'],
              ['Courses','Course attributes, scorecards and maps'],
              ['Events','Schedules, leaderboards and results'],
              ['Shot Tracker','Shot-by-shot and course-level analysis'],
            ].map(([name, description], i) => <article className="directory" key={name}><span className="directory-index">{['P','C','E','S'][i]}</span><h3>{name}</h3><p>{description}</p><span className="state neutral">Not connected</span></article>)}
          </div>
        </section>
        <footer>GolfDB+ · Customer analytics foundation <span>Data access remains protected</span></footer>
      </main>
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
