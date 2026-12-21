// Dawn Buddha — shared chrome seam. Run: node --test test/
// a715e67 (auto-expansion, 2026-12-13) rebuilt index.html from a stale copy and
// silently dropped the dawn-chrome adoption (746a999). This fails the moment
// index.html loses a shared-chrome region again; the full drift check against the
// live canon is `node scripts/dawn-chrome.mjs check` (CI: dawn-chrome.yml).
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

test("index.html carries every shared dawn-chrome region", () => {
  for (const r of ["style", "header", "footer"]) {
    assert.ok(html.includes(`<!--dawn-chrome:${r}-->`) && html.includes(`<!--/dawn-chrome:${r}-->`), `missing dawn-chrome ${r} region — run node scripts/dawn-chrome.mjs adopt . (then sync)`);
  }
  assert.match(html, /data-dawn-chrome="header"/);
  assert.match(html, /data-dawn-chrome="footer"/);
});

test("no hand-rolled header/footer layout rules left behind", () => {
  assert.doesNotMatch(html, /^header,footer\{max-width:960px/m);
});
