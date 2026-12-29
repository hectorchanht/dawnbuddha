# A saved plant with an unknown seed stops the page from rendering

Severity: medium, latent: no player can hit it today. Source: `.planning/audits/coverage-2026-12-29.md` C1, checked at `88689c7`.

## Evidence
- `seedById` answers null for an unknown id; `render()` then reads `s.en` and throws. The remaining plots and the stories stay empty, on every visit, because the save itself is never repaired. The only way out is "start over", which erases every life (D2).
- Trigger: any run that removes or renames a shipped seed. Checked over the whole history of `courses.js`: all 93 course seeds ever live still exist (`ms5` and `ms10` never reached a player).
- `test/lives.test.js` now fails if a shipped seed disappears. That guards the trigger, not the crash.

## Do
In `load()`, drop plots, `sel` and `inv` entries whose seed is unknown. Delete the `todo` option of "BUG C1" in `test/play.test.js`.
