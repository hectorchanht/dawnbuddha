# Stale lines in the expansion queue

Severity: low. Source: `.planning/audits/drift-2026-12-28.md` D13, checked at `123b934`.

## Evidence
- `EXPANSION-QUEUE.md:223` still says Queue D goes before new lives, though Queue D is finished.
- `EXPANSION-QUEUE.md:257` says Queue A2 has 24 figures; it lists 27.
- `EXPANSION-QUEUE.md:190` keeps the Prodigal Son open without saying that Jesus chapter 5 already tells it in brief and `test/sages.test.js:69` counts it as present. A run could duplicate it.

## Do
Mark Queue D complete in its heading, correct the figure count, and note on the Prodigal Son item what chapter 5 already covers.
