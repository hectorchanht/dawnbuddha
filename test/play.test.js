// Dawn Buddha — play seam: the real page script, played through the DOM stub in helpers/page.js.
// Fails if a life cannot be walked to its end, progress is lost, or the garden loop breaks.
// `todo` tests state the right behaviour for a bug that is reported but not fixed yet; they do not
// fail the suite. When the bug is fixed, delete the `todo` option so the test starts to guard it.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { open, html, ids } = require("./helpers/page.js");

const answer = (p, i = 0) => p.$("jChoices").children[i].click();
const next = (p) => p.$("jAfter").children.at(-1).click();
const walk = (p, id) => {
  p.w.S.cur = id; p.w.render();
  const life = p.w.curCourse();
  for (let i = 0; i < life.chapters.length; i++) { answer(p, i % 3); next(p); }
  return life;
};
const plot = (p, i) => p.$("garden").children[i];
const seed = (p, i = 0) => p.$("palette").children[i].click();
const LIVES = open().w.COURSES.map((c) => c.id);

test("a first visit opens the Buddha at chapter 1 with every life on the shelf", () => {
  const p = open();
  assert.equal(LIVES[0], "buddha");
  assert.equal(p.$("lives").children.length, LIVES.length + p.w.COMING_LIVES.length);
  assert.match(p.text("jTitle"), /^Chapter 1 /);
  assert.equal(p.$("jChoices").children.length, 3);
  assert.equal(p.$("garden").children.length, 9);
});

test("a life in preparation is locked and is not also a playable life", () => {
  const p = open();
  const cards = p.$("lives").children.slice(LIVES.length);
  for (const c of cards) { assert.ok(c.classList.contains("locked")); assert.equal(c.onclick, undefined); }
  for (const c of p.w.COMING_LIVES) assert.ok(!LIVES.includes(c.id), `${c.id} is both playable and coming`);
});

for (const lang of ["en", "zh"]) test(`every life walks from first to last chapter and can be replayed (${lang})`, () => {
  for (const id of LIVES) {
    const p = open({ search: `?lang=${lang}` });
    p.w.S.cur = id; p.w.render();
    const life = p.w.curCourse();
    assert.equal(life.id, id);
    life.chapters.forEach((ch, i) => {
      const at = `${id} ch${i + 1}`;
      assert.equal(p.text("jTitle"), ch[`${lang}T`], at);
      assert.equal(p.text("jScene"), ch[lang], at);
      answer(p, i % 3);
      const after = p.text("jAfter");
      assert.ok(after.includes(ch[`${lang}R`][i % 3]), `${at}: the reflection matches the answer`);
      assert.ok(after.includes(ch[`${lang}Teach`]), `${at}: teaching shown`);
      assert.equal(p.$("jChoices").children.length, 0, `${at}: cannot answer twice`);
      next(p);
      assert.equal(p.w.S.inv[ch.seed.id], 1, `${at}: seed granted`);
    });
    assert.equal(p.text("jTitle"), "☸", `${id}: completion screen`);
    assert.equal(p.w.S.bank, life.chapters.length, `${id}: one nourishment per answer`);
    next(p);
    assert.equal(p.text("jTitle"), life.chapters[0][`${lang}T`], `${id}: replay starts over`);
  }
});

test("a reload keeps each life's own progress, mid-chapter answer included", () => {
  const p = open();
  walk(p, "jesus");
  p.w.S.cur = "laozi"; p.w.render();
  answer(p); next(p); answer(p, 2);
  const again = open({ data: p.data });
  assert.equal(again.w.S.cur, "laozi");
  assert.ok(again.text("jAfter").includes(again.w.curCourse().chapters[1].enR[2]), "the open reflection is back");
  assert.equal(again.saved().prog.jesus.ch, again.w.COURSES.find((c) => c.id === "jesus").chapters.length);
});

test("a save from before the Lives (jch/jpicked, no prog) keeps its Buddha chapter", () => {
  const p = open({ data: { "dawnbuddha-v1": JSON.stringify({ day: 4, water: 1, joy: 45, blooms: 1, unlocked: 1, sel: null, plots: Array(9).fill(null), breathed: false, jch: 3, jpicked: 1 }) } });
  assert.match(p.text("jTitle"), /^Chapter 4 /);
  assert.ok(p.text("jAfter").includes(p.w.CHAPTERS[3].enR[1]));
  assert.equal(p.text("stDay"), "4");
});

test("a corrupt save starts a fresh garden, and blocked storage still plays", () => {
  for (const bad of ["{not json", "null", "[]", '{"plots":[]}']) {
    const p = open({ data: { "dawnbuddha-v1": bad } });
    assert.match(p.text("jTitle"), /^Chapter 1 /, bad);
  }
  const p = open({ storageBroken: true });
  walk(p, "buddha");
  assert.equal(p.text("jTitle"), "☸");
});

test("garden: plant, water three times, gather a bloom, unlock one story", () => {
  const p = open();
  plot(p, 0).click();
  assert.equal(p.w.S.plots[0], null, "no seed chosen, nothing planted");
  seed(p);
  plot(p, 0).click();
  for (let g = 1; g <= 3; g++) { plot(p, 0).click(); assert.equal(p.w.S.plots[0].growth, g); }
  assert.equal(p.w.S.water, 0);
  assert.ok(p.$("stories").children[0].classList.contains("locked"));
  plot(p, 0).click();
  assert.equal(p.w.S.plots[0], null);
  assert.deepEqual([p.text("stBloom"), p.text("stJoy")], ["1", "10"]);
  assert.ok(p.text("log").includes(p.w.SEEDS[0].lessonEn), "the lesson is told");
  assert.ok(!p.$("stories").children[0].classList.contains("locked"), "story 1 opens");
  assert.ok(p.$("stories").children[1].classList.contains("locked"), "story 2 stays locked");
});

