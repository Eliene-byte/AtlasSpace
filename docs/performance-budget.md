# Performance budgets

These are engineering guardrails for the first release, not claims about measured device performance.

## Initial transfer budgets

| Asset | Compressed budget |
|---|---:|
| Initial JavaScript | 40 KB gzip |
| Initial CSS | 30 KB gzip |
| Runtime third-party dependencies | 0 |

The build checks JavaScript and CSS gzip sizes in `scripts/check-bundle.mjs`. Any intentional budget increase should be documented with a measurement and a reason.

## Runtime principles

1. No permanent render loop for static scenes.
2. Cap backing-store pixel ratio to avoid excessive fill rate.
3. Bound procedural point counts by viewport and quality profile.
4. Draw only visible/needed elements.
5. Do not download scientific catalogs or large imagery at startup.
6. Add optional features through lazy-loaded modules.
7. Keep search and object metadata available when graphics acceleration is unavailable.

## Test matrix

Test at minimum:
- low-end integrated graphics with 4 GB RAM;
- mid-range laptop with 8 GB RAM;
- modern laptop with a dedicated GPU;
- narrow mobile viewport;
- browser with WebGL disabled (Canvas 2D baseline).

Record browser version, OS, CPU, GPU, RAM, viewport, draw duration and bundle transfer sizes. Do not publish a universal FPS guarantee from one machine.
