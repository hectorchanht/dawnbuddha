# Dead code

Severity: low. Source: `.planning/audits/drift-2026-12-28.md` D9, checked at `123b934`.

## Evidence
- `courses.js:98` (`OVER`, seed ms5) and `:103` (`NEBO`, seed ms10): about 7.5 KB sent to every visitor, then dropped by the Moses fix patch at `courses.js:107-116`. The comment at `:93` still says 10 chapters.
- `index.html:412` writes `P.unlocked`, which nothing reads; stories unlock only through `S.unlocked`. The page copy describes the bloom-only behaviour.
- The `jWho` strings (`index.html:291`, `:293`) are unused; `:379` builds the banner itself.
- The `cta_click` tracking (`index.html:731`) can never fire: no element has `data-cta`.
- Every course sets `trad`; the page never reads it.

## Do
Remove each item. Check that no other product reads `trad` first (OpenClassics uses its own shelves). Decide whether finishing chapters should unlock stories before deleting the `P.unlocked` write.
