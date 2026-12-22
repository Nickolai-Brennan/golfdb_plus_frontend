# GolfDB+ Frontend

Independent React + TypeScript + Vite frontend. It uses a single allowlisted same-origin Vercel rewrite for FastAPI process health and provides links to the existing authenticated Backstage developer portal and API reference.

## Install and verify
```bash
npm ci
npm test
npm run build
npm run dev
```

Production: import this repository into the existing golfdbplus Vercel team, select Vite and main, and use the committed vercel.json. No token or database URL belongs in client code. API health route: /api/health. Process health does not verify database readiness.

Customer player/course/event/shot APIs and customer authentication are not provided by the existing developer backend. Implement authorized customer contracts separately before adding customer data access. Never proxy the developer API's protected /api/v1/data-ops routes to unauthenticated clients. Each backend remains independently deployed. Manual Refresh avoids persistent polling and free-host cold starts may require a retry.
