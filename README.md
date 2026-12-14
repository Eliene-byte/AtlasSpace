# AtlasSpace

**Explore beyond limits.**

AtlasSpace is a lightweight, browser-based astronomical explorer. This repository contains the first interactive foundation: a responsive observatory interface, a procedural Canvas 2D renderer, a curated demonstration catalog, object search, navigation between cosmic scales, and adaptive rendering quality.

## Run locally

Requirements: Node.js 20 or newer.

    npm install
    npm run dev

Production build and strict TypeScript validation:

    npm run build

## Current capabilities

- Four navigable views: Milky Way, Solar System, Earth and deep space.
- Searchable demonstration catalog with object facts and aliases.
- Pan by dragging; zoom with the mouse wheel, buttons or keyboard.
- Automatic, economical, balanced and high rendering profiles.
- Canvas rendering with capped device-pixel ratio and no continuous scene redraw loop.
- Responsive desktop and mobile layout.
- No runtime JavaScript dependencies.

## Scientific transparency

The current scenes are **schematic illustrations**, not real satellite imagery, astrometric maps, to-scale orbital diagrams, live observations or scientific simulations. The demonstration catalog is intentionally small. Each scene labels its illustrative nature so it cannot be mistaken for observational data.

## Performance approach

The project starts with native browser APIs and Canvas 2D to keep startup costs low. More expensive renderers, image datasets and astronomical catalogs will only be introduced behind measured performance budgets and progressive loading.

## Engineering documentation

- [Architecture](docs/architecture.md)
- [Performance budgets](docs/performance-budget.md)
- [Scientific data policy](docs/scientific-data-policy.md)

## Roadmap

1. Validate this foundation with automated builds and browser performance tests.
2. Add a tested scientific data model, provenance and source links.
3. Introduce tiled catalog streaming and cache policies.
4. Add optional accelerated rendering without making it a requirement for the baseline experience.
5. Integrate real Earth and astronomy datasets with explicit licensing, timestamps and uncertainty metadata.

## License

No license has been selected yet. Do not assume the project is open for reuse until a license file is added.
