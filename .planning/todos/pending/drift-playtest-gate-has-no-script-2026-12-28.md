# The required 360 px Playwright playtest is not in the repo

Severity: low. Source: `.planning/audits/drift-2026-12-28.md` D8, checked at `123b934`.

## Evidence
- `EXPANSION-QUEUE.md:60` makes it a gate before deploy. There is no script, dependency or CI job for it, so whether it ran cannot be checked. A scripted version could have caught D3.

## Do
Commit the playtest as a script and run it in CI: 360 px, walk a life to the end, plant its seed, no page errors.
