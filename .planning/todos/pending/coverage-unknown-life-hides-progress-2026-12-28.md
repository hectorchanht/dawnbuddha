# A save that points at a removed life hides the player's Buddha progress

Severity: low, latent: no player can hit it today. Source: `.planning/audits/coverage-2026-12-29.md` C3, checked at `c1f739c`.

## Evidence
- `curCourse()` falls back to the Buddha for an unknown `S.cur`, but `curProg()` still uses the unknown id. The card shows Buddha chapter 1 while the shelf says "Chapter 6 of 12", and answers are saved under the dead id.
- The player gets out by tapping any life on the shelf; nothing is lost.
- Trigger: a run that removes or renames a shipped life. `test/screens.test.js` now fails if one disappears. That guards the trigger, not the behaviour.
- A saved `sel` with an unknown seed also throws, on planting (`plotTap`, `s.id`): same cause as C1, fix them together.

## Do
In `load()`, or once `COURSES` exists, reset an unknown `cur` to `buddha`. Delete the `todo` option of "BUG C3" in `test/screens.test.js`.
