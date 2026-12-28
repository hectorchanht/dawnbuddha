# The bloom hint can never show

Severity: medium. Source: `.planning/audits/drift-2026-12-28.md` D4, checked at `123b934`.

## Evidence
- `index.html:308` looks for `type==="bloom"`. Plots are only ever `plant` or `tangle`; a bloom is a `plant` with `growth>=3`.
- Probe: with a finished flower on the plot, the hint still says to water it. The "tap it to gather it and unlock a story" text is unreachable.

## Do
Test for `p.type==="plant" && p.growth>=3` before the water hint. Add a test.
