# Mobile Export Guide

## Build Flow
1. Build the web game with Vite.
2. Sync the built assets into Capacitor.
3. Open the native shell in Android Studio or Xcode.
4. Configure signing, icons, splash assets, and versioning.
5. Test on device before store submission.

Target command flow once the app scaffold exists:
```bash
npm run build
npx cap sync
npx cap open android
npx cap open ios
```

## Web-Safe Code Requirements
- Keep gameplay code browser-safe first.
- Avoid direct native APIs from gameplay systems.
- Put mobile-specific integrations behind adapters.
- Assume WebView constraints: asset paths, audio unlock, backgrounding, and resize events.

## Touch-Control Considerations
- Minimum controls for MVP:
  - left
  - right
  - jump
  - pause
- Buttons need large touch targets and clear pressed states.
- Avoid placing core buttons flush to the bottom corners on notched devices.
- Touch controls must use the same input abstraction as keyboard and future gamepad support.

## Safe Area Considerations
- Landscape-first presentation.
- Respect notches and rounded corners through CSS env safe-area values or equivalent layout padding.
- HUD and touch controls must remain clear of camera-critical sightlines.
- Orientation changes should pause gameplay and show a landscape reminder.

## Mobile Performance Constraints
- Aim for stable `60 FPS` on modern devices and consistent `30 FPS` minimum on mid-range phones.
- Limit simultaneous active physics bodies and particle spam.
- Prefer per-world or per-level asset loading over loading the full game up front.
- Keep parallax layers lightweight and optional if they threaten frame stability.

## Audio And Mobile Browser Gotchas
- Unlock audio on first user interaction.
- Handle audio context suspend and resume on backgrounding.
- Do not assume autoplay.
- Test pause and resume after phone lock, app switching, and browser tab changes.

## Icons And Splash Assets
- Do not ship placeholders to stores.
- Track missing production assets explicitly:
  - app icon set
  - splash screen art
  - store screenshots
  - feature graphic for Android

## Android Signing Checklist
- Android Studio, SDK, and JDK installed
- package id confirmed
- version code and version name updated
- keystore created and stored safely
- AAB generated
- device test completed for touch, pause/resume, and save persistence

## iOS Signing Checklist
- Xcode and Apple Developer account available
- bundle id confirmed
- team and signing configured
- build number and version updated
- archive validated in Organizer
- device test completed for safe area, interruptions, and audio resume

## Release-Build Reminders
- Verify no browser chrome leaks into the wrapped app.
- Verify touch controls on multiple screen sizes.
- Verify settings and saves survive app restart.
- Verify app starts cleanly offline after installation where expected.
- Keep the native shell thin. The gameplay code stays in the shared web app.
