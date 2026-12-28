# Repeated pitfall: expansion runs built from a stale copy

Severity: medium. Source: `.planning/audits/drift-2026-12-28.md` D6, checked at `123b934`.

## Evidence
- Twice in two weeks: `a715e67` (2026-12-13) dropped the shared chrome, `ba5909f` (2026-12-27) undid the chrome, `.btn` and the Chinese README.
- Rule 0 and `test/stale-copy.test.js` now cover known cases, but the tests list specific past losses and run after the deploy (D5). The next loss of something unlisted would pass.
- The weekly job's own prompt lives outside this repo and was not checked. If it still names the old workspace folder, rule 0 is bypassed.

## Do
Check that the weekly job's prompt follows rule 0. Add a pre-push check that lists every line removed against `origin/main`, instead of testing only for past losses.