test("garden: water runs out, then nourishment is used, then a new day refills", () => {
  const p = open();
  seed(p); plot(p, 0).click(); seed(p); plot(p, 1).click();
  for (let i = 0; i < 3; i++) plot(p, 0).click();
  plot(p, 1).click();
  assert.equal(p.w.S.plots[1].growth, 0, "no water, no growth");
  answer(p);
  plot(p, 1).click();
  assert.deepEqual([p.w.S.plots[1].growth, p.w.S.bank, p.w.S.water], [1, 0, 0], "nourishment waters it");
  p.$("btnDay").click();
  assert.deepEqual([p.text("stDay"), p.text("stWater")], ["2", "3"]);
});

test("garden: one breath a day; a tangle lands only on an empty plot and gives water back", () => {
  const p = open({ random: 0 });
  p.$("btnBreathe").click();
  assert.equal(p.w.S.water, 4);
  assert.equal(p.$("btnBreathe").disabled, true);
  p.$("btnBreathe").onclick();
  assert.equal(p.w.S.water, 4, "the second breath gives nothing");
  seed(p); plot(p, 0).click();
  p.$("btnDay").click();
  assert.equal(p.$("btnBreathe").disabled, false);
  assert.equal(p.w.S.plots[0].type, "plant", "the plant is untouched");
  assert.equal(p.w.S.plots[1].type, "tangle");
  plot(p, 1).click();
  assert.deepEqual([p.w.S.plots[1], p.w.S.water], [null, 4]);
});

test("garden: a chapter's seed is planted once, then gone from the palette, and blooms with its own lesson", () => {
  const p = open();
  const base = p.w.SEEDS.length;
  answer(p); next(p);
  assert.equal(p.$("palette").children.length, base + 1);
  seed(p, base); plot(p, 4).click();
  assert.equal(p.$("palette").children.length, base, "the only copy is used");
  plot(p, 5).click();
  assert.equal(p.w.S.plots[5], null, "a used-up seed cannot be planted again");
  const again = open({ data: p.data });
  for (let i = 0; i < 4; i++) plot(again, 4).click();
  assert.ok(again.text("log").includes(again.w.CHAPTERS[0].seed.lessonEn));
});

test("?life= opens that life and is remembered; an unknown life is ignored", () => {
  for (const id of LIVES) {
    const p = open({ search: `?life=${id}` });
    assert.equal(p.w.curCourse().id, id);
    assert.equal(p.saved().cur, id);
  }
  assert.equal(open({ search: "?life=nobody" }).w.curCourse().id, "buddha");
});

test("language: ?lang= and the toggle are remembered, set <html lang>, and follow the OpenClassics link", () => {
  const p = open({ search: "?lang=zh" });
  assert.equal(p.w.document.documentElement.lang, "zh-Hant");
  assert.match(p.$("ocLink").href, /\?lang=zh$/);
  assert.equal(open({ data: p.data }).w.L, "zh", "remembered on the next visit");
  p.$("langBtn").click();
  assert.equal(p.w.document.documentElement.lang, "en");
  assert.match(p.$("ocLink").href, /\?lang=en$/);
  assert.equal(p.data["dawn-lang"], "en");
  assert.equal(open({ search: "?lang=xx" }).w.L, "en", "an unknown language is ignored");
});

test("English and Chinese UI strings have the same keys, and every id the script asks for is in the markup", () => {
  const { T } = open().w;
  assert.equal(Object.keys(T.en).sort().join(), Object.keys(T.zh).sort().join());
  for (const [, id] of html.matchAll(/getElementById\("([^"]+)"\)/g)) assert.ok(ids.includes(id), `#${id} is missing from the markup`);
  assert.equal(new Set(ids).size, ids.length, "duplicate id in the markup");
});

// ---- Reported bugs, not fixed here ----

test("BUG D2: starting the garden over keeps the lives' progress", { todo: "drift-reset-erases-all-lives-2026-12-28.md" }, () => {
  const p = open();
  walk(p, "buddha");
  p.$("btnReset").click();
  assert.equal(p.saved().prog.buddha && p.saved().prog.buddha.ch, 12);
});

test("BUG D3: the age-3 text is gone once a sage life is finished", { todo: "drift-young-text-stays-after-finish-2026-12-28.md" }, () => {
  for (const id of ["confucius", "jesus"]) {
    const p = open();
    walk(p, id);
    assert.ok(p.$("jYoung").hidden || !p.text("jYoung"), `${id}: young text under the completion screen`);
  }
});

test("BUG D4: a finished flower shows the bloom hint", { todo: "drift-bloom-hint-never-shows-2026-12-28.md" }, () => {
  const p = open();
  seed(p);
  for (let i = 0; i < 4; i++) plot(p, 0).click();
  assert.equal(p.text("moveText"), p.w.T.en.bloomHint);
});

test("BUG C1: a saved plant whose seed no longer exists does not break the page", { todo: "coverage-unknown-seed-breaks-page-2026-12-29.md" }, () => {
  const plots = Array(9).fill(null);
  plots[0] = { type: "plant", seed: "gone", growth: 1 };
  const p = open({ data: { "dawnbuddha-v1": JSON.stringify({ day: 2, water: 3, joy: 0, blooms: 0, unlocked: 0, sel: null, plots }) } });
  assert.equal(p.$("garden").children.length, 9);
});
