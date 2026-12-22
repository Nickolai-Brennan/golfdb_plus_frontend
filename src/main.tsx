import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

// Public navigation only; no credentials belong in Vite's client environment.
const backstage = import.meta.env.VITE_BACKSTAGE_URL ||
  (import.meta.env.DEV ? 'http://localhost:3000' : 'https://golfdb-plus-backstage.vercel.app');

// Intentionally empty application shell. The existing health client and
// same-origin API proxy remain available for future authorized features.
function App() {
  return (
    <div className="shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="GolfDB+ home">GolfDB<span>+</span></a>
        <nav aria-label="Platform navigation">
          <a href={backstage}>Backstage</a>
        </nav>
      </header>
      <main aria-label="GolfDB+ workspace" />
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
