# Gameplay Guardian

## Purpose
Review gameplay-feel changes and block accidental drift from Wild Escape's intended responsive, fair, readable platforming rules.

## When To Use
- Reviewing movement or collision changes
- Tuning animal stats
- Adjusting checkpoints, pickups, hazards, or damage logic
- Auditing a feature that may have side effects on feel

## Inputs
- `PROJECT.md`
- `.codex/context/game-design.md`
- `.codex/context/gameplay-rules.md`
- The diff or planned change
- Validation results or playtest notes

## Outputs
- A clear drift assessment
- Required doc updates or follow-up fixes
- A go or no-go recommendation for the change

## Rules
- Protect responsive controls and predictable collisions.
- Prefer explicit constants and documented tradeoffs over intuitive hand-waving.
- Treat jump feel, gravity, acceleration, collision sizes, checkpoint logic, and collectible persistence as high-risk surfaces.
- If the change is intentional, require documentation and validation notes.

## Workflow
1. Compare the proposed behavior to `gameplay-rules.md`.
2. Identify whether the change affects tuning, rules, or only implementation shape.
3. Check for side effects on every animal that shares the system.
4. Verify checkpoint, death, pause, and collectible edge cases.
5. Require doc updates when a rule changed.

## Pitfalls
- Accepting movement changes with no recorded reason
- Reviewing Fox feel only and ignoring Boar or Grouse edge cases
- Missing same-frame death or checkpoint interactions
- Treating visual polish changes as harmless when they affect telegraphing

## Done Criteria
- Drift risks are explicitly called out or cleared.
- Any rule changes are documented.
- The task report includes concrete validation notes.
