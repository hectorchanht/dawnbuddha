// Dawn Buddha — stale-copy seam. Run: node --test test/
// ba5909f (auto-expansion, 2026-12-27) was built from an old workspace copy: it put
// English back into README.md, skipped README.en.md and undid the .btn refactor.
// These fail the moment a push does any of that again (CI: test.yml).
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const html = read("index.html");
const zh = read("README.md");
const en = read("README.en.md");

test("README.md is Traditional Chinese, README.en.md is English, each links the other", () => {
  const share = (s) => {
    const text = s.replace(/\(https?:[^)]*\)|https?:\S+|`[^`]*`/g, "");
    const han = (text.match(/\p{Script=Han}/gu) || []).length;
    return han / (han + (text.match(/[A-Za-z]+/g) || []).length);
  };
  assert.ok(share(zh) > 0.6, `README.md Han share ${share(zh).toFixed(2)}: the Chinese README was overwritten`);
  assert.ok(share(en) < 0.4, `README.en.md Han share ${share(en).toFixed(2)}: expected English`);
  for (const [name, s] of [["README.md", zh], ["README.en.md", en]]) {
    assert.ok(s.includes("(README.md)") && s.includes("(README.en.md)"), `${name} lost the language links`);
  }
});

test("both READMEs and both page languages state the same version and date", () => {
  const first = (s, re, what) => { const m = s.match(re); assert.ok(m, `no version in ${what}`); return `${m[1]} ${m[2]}`; };
  const want = first(html, /STATUS · (v[\d.]+) (\d{4}-\d\d-\d\d)/, "index.html en");
  assert.equal(first(html, /現況 · (v[\d.]+) (\d{4}-\d\d-\d\d)/, "index.html zh"), want);
  assert.equal(first(zh, /(v\d[\d.]*)（(\d{4}-\d\d-\d\d)）/, "README.md"), want, "README.md is behind the page");
  assert.equal(first(en, /(v\d[\d.]*) \((\d{4}-\d\d-\d\d)\)/, "README.en.md"), want, "README.en.md is behind the page");
});

test("every button takes its look from .btn", () => {
  assert.match(html, /^\.btn\{/m);
  assert.match(html, /<button class="btn" id="langBtn"/);
  assert.doesNotMatch(html, /class="(?:act|lang)\b/, "the pre-bc1ec6b button classes are back");
});
