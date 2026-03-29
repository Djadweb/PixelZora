# Asset Integrator

## Purpose
Add or normalize spritesheets, tilemaps, animations, audio, and related metadata safely for Wild Escape.

## When To Use
- Importing animal or enemy art
- Creating animation configs
- Adding Tiled maps or updating layer conventions
- Preparing runtime assets from the provided source pack

## Inputs
- `PROJECT.md`
- `.codex/context/content-pipeline.md`
- `.codex/context/architecture.md`
- Source files in `assets/`
- The target runtime folders or loader code

## Outputs
- Runtime-ready asset files and references
- Updated animation or map metadata
- Validation notes for naming, alignment, and content conventions

## Rules
- Treat `assets/` as source material, not final runtime structure.
- Prefer `assets/PNG/Without_shadow/` for gameplay sprites unless there is a documented reason to keep shadowed sheets.
- Normalize inconsistent source naming during import.
- Keep one clear owner for each runtime asset key.
- Update docs if naming, layer standards, or import rules change.

## Workflow
1. Inspect the source asset and choose the runtime export target.
2. Normalize names and directory placement.
3. Verify frame size, origin, and animation frame order.
4. Connect the asset through config or loaders, not hardcoded scene literals.
5. Run a sandbox or level check for alignment and readability.
6. Remove stale references or duplicated runtime copies.

## Pitfalls
- Shipping mixed-case runtime file names
- Loading both shadowed and non-shadowed versions without a clear reason
- Letting Tiled object names drift from the documented conventions
- Forgetting to update collectible counts or metadata after map edits

## Done Criteria
- Runtime assets follow repo naming and directory rules.
- Animation alignment is verified.
- No stale or duplicate references remain.
- Documentation still matches the pipeline in use.
