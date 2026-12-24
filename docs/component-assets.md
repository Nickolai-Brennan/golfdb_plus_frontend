# GolfDB+ Component Assets — v0.1.0

## Repository audit
Baseline: main at 7611282fee6d4143ff566d4c3a8a7e662c308ae7. Existing frontend contained only the minimal shell (main.tsx/styles.css), health client/test, Vite proxy, Vercel exact health rewrite, and CI/stack workflows. No asset gallery, feature components, design system library, or Storybook configuration existed.

## Scope
228 catalog entries in 14 families, 28 fixture-ready entries (26 renderer kinds); 200 planned entries. This is the first complete vertical slice, not 228 individually implemented assets. Planned entries are searchable but cannot be placed. No upstream data, live subscriptions, credentials, real predictions, or rights-dependent images. All measurements and identities are synthetic.

Run from repository root:

```sh
npm ci
npm test
npm run build
npm run dev
npm run storybook
npm run build:storybook
```

Open the Assets link or /#/assets. Storybook runs on port 6006. The existing root remains the minimal shell; Backstage link and /api/health remain unchanged. Hash navigation avoids new server rewrite rules. Fixture CSS is scoped; the studio is lazy loaded.

## Asset contracts
- registry.ts: stable catalog IDs, family, renderer kind, default grid span, status, version, data provenance. Add a renderer kind and an explicit fixture mapping before changing an asset to fixture-ready.
- fixtures.ts: synthetic entity and measurement records. No network access.
- AssetRenderer: registry definition, optional custom title, ready/loading/empty/error/stale state. Composed local SVG charts represent fictional data, not calibrated flight or spatial models.
- layout.ts: versioned page layout; strictly validates IDs, unique keys, width, title and item count. Import cannot execute code or supply remote URLs.
- AssetStudio: search/filter catalog, add and remove entries, reorder via keyboard-operable buttons, resize grid span, customize title, set theme and viewport, import/export JSON, reset/clear. Layout persists in localStorage; no server writes. Theme/viewport reset on reload. Default layout starts with eight assets.

## Component matrix
| Family | Fixture-ready examples | Variants/states | Responsive behavior |
|---|---|---|---|
| Banners | Hero, news banner | Heading override; all states | Wrap content |
| Schedule | Upcoming, season, countdown | Single/multiple sample; static countdown | Stacked metadata |
| Players | Standard, trading, ratings | Standard/attribute bars | Fluid card |
| Tournament | Event overview | Event facts | Responsive metric grid |
| Course | Course overview, scorecard | Traits, par row | Horizontal table scroll |
| Live | Leaderboard, ticker, shot metrics | Fixture only | Scroll ticker |
| Statistics | Metric, trend, SG | Metric grid, line chart | Fluid plot |
| Specialty | Tracer, dispersion, zone | Distinct spatial strategies | Scalable plots |
| Rankings | GolfDB+ ranking | Rating table | Fluid row |
| Forecast | Player forecast, outcome range | Probabilities and ranges | Flexible bars |
| Editorial | Featured article | Sample excerpt | Wrap text |
| Research | Formula, coverage | Worked example | Fluid content |
| Commercial | Membership | Informational only | Wrap text |
| Collections | Player carousel | Horizontal collection | Scroll |

All use scoped semantic surface/text/border/accent tokens; dark/light studio theme and keyboard-focus styles. Gallery demonstrates all ready entries. Storybook covers gallery, key examples, builder, loading/empty/error/stale states.

## Verification
Run npm test and npm run build; additionally npm run build:storybook. Browser smoke and accessibility review should cover keyboard navigation, focus, imports, responsiveness, contrast and data states before production use. Current fixtures must not be connected to live views as real data. Replace fixture-only render contracts with typed production adapters after approving API/model schemas and licensing.

## Ongoing maintenance
Use the existing IDs; never recycle an ID. Add meaningful asset fixtures and tests for each new renderer. Keep planned entries separate. Preserve the original backend/Backstage repository boundaries and API rewrite. Use an opt-in gallery, not a replacement homepage.
