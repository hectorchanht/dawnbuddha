# CI cannot stop a bad deploy

Severity: medium. Source: `.planning/audits/drift-2026-12-28.md` D5, checked at `123b934`.

## Evidence
- `EXPANSION-QUEUE.md` rule 4 says a failed gate means no deploy; rule 5 says a push to `main` is the deploy. CI starts after that push.
- It happened: `ba5909f` and `3d05ac8` went to `main` with dawn-chrome red (runs 52136115456 and 52136184294). `123b934` repaired it.

## Do
Have expansion runs push a branch and fast-forward `main` only when all three workflows are green, or protect `main` with required checks. Update rule 5 to match.
