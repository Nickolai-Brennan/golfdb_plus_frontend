# GolfDB+ Component Assets — v0.2.0

## Implemented scope
228 stable asset IDs, 14 families, 16 reusable visual kinds. Each ID has an explicit, named synthetic fixture and a validated display-data payload rather than a planned placeholder. This is a data-driven presentation library, not 228 fully independent applications or validated scientific models. Some specialized views use schematic geometry, not aerial imagery or measured greens. The geographic strength asset uses schematic country-centroid markers and labeled comparison values; precise geospatial boundaries are pending. Live/forecast/commerce labels are demonstration concepts, never live claims. No real purchases, subscriptions or newsletter submissions.

## Run
```sh
npm ci
npm test
npm run build
npm run dev -- --host 127.0.0.1 --port 5173
npm run storybook
npm run build:storybook
npx playwright install chromium
npm run test:browser
```
Use /#/assets. Existing homepage, Backstage navigation, health rewrite and repository separation are preserved.

## Asset matrix
All kinds accept the typed headline + label/value payload and ready/loading/empty/error/stale states, provenance, title override, scoped theme tokens, responsive cards and keyboard-accessible native controls.
| Kind | Presentation and interaction |
|---|---|
| banner | Headline and key details |
| profile | Initial avatar and summary |
| metrics | Responsive measurement grid |
| table/calendar | Search, reverse order, scroll |
| chart | Line/bar toggle, values and tooltips |
| radar | Attribute polygon and labeled meters |
| probability | Explicit % meters; nested categories allowed |
| progress | Single 0–100 progress measurement |
| range | Three ordered endpoints/center |
| carousel | Previous/next controls |
| map | Schematic layers with toggles |
| flight/surface | Rotatable projected synthetic XYZ geometry |
| calculator | Editable expected-stroke inputs |
| article | Readable excerpt |
 
## Composition
Drag from catalog to a slot or end drop target. Drag the handle to reorder; Add, Remove, and arrow buttons provide keyboard/touch alternatives. Choose span, title and data source. Existing v1 layout JSON remains compatible. Browser storage contains layout configuration only (no imported payload or protected response). Import validates identifiers, spans, keys, source compatibility and maximum count. JSON editor is CodeMirror; apply updates only after validation. Generated React TSX can be edited and downloaded but is never evaluated or compiled in the live studio. Layout export is standalone fixture preview source.

## Data contracts
The authoritative backend is Nickolai-Brennan/golfdb_plus_backend:
- catalog/fastapi-openapi.json, app/main.py: GET /health (public process liveness; never claim database health).
- app/season_schedule.py: GET /api/v1/schedule, authenticated, 15-field TournamentScheduleRow. Week boundaries are not guaranteed competition dates. Null locations and unresolved IDs remain explicit.
- app/data_ops.py: protected service-token endpoints. Never expose service credentials or internal schema/operations data through frontend rewrites.

Bindings: fixture (default), imported (all assets), schedule (compatible schedule-related assets), health (API product asset). Imported display payload and schedule snapshots live in session memory and are clearly identified; an empty/missing source never quietly switches to fixtures. Schedule access is manual; cancelled requests cannot overwrite a newer request. The frontend rejects malformed backend responses or unexpected provenance. No pollers.

### Local authorized gateway only
Run the backend separately. Set GOLFDB_ASSET_LOCAL_API=1, GOLFDB_API_ORIGIN to local or HTTPS backend, and DATA_OPS_API_TOKEN via a secure server-side environment. Do not prefix the token with VITE_, store in browser, or commit it. Bind Vite to loopback. The exact GET /api/assets/schedule adapter rejects other methods, non-loopback clients, cross-site origins, arbitrary paths/parameters, oversized responses and redirects. It returns JSON with no-store. This is not a production authentication layer. Production has no schedule proxy or exposed token; use authorized schedule JSON imports until a session-authenticated BFF is integrated. Existing /api/health remains available.

## Tests and performance
CI runs registry/contract/layout/gateway tests, SSR rendering for all assets, TypeScript and production build, and Storybook static build. The local HTTP gateway integration uses a synthetic upstream and test-only token; it does not call production. Gallery renders 24 cards per page. Asset studio and CodeMirror are independently lazy-loaded. Storybook is a development dependency. Browser smoke passed locally using headless Chromium: gallery, calculator, drag add/reorder, CodeMirror data validation, disabled gateway, schedule import, mobile overflow and layout persistence. CI now runs the browser smoke as well. Full visual/accessibility audit and deployed authenticated backend verification remain acceptance gates.

## Maintenance
Keep stable IDs, version visual contracts, curate fixtures by asset, and extend the backend only after validating authorization and source rights. Do not use synthetic displays as real model outputs. Add specialized map, data-grain and geometry contracts as verified sources become available.
