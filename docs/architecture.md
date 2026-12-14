# AtlasSpace architecture

## Runtime layers

- **Application shell:** semantic HTML and responsive CSS. No UI framework is required for the baseline experience.
- **Interaction controller:** TypeScript owns navigation, search, object selection, input handling and quality profiles.
- **Renderer:** Canvas 2D is the baseline renderer. It is deliberately isolated from catalog metadata so another renderer can be introduced later.
- **Scientific catalog:** the current in-memory catalog is a small demonstration dataset. It is not a substitute for a sourced astronomy database.
- **Build tooling:** Vite bundles TypeScript and CSS. TypeScript strict mode runs before every production build.

## Rendering contract

The renderer draws only after a user interaction or viewport/quality change. There is no permanent animation loop. The current scene cost is measured around each draw call.

The renderer must:
- cap device-pixel ratio according to the selected quality profile;
- bound procedural point counts;
- avoid per-frame allocations and timers;
- keep the scene usable without WebGL or WebGPU;
- clearly label schematic illustrations.

## Future renderer integration

An accelerated renderer may be added as an optional implementation behind a small interface. It must not be imported by the baseline entry point. Feature detection must happen before loading its chunk, and failure must return to Canvas 2D without losing navigation or selected-object state.

## Coordinates

Do not treat the current screen-space drawings as a physical coordinate model. Future scientific coordinates must use explicit reference frames, units, epochs and transformations. Rendering coordinates should be camera-relative and must not be used as scientific source data.
