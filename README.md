# AtlasSpace

**Explore beyond limits.**

AtlasSpace is a lightweight, browser-based scientific explorer for Earth, the Solar System, the Milky Way and the observable universe.

## Core principles

- **One experience, adaptive performance:** the interface and scientific capabilities remain consistent while rendering quality adapts to the device.
- **Lightweight by default:** no heavy runtime framework in the initial foundation; features are loaded only when needed.
- **Progressive data:** request only the visible data at the required level of detail.
- **Scientific provenance:** distinguish observations, estimates, artistic visualizations and simulations.
- **Graceful degradation:** preserve useful exploration when advanced graphics capabilities are unavailable.

## Initial technical direction

- TypeScript with a minimal Vite build pipeline.
- Canvas 2D as the baseline renderer.
- Modular rendering and navigation interfaces, allowing an optional accelerated renderer later.
- No runtime dependencies in the initial milestone.
- Automated type-check and production-build validation with GitHub Actions.

## Development

```bash
npm install
npm run dev
```

Production validation:

```bash
npm run typecheck
npm run build
```

## Project status

The repository is starting with the lightweight application foundation. Real scientific catalogs, 3D rendering, Earth imagery and the knowledge library will be introduced incrementally and benchmarked before becoming part of the default experience.
