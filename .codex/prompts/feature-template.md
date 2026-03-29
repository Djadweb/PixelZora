# Feature Prompt Template

## User Story
[Describe the player-facing need.]

## Gameplay Intent
[Explain how this supports Wild Escape's movement, readability, progression, or animal identity.]

## Required Systems
- [Player, hazard, camera, save, UI, audio, etc.]

## Files To Inspect First
- `PROJECT.md`
- `AGENTS.md`
- Relevant `.codex/context/*`
- [Add implementation files here.]

## Implementation Boundaries
- Keep engine, gameplay, content, and platform concerns separated.
- Prefer data-driven rules over scene-specific branching.
- Do not break keyboard support while adding touch or mobile behavior.

## Acceptance Criteria
- [Behavior]
- [Validation]
- [Docs/tests updated]

## Tests And Docs Needed
- [Unit test]
- [Browser smoke]
- [Gameplay-rules update]
