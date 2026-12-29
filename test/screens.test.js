// Dawn Buddha — screens seam: what the player reads on the shelf, the journey card and the garden,
// in both languages. play.test.js proves the state moves; this proves the screen tells it.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { open } = require("./helpers/page.js");

const answer = (p, i = 0) => p.$("jChoices").children[i].click();
const next = (p) => p.$("jAfter").children.at(-1).click();
const plot = (p, i) => p.$("garden").children[i];
const part = (el, cls) => el.children.find((c) => c.classList.contains(cls));
const LIVES = open().w.COURSES;
const at = (id) => LIVES.findIndex((c) => c.id === id);
const save = (over) => ({ "dawnbuddha-v1": JSON.stringify({ day: 2, water: 3, joy: 0, blooms: 0, unlocked: 0, sel: null, plots: Array(9).fill(null), ...over }) });

test("tapping a life on the shelf opens it, marks it, and leaves the other life's progress alone", () => {
  const p = open();
  answer(p); next(p);
  for (const c of LIVES.slice(1)) {
    p.$("lives").children[at(c.id)].click();
    assert.equal(p.text("jTitle"), c.chapters[0].enT);
    assert.equal(p.saved().cur, c.id, "remembered for the next visit");
    const now = p.$("lives").children.filter((d) => d.classList.contains("now"));
    assert.deepEqual(now, [p.$("lives").children[at(c.id)]], `${c.id}: the only card marked as current`);
  }
  p.$("lives").children[0].click();
  assert.equal(p.text("jTitle"), LIVES[0].chapters[1].enT, "the Buddha is still at chapter 2");
});

test("the shelf card and the dots follow the chapter, and a finished life says so", () => {
  const p = open({ search: "?life=laozi" });
  const total = p.w.curCourse().chapters.length;
  const progress = () => part(p.$("lives").children[at("laozi")], "lprog").textContent;
  for (let i = 0; i < total; i++) {
    assert.equal(progress(), `Chapter ${i + 1} of ${total}`);
    const dots = p.$("jDots").children;
    assert.equal(dots.length, total);
    assert.equal(dots.filter((d) => d.classList.contains("done")).length, i);
    assert.ok(dots[i].classList.contains("now"));
    answer(p); next(p);
  }
  assert.equal(progress(), p.w.T.en.lDone);
  assert.ok(p.$("jDots").children.every((d) => d.classList.contains("done")));
});

for (const lang of ["en", "zh"]) test(`3-to-90: a sage chapter shows its age-3 text at once, its source and viewpoints after the answer (${lang})`, () => {
  for (const id of open().w.SAGES) {
    const p = open({ search: `?life=${id}&lang=${lang}` });
    const t = p.w.T[lang];
    for (const ch of p.w.curCourse().chapters) {
      assert.equal(p.$("jYoung").hidden, false);
      assert.equal(p.text("jYoung"), t.youngLabel + ch.young[lang]);
      answer(p);
      const box = p.$("jAfter").children[0];
      assert.equal(part(box, "jsrc").textContent, `${t.srcLabel} · ${t.evClass[ch.src.cls]} — ${ch.src[lang]}`);
      assert.equal(part(box, "jview")?.textContent, ch.view ? `${t.viewLabel} — ${ch.view[lang]}` : undefined);
      next(p);
    }
  }
});

test("the age-3 text goes away when the player moves to a life that has none", () => {
  const p = open({ search: "?life=jesus" });
  p.$("lives").children[at("buddha")].click();
  assert.equal(p.$("jYoung").hidden, true);
  assert.equal(p.text("jYoung"), "");
});

test("switching language mid-chapter changes the words and keeps the answer and the garden", () => {
  const p = open();
  p.$("palette").children[0].click(); plot(p, 0).click(); plot(p, 0).click();
  answer(p, 1);
  const before = JSON.stringify(p.w.S);
  p.$("langBtn").click();
  const ch = p.w.CHAPTERS[0];
  const { zh } = p.w.T;
  assert.equal(JSON.stringify(p.w.S), before);
  assert.equal(p.text("jTitle"), ch.zhT);
  assert.ok(p.text("jAfter").includes(ch.zhR[1]) && p.text("jAfter").includes(ch.zhTeach));
  assert.equal(plot(p, 0).children[1].textContent, p.w.SEEDS[0].zh);
  assert.equal(plot(p, 1).getAttribute("aria-label"), zh.empty);
  for (const [id, key] of [["h1", "h1"], ["btnDay", "btnDay"], ["btnReset", "reset"], ["moveText", "waterHint"], ["storiesTitle", "stories"]]) assert.equal(p.text(id), zh[key], `#${id}`);
});

test("a plant looks different at every growth step and turns into its own flower", () => {
  const p = open();
  p.$("palette").children[2].click();
  plot(p, 0).click();
  const seen = [];
  for (let g = 0; g <= 3; g++) {
    const [face, , bar] = plot(p, 0).children;
    seen.push(face.textContent);
    assert.equal(Math.round(parseFloat(bar.children[0].style.width)), Math.round((g / 3) * 100), `bar at growth ${g}`);
    assert.equal(plot(p, 0).classList.contains("bloom"), g === 3);
    if (g < 3) plot(p, 0).click();
  }
  assert.equal(new Set(seen).size, 4);
  assert.equal(seen[3], p.w.SEEDS[2].icon);
});

test("blooms open the stories in order; the last one says all are open, and later blooms still count", () => {
  const p = open();
  const { STORIES } = p.w;
  for (let n = 1; n <= STORIES.length + 1; n++) {
    p.$("palette").children[0].click();
    plot(p, 0).click();
    for (let g = 0; g < 3; g++) plot(p, 0).click();
    plot(p, 0).click();
    p.$("stories").children.forEach((d, i) => {
      const open = i < n;
      assert.equal(d.classList.contains("locked"), !open, `story ${i + 1} after ${n} blooms`);
      assert.equal(d.textContent.includes(STORIES[i].en), open, `text of story ${i + 1} after ${n} blooms`);
    });
    assert.equal(p.text("log").includes(p.w.T.en.logAllStories), n >= STORIES.length);
    assert.equal(p.text("stBloom"), String(n));
    p.$("btnDay").click();
  }
  assert.equal(p.saved().unlocked, STORIES.length, "never counts past the last story");
});

test("a full garden gets no tangle: a new day never overwrites a plant", () => {
  const plots = Array.from({ length: 9 }, () => ({ type: "plant", seed: "kind", growth: 1 }));
  const p = open({ random: 0, data: save({ plots }) });
  p.$("btnDay").click();
  assert.deepEqual(p.saved().plots, plots);
});

test("a life id that has shipped is never removed or renamed: saves and OpenClassics links refer to it", () => {
  for (const id of ["buddha", "nagarjuna", "bodhidharma", "huineng", "xuanzang", "jesus", "moses", "laozi", "paul", "shiva", "confucius"]) assert.ok(at(id) >= 0, `life ${id} is gone`);
});

// ---- Reported bug, not fixed here (see the note on `todo` in play.test.js) ----

test("BUG C3: a save that points at a life that no longer exists shows the Buddha's real chapter", { todo: "coverage-unknown-life-hides-progress-2026-12-28.md" }, () => {
  const p = open({ data: save({ cur: "gone", prog: { buddha: { ch: 5, picked: null } } }) });
  assert.equal(p.text("jTitle"), LIVES[0].chapters[5].enT);
});
