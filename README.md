# GolfDB+ Frontend

Minimal React + TypeScript + Vite application shell. No demo content,
directory placeholders, customer data, status cards or automatic API requests.
The Backstage link preserves access to the separately authenticated portal.

The existing public liveness client and exact /api/health Vite/Vercel rewrite
are retained for integration testing. The current target is the legacy
developer FastAPI deployment; the independently deployed backend must pass
authenticated parity checks before any production URL is changed.

## Development

```bash
npm ci
npm test
npm run typecheck
npm run build
npm run dev
```

Never add database credentials or privileged API tokens to browser code.
Protected developer API routes are not available to unauthenticated clients.
