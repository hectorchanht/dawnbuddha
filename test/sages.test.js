// Dawn Buddha — content + seam tests. Run: node --test test/
// Fails if a life loses its format, a sage chapter loses its 3-to-90 layer,
// a required teaching disappears, or the page stops rendering the layer.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
global.window = {};
require(path.join(root, "courses.js"));
const COURSES = window.EXTRA_COURSES;
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const byId = id => COURSES.find(c => c.id === id);
const allText = c => JSON.stringify(c);

test("every life keeps the chapter format (bilingual, 3 options, 3 reflections, teaching, seed)", () => {
  for (const c of COURSES) {
    assert.ok(c.id && c.enFig && c.zhFig && c.enEra && c.zhEra, `${c.id}: course header`);
    c.chapters.forEach((ch, i) => {
      const at = `${c.id} ch${i + 1}`;
      for (const k of ["enT", "zhT", "en", "zh", "enP", "zhP", "enTeach", "zhTeach"]) assert.ok(typeof ch[k] === "string" && ch[k].trim(), `${at}: ${k}`);
      for (const k of ["enO", "zhO", "enR", "zhR"]) assert.equal((ch[k] || []).length, 3, `${at}: ${k} has 3`);
      assert.ok(ch.seed && ch.seed.id && ch.seed.en && ch.seed.zh && ch.seed.lessonEn && ch.seed.lessonZh, `${at}: seed`);
      assert.ok(ch.enT.startsWith(`${i + 1} · `) && ch.zhT.startsWith(`${i + 1} · `), `${at}: numbered title (${ch.enT})`);
    });
  }
});

test("seed ids are unique across every life and the page's own seeds", () => {
  const pageIds = [...html.matchAll(/\{id:"([a-z0-9]+)",icon:/g)].map(m => m[1]);
  const ids = COURSES.flatMap(c => c.chapters.map(ch => ch.seed.id));
  const seen = new Set();
  for (const id of ids) { assert.ok(!seen.has(id), `duplicate seed ${id}`); seen.add(id); }
  for (const id of ids) assert.ok(!pageIds.includes(id), `course seed ${id} collides with a page seed`);
});

test("the Sages series: Dawn Confucius and Dawn Jesus exist as full-arc lives", () => {
  assert.deepEqual(window.SAGES, ["confucius", "jesus"]);
  for (const [id, brand] of [["confucius", "Dawn Confucius"], ["jesus", "Dawn Jesus"]]) {
    const c = byId(id);
    assert.ok(c, `${id} course present`);
    assert.equal(c.series, "sages");
    assert.equal(c.brandEn, brand);
    assert.ok(c.brandZh, `${id} brandZh`);
    assert.ok(c.chapters.length >= 8, `${id} meets the Depth Standard (8+ chapters), has ${c.chapters.length}`);
  }
});

test("3-to-90: every sage chapter has a render for age 3, a source with an evidence class, and well-formed viewpoints", () => {
  const CLS = ["recorded", "tradition", "legend"];
  for (const id of window.SAGES) {
    byId(id).chapters.forEach((ch, i) => {
      const at = `${id} ch${i + 1}`;
      assert.ok(ch.young && ch.young.en && ch.young.zh, `${at}: young render (en+zh)`);
      assert.ok(ch.young.en.length < 260 && ch.young.zh.length < 160, `${at}: young render stays short enough for a 3-year-old`);
      assert.ok(ch.src && CLS.includes(ch.src.cls) && ch.src.en && ch.src.zh, `${at}: src with evidence class`);
      if (ch.view) assert.ok(ch.view.en && ch.view.zh, `${at}: view is bilingual`);
    });
  }
});

test("first-slice teachings are present (Hector's order 2026-11-21)", () => {
  const cf = allText(byId("confucius"));
  for (const s of ["學而時習之", "有教無類", "己所不欲，勿施於人", "如是我聞", "Analects", "禮記"]) assert.ok(cf.includes(s), `Confucius carries ${s}`);
  const js = allText(byId("jesus"));
  for (const s of ["Good Samaritan", "Luke 10:25–37", "love your neighbour", "Matthew 5–7"]) assert.ok(js.includes(s), `Jesus carries ${s}`);
  assert.ok(/lost son|son demands his inheritance/.test(js), "Jesus carries the Prodigal Son");
  const titles = byId("jesus").chapters.map(c => c.enT);
  const sam = titles.findIndex(t => /Good Samaritan/.test(t));
  const lost = titles.findIndex(t => /the Lost and the Found/.test(t));
  assert.equal(sam, lost + 1, "Good Samaritan sits right after the parables of the lost");
});

test("fidelity rails: legends are labelled, nothing claims a sage wrote what students recorded", () => {
  for (const id of window.SAGES) for (const ch of byId(id).chapters) {
    if (ch.src.cls === "legend") assert.ok(/Legend|legend/.test(ch.en) && /傳說/.test(ch.zh), `${id}: legend labelled in scene`);
  }
  const last = byId("confucius").chapters.at(-1);
  assert.match(last.en, /never wrote a book/);
  assert.match(last.src.en, /Hanshu/);
});

test("page seam: index.html renders the 3-to-90 layer and the series brand", () => {
  assert.match(html, /id="jYoung"/, "young slot in markup");
  assert.match(html, /ch\.young/, "renderer reads ch.young");
  assert.match(html, /ch\.src/, "renderer reads ch.src");
  assert.match(html, /ch\.view/, "renderer reads ch.view");
  assert.match(html, /c\.brandEn/, "life cards show the series brand");
  for (const k of ["youngLabel", "srcLabel", "viewLabel", "sagesTag", "evClass"]) assert.equal((html.match(new RegExp(k + ":", "g")) || []).length, 2, `${k} in both en and zh`);
  assert.match(html, /get\("life"\)/, "?life= deep link still parsed");
  assert.match(html, /<script src="\/courses\.js"><\/script>/, "courses.js still loaded");
});
