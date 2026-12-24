import { StrictMode, lazy, Suspense, useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

// Public navigation only; no credentials belong in Vite's client environment.
const backstage = import.meta.env.VITE_BACKSTAGE_URL ||
  (import.meta.env.DEV ? 'http://localhost:3000' : 'https://golfdb-plus-backstage.vercel.app');

const AssetStudio = lazy(() => import('./component-assets/AssetStudio').then(m => ({ default: m.AssetStudio })));
function subscribe(callback: () => void) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

// Intentionally minimal application shell. The existing health client and
// same-origin API proxy remain available for future authorized features.
function App() {
  const studio = useSyncExternalStore(subscribe, () => location.hash === "#/assets");
  return (
    <div className="shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="GolfDB+ home">GolfDB<span>+</span></a>
        <nav aria-label="Platform navigation">
          <a href="#/assets" style={{ marginRight: 20 }}>Assets</a>
          <a href={backstage}>Backstage</a>
        </nav>
      </header>
      <main aria-label="GolfDB+ workspace">{studio && <Suspense fallback={<p role="status">Loading asset library…</p>}><AssetStudio /></Suspense>}</main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
