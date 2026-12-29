# The Buddha course and the Depth Standard are not tested

Severity: medium. Source: `.planning/audits/drift-2026-12-28.md` D7, checked at `123b934`.

## Evidence
- `test/sages.test.js:19` is titled "every life" but reads only `EXTRA_COURSES`. The Buddha's 12 chapters are inline (`index.html:206`, `:313`) and never checked. The probe found them well-formed today.
- The 8-chapter minimum is asserted only for the two sages. All 11 lives meet it today (8 to 12), but a new 3-chapter stub would pass.
- README chapter counts match the code today; no test pins them.

## Do
Load the Buddha course in the format test, assert 8+ chapters for every life, and compare README counts with the code.

## Done
`test/lives.test.js`: Buddha format, 8+ chapters for all 11 lives, and life/chapter counts in both READMEs.
