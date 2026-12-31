// Both themes (T43, Dawn-Design §5): dark first, a light value beside every colour token, a saved choice wins.
// Contrast and the 320px view are measured on the rendered page by agent-board tools/design-lint/theme-live.js.
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const block = (re) => Object.fromEntries((html.match(re) || assert.fail(`no ${re}`))[1].split(";").map((d) => d.split(/:(.*)/s).slice(0, 2)));
const dark = block(/:root\{([^}]*)\}/), light = block(/\[data-theme="light"\]\{([^}]*)\}/);
const script = html.match(/<script data-dawn-theme[^>]*>([\s\S]*?)<\/script>/)[1];

/** Runs the head script against one <html>; returns it with a way to press the theme button. */
function load(saved) {
  const data = saved === undefined ? {} : { "dawn-theme": saved }, attrs = {}, clicks = [];
  const root = { style: {}, setAttribute: (k, v) => { attrs[k] = v; }, getAttribute: (k) => attrs[k] ?? null };
  const document = { documentElement: root, querySelector: () => null, addEventListener: (type, fn) => clicks.push(fn) };
  const localStorage = { getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } };
  vm.runInNewContext(script, { document, localStorage, window: { localStorage } });
  return { data, theme: () => attrs["data-theme"], press: () => clicks.forEach((f) => f({ target: { closest: (s) => s === "[data-theme-toggle]" } })) };
}

test("every colour token has a light value, and the light page is not pure white", () => {
  assert.deepStrictEqual(Object.keys(light).sort(), Object.keys(dark).sort());
  assert.notStrictEqual(light["--bg"].toLowerCase(), "#ffffff");
});

test("the page rules paint with tokens only: a literal colour would stay dark in the light theme", () => {
  const css = html.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/:root\{[^}]*\}|\[data-theme="light"\]\{[^}]*\}/g, "");
  const literal = [...css.matchAll(/([^{}]+)\{([^{}]*#[0-9a-f]{3,8}[^{}]*)\}/gi)].map((m) => m[1].trim());
  // ink on, or the fill of, a gold / green shape that is the same in both themes
  assert.deepStrictEqual(literal.filter((s) => !/^(\.move \.dot|\.plot \.bar i|\.btn\.primary|\.journey \.who|\.jdot\.done|\.jnext)$/.test(s)), []);
});

test("first open is dark, the button switches and saves, the saved choice wins on the next open", () => {
  const first = load();
  assert.strictEqual(first.theme(), "dark");
  first.press();
  assert.strictEqual(first.theme(), "light");
  assert.strictEqual(load(first.data["dawn-theme"]).theme(), "light");
  assert.strictEqual(load("nonsense").theme(), "dark");
});

test("the shared header carries one named theme button", () => {
  const tags = html.match(/<button[^>]*data-theme-toggle[^>]*>/g);
  assert.strictEqual(tags.length, 1);
  assert.match(tags[0], /aria-label="[^"]+"/);
});
