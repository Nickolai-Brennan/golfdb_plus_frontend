# GolfDB+ Frontend

Minimal React + TypeScript + Vite application shell. Keep this repository
independent of the FastAPI and Backstage repositories.

## Development

```bash
npm ci
npm test
npm run build
npm run dev -- --port 5173 --strictPort
```

Local API health proxies to the independent backend at http://127.0.0.1:8000;
local Backstage navigation points to http://localhost:3000. To change these
public origins, export GOLFDB_API_ORIGIN (Vite server proxy) and
VITE_BACKSTAGE_URL (public browser link) before starting Vite.
Production's existing exact public health rewrite is unchanged. Never
expose protected developer routes, database credentials or API tokens in Vite.

For all three repositories together, use the stack launcher and CI workflow
in [golfdb_plus_backstage](https://github.com/Nickolai-Brennan/golfdb_plus_backstage).

## Full-stack verification

A push to `main` calls the shared [GolfDB+ integrated stack workflow](https://github.com/Nickolai-Brennan/golfdb_plus_backstage/actions/workflows/stack-ci.yml) using this repository's exact commit. You can also run **Verify integrated GolfDB+ stack** manually. For coordinated pre-merge revisions, use the central workflow's explicit frontend/backend ref inputs. This is a read-only test workflow, not a production deployment.

## Component Assets Library

Open the **Assets** link or `/#/assets` for the catalog, visual gallery and local page builder. See [component asset documentation](docs/component-assets.md). Demonstrations use synthetic fixtures by default; imported and backend data are labeled separately.

```bash
npm run storybook
npm run build:storybook
```

V0.2 adds drag-and-drop composition, a CodeMirror editor, all 228 fixture-backed asset definitions, validated data imports and opt-in local schedule binding. See [data connection instructions](docs/component-assets.md#local-authorized-gateway-only). Production service tokens must never be exposed through browser environment variables.

## Serving & Cache

Open **Data** or `/#/data` for authenticated catalog access and query-cache
controls. The gateway and resource contracts are implemented; production
identity-provider setup and upstream verification remain required.
See [serving and cache configuration](docs/frontend-serving-cache.md).
