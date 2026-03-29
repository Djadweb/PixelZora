# Task Checklist

Before closing any task, confirm:

- `PROJECT.md` still supports the change.
- `AGENTS.md` and the relevant `.codex/context/*` rules were followed.
- The change is small enough to review and does not create avoidable architectural drift.
- Build validation was run if the app scaffold exists.
- Lint and typecheck were run if available.
- Deterministic logic tests were added or updated where relevant.
- Docs were updated if behavior, data contracts, or pipeline rules changed.
- No orphan assets or stale runtime references were introduced.
- No dead imports or unused files were added.
- No gameplay magic numbers were introduced without named constants or config.
- No unexplained engine hacks were added.
- Jump feel, gravity, acceleration, collision sizes, checkpoints, and collectible behavior did not drift unintentionally.
- Risks and assumptions are stated in the task report.
