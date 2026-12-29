// Dawn Buddha — analytics seam: what leaves the visitor's browser, and that opting out stops it.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { open, html } = require("./helpers/page.js");

const events = (p) => p.sent.flatMap((s) => s.body.batch);

test("a visit sends anonymous page events only", () => {
  const p = open();
  p.w.DA.flush();
  assert.deepEqual(events(p).map((e) => e.event), ["session_start", "pageview"]);
  const allowed = ["$lib", "$lib_version", "game", "game_version", "is_returning", "lang", "page", "platform", "product_type", "session_id"];
  for (const e of events(p)) {
    assert.equal(e.properties.game, "dawnbuddha");
    assert.equal(e.distinct_id, p.data["dawn-anon-id"]);
    for (const k of Object.keys(e.properties)) assert.ok(allowed.includes(k), `new property sent: ${k}`);
  }
});

test("a link to another site is counted by host only; a link within the site is not", () => {
  const p = open();
  p.fire("click", { target: p.link("https://openclassics.dawnstudio.app/?lang=en") });
  p.fire("click", { target: p.link("https://dawnbuddha.dawnstudio.app/?life=jesus") });
  p.w.DA.flush();
  const out = events(p).filter((e) => e.event === "outbound");
  assert.deepEqual(out.map((e) => e.properties.dest), ["openclassics.dawnstudio.app"]);
});

test("Do Not Track and a stored opt-out send nothing and store no id", () => {
  for (const opts of [{ doNotTrack: "1" }, { data: { "dawn-analytics-off": "1" } }]) {
    const p = open(opts);
    p.fire("click", { target: p.link("https://dawnstudio.app/") });
    p.fire("pagehide"); p.w.DA.flush();
    assert.equal(p.sent.length, 0);
    assert.equal(p.data["dawn-anon-id"], undefined);
  }
});

test("setOptOut(true) stops sending now and on the next visit, and forgets the id", () => {
  const p = open();
  p.w.DA.setOptOut(true);
  const n = p.sent.length;
  p.w.DA.track("pageview"); p.fire("pagehide");
  assert.equal(p.sent.length, n);
  assert.equal(p.data["dawn-anon-id"], undefined);
  const again = open({ data: p.data });
  again.w.DA.flush();
  assert.equal(again.sent.length, 0);
});

test("blocked analytics never breaks the page", () => {
  const p = open({ beacon: () => { throw new Error("blocked"); }, fetch: () => { throw new Error("blocked"); } });
  p.w.DA.flush(); p.fire("pagehide");
  p.$("jChoices").children[0].click();
  assert.equal(p.w.S.bank, 1);
});

test("BUG D1: the page offers the opt-out it promises", { todo: "drift-analytics-opt-out-missing-2026-12-28.md" }, () => {
  const calls = html.replace(/\/\*[\s\S]*?\*\//g, "").match(/DA\.setOptOut\(/g);
  assert.ok(calls, "nothing on the page calls DA.setOptOut");
});

test("BUG C2: leaving the page sends session_end and the events still queued", { todo: "coverage-session-end-never-sent-2026-12-29.md" }, () => {
  const p = open();
  p.fire("click", { target: p.link("https://openclassics.dawnstudio.app/") });
  p.fire("pagehide");
  const names = events(p).map((e) => e.event);
  assert.ok(names.includes("outbound") && names.includes("session_end"), `sent on pagehide: ${names.join() || "nothing"}`);
});
