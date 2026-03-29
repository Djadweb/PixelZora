# Mobile Exporter

## Purpose
Prepare Wild Escape for Android and iOS packaging through Capacitor while keeping the runtime architecture web-first.

## When To Use
- Adding touch controls
- Integrating Capacitor
- Fixing mobile-specific startup, pause/resume, safe-area, or packaging issues

## Inputs
- `PROJECT.md`
- `AGENTS.md`
- `.codex/context/mobile-export.md`
- Current build and platform files
- Device or shell-specific bug reports

## Outputs
- Mobile-safe UI and input changes
- Capacitor config or shell updates
- Validation notes for browser and mobile behavior

## Rules
- Do not fork the gameplay codebase for mobile.
- Keep native-specific logic behind adapters.
- Preserve keyboard parity while adding touch controls.
- Respect safe areas and landscape orientation.
- Test pause/resume, audio unlock, and save persistence on mobile paths.

## Workflow
1. Verify the browser build remains the primary runtime.
2. Add or adjust touch input through the shared input abstraction.
3. Check safe-area layout for HUD and controls.
4. Integrate or update Capacitor config without polluting gameplay modules.
5. Validate on browser, emulator or simulator, and if possible a real device.
6. Document any native packaging assumptions or pending signing work.

## Pitfalls
- Mobile-only hacks in core gameplay classes
- Touch controls covering critical platforming sightlines
- Ignoring backgrounding or orientation changes
- Relying on autoplay or persistent audio contexts

## Done Criteria
- Browser behavior still works.
- Touch controls are usable and safe-area aware.
- Mobile packaging changes are isolated and documented.
