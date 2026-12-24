# GolfDB+ frontend serving and cache — v1

The asset library remains fixture-first and lazy loaded. The **Data** link
opens the separate Serving & Cache workspace. Only explicit sign-in and
query changes or refreshes make requests; no background polling or production
data imports occur. Schedule cards share the authenticated in-memory cache.
For the other five catalogs, the Data workspace offers validated paginated
tables and JSON row inspection; generic card imports remain manual.

## Serving contracts

Same-origin GET `/api/serving?resource=models&limit=25&offset=0`.
All responses are versioned as `golfdb.serving.v1` and include resource, limit,
offset, fetched_at, rows, and season where applicable.
The browser and gateway both validate projection shape, duplicate entity IDs,
query correspondence and bounds. Null means unavailable. The gateway accepts
only enumerated resources and query keys, maximum 200 rows and offset 100000.

| Resource | Required permission | Fresh TTL | Maximum stale age | Upstream |
|---|---|---:|---:|---|
| players | golfdb:read:players | 5m | 15m | proposed /api/v1/serving/players |
| courses | golfdb:read:courses | 15m | 30m | proposed /api/v1/serving/courses |
| events | golfdb:read:events | 2m | 5m | proposed /api/v1/serving/events |
| shots | golfdb:read:shots | 15s | 60s | proposed /api/v1/serving/shots |
| models | golfdb:read:models | 5m | 15m | existing /api/v1/data-ops/models |
| schedule | golfdb:read:schedule | 5m | 15m | existing /api/v1/schedule |

The exact fields live in `src/serving/contracts.ts`. Existing model metadata
is projected without internal owner-schema names; model version and validation
status remain null. The proposed endpoints require a separate backend
implementation with stable pagination, unique canonical identifiers, and exact
contract projections before enabling.

## Production configuration (not provisioned)

Configure a trusted OIDC provider with public SPA client, authorization code +
PKCE, callback URL at the deployed frontend origin root, API audience distinct
from the SPA client ID, and the resource scopes above. The provider must issue
signed JWT **access tokens** containing issuer, audience, subject, expiry, issued
time and space-delimited scope. The current browser integration passes the API
audience as an extra authorization parameter; confirm that this is supported by
the chosen identity provider. Use access-token lifetimes of at most 15 minutes.

Set these in the frontend server-function environment, not VITE variables:

| Name | Purpose |
|---|---|
| GOLFDB_AUTH_ISSUER | HTTPS exact JWT issuer / OIDC authority |
| GOLFDB_AUTH_CLIENT_ID | Public SPA client identifier |
| GOLFDB_AUTH_AUDIENCE | API access-token audience |
| GOLFDB_AUTH_JWKS_URL | HTTPS signing-key endpoint |
| GOLFDB_API_ORIGIN | Approved HTTPS FastAPI origin, no path |
| DATA_OPS_API_TOKEN | Server-only upstream service credential (32+ characters) |
| GOLFDB_SERVING_ENABLED | Comma-separated allowlist; empty disables all |

Start with `models,schedule` only after staging authentication and upstream
contract checks. Never deploy a service token into a client bundle.
Do not grant user scopes based solely on frontend UI state. The BFF enforces
scopes and forwards the service token; the current contract assumes resource-level
access is sufficient for all rows. If row-level entitlements are required,
implement authorization on the backend before granting those scopes.

## Cache and data handling

- Memory only; 64 LRU query snapshots, at most 8 simultaneous requests.
- Same query coalesces; manual refresh bypasses TTL, but still coalesces.
- Stale fallback only for transient failures and within the resource maximum
  age at read; schema failures, 401/403, and disabled resources cannot fall back.
- Cache is cleared on session change, expiry, logout and auth rejection.
- Browser snapshots show the retrieval time and age at read; no periodic fetch.
- No persistent tokens, API rows or protected data in localStorage, layout
  export, fixture registry, browser storage cache or shared CDN.
- Service requests time out after 12 seconds; gateway bodies are limited to
  1 MB, and responses use private/no-store.
- Local sign-out removes the local session; provider logout/revocation is not
  implemented. A fresh page load requires another sign-in.

## Verify

```sh
npm ci
npm run typecheck
npm test
npm run build
npm run build:storybook
npx playwright install chromium
npm run test:browser
```

The gateway tests use locally generated signing keys and fake upstream
responses, not production credentials. Verify deployed Vercel function
routing, real provider callback, scope denial, logout and upstream pagination
in staging before enabling production. The local Vite server does not host
the production functions; its legacy authorized schedule gateway is for
local development only.

References: https://vercel.com/docs/functions/runtimes/node-js,
https://github.com/panva/jose, https://authts.github.io/oidc-client-ts/.
