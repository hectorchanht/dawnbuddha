// Dawn Buddha — every life, the Buddha included (his chapters are inline in index.html, so
// sages.test.js does not see them): format, the Depth Standard, and the counts both READMEs state.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { open, root } = require("./helpers/page.js");

const { w } = open();
const LIVES = w.COURSES;

test("the Buddha's chapters keep the chapter format", () => {
  LIVES[0].chapters.forEach((ch, i) => {
    const at = `buddha ch${i + 1}`;
    for (const k of ["enT", "zhT", "en", "zh", "enP", "zhP", "enTeach", "zhTeach"]) assert.ok(typeof ch[k] === "string" && ch[k].trim(), `${at}: ${k}`);
    for (const k of ["enO", "zhO", "enR", "zhR"]) assert.equal((ch[k] || []).filter((s) => s && s.trim()).length, 3, `${at}: ${k} has 3`);
    for (const k of ["id", "icon", "en", "zh", "lessonEn", "lessonZh"]) assert.ok(ch.seed && ch.seed[k], `${at}: seed.${k}`);
    assert.ok(ch.enT.startsWith(`Chapter ${i + 1} · `), `${at}: numbered title (${ch.enT})`);
  });
});

test("Depth Standard: every playable life has 8 chapters or more", () => {
  for (const c of LIVES) assert.ok(c.chapters.length >= 8, `${c.id} is a stub: ${c.chapters.length} chapters`);
});

test("life ids and seed ids are unique across the whole page", () => {
  const dup = (a) => a.filter((x, i) => a.indexOf(x) !== i).join();
  assert.equal(dup(LIVES.map((c) => c.id)), "");
  assert.equal(dup([...w.SEEDS, ...LIVES.flatMap((c) => c.chapters.map((ch) => ch.seed))].map((s) => s.id)), "");
});

test("a seed id that has shipped is never removed or renamed: saved gardens refer to it", () => {
  const upTo = { ls: 12, nj: 9, dm: 8, hn: 9, xz: 10, js: 10, lz: 8, pa: 10, sh: 10, cf: 10 };
  const shipped = ["kind", "patience", "giving", "gratitude", "calm", "honesty",
    ...Object.entries(upTo).flatMap(([k, n]) => Array.from({ length: n }, (_, i) => k + (i + 1))),
    ...[1, 2, 3, 4, 6, 7, 8, 9, 11].map((n) => `ms${n}`)]; // ms5 and ms10 never reached a player
  for (const id of shipped) assert.ok(w.seedById(id), `seed ${id} is gone: a garden that holds it stops rendering`);
});

test("both READMEs state the real number of lives and chapters", () => {
  const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
  const zhName = { buddha: "佛陀", nagarjuna: "龍樹", bodhidharma: "菩提達摩", huineng: "惠能", xuanzang: "玄奘", jesus: "耶穌", moses: "摩西", laozi: "老子", paul: "保羅", shiva: "濕婆", confucius: "孔子" };
  const check = (file, total, end, soon, item) => {
    const s = read(file);
    const head = s.match(total);
    assert.equal(Number(head && head[1]), LIVES.length, `${file}: number of lives`);
    const list = s.slice(head.index, s.search(end));
    for (const c of LIVES) {
      const m = list.match(item(c.id));
      assert.equal(Number(m && m[1]), c.chapters.length, `${file}: chapters of ${c.id}`);
    }
    assert.equal(Number(s.match(soon)[1]), w.COMING_LIVES.length, `${file}: lives in preparation`);
  };
  check("README.en.md", /(\d+) playable first-person courses/, /lives in preparation/, /plus (\d+) lives in preparation/, (id) => new RegExp(`\\b${id} in (\\d+)`, "i"));
  check("README.md", /(\d+) 個可遊玩的第一人稱課程/, /個人生籌備中/, /另有 (\d+) 個人生籌備中/, (id) => {
    assert.ok(zhName[id], `add the Chinese name of ${id} here`);
    return new RegExp(`${zhName[id]} (\\d+) 章`);
  });
});
