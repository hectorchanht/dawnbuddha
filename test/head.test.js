// Dawn Buddha — search and link preview seam: what a search result or a shared link shows.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { html, root } = require("./helpers/page.js");

const head = html.slice(0, html.indexOf("</head>"));
const HOME = "https://dawnbuddha.dawnstudio.app/";
/** Content of the one <meta> with this name/property; fails when it is missing or doubled. */
const meta = (key) => {
  const all = [...head.matchAll(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`, "g"))];
  assert.equal(all.length, 1, `${key}: expected once, found ${all.length}`);
  assert.ok(all[0][1].trim(), `${key} is empty`);
  return all[0][1];
};

test("title and description are present, once, and name the product", () => {
  const titles = [...head.matchAll(/<title>([^<]*)<\/title>/g)];
  assert.equal(titles.length, 1);
  assert.match(titles[0][1], /Dawn Buddha/);
  assert.ok(meta("description").length <= 160, "a search result cuts the description");
});

test("canonical and og:url are the home page, and nothing asks search engines to stay away", () => {
  assert.deepEqual([...head.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]), [HOME]);
  assert.equal(meta("og:url"), HOME);
  assert.doesNotMatch(head, /noindex/i);
});

test("a shared link has a title, text and image, and the image has the size the tags state", () => {
  for (const k of ["title", "description", "image"]) assert.equal(meta(`twitter:${k}`), meta(`og:${k}`), k);
  assert.equal(meta("twitter:card"), "summary_large_image");
  assert.ok(meta("og:image").startsWith(HOME), "crawlers need an absolute URL");
  const png = fs.readFileSync(path.join(root, new URL(meta("og:image")).pathname));
  assert.equal(png.toString("latin1", 1, 4), "PNG");
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [Number(meta("og:image:width")), Number(meta("og:image:height"))]);
});

test("the page fits a phone: device-width viewport, zoom not blocked", () => {
  assert.match(meta("viewport"), /width=device-width/);
  assert.doesNotMatch(meta("viewport"), /user-scalable=no|maximum-scale/);
});

// ---- Reported gaps, not fixed here (see the note on `todo` in play.test.js) ----

test("GAP D11: the page carries valid JSON-LD and the site has a sitemap", { todo: "drift-seo-sitemap-structured-data-2026-12-28.md" }, () => {
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ld, "no JSON-LD");
  assert.ok(JSON.parse(ld[1])["@type"]);
  assert.ok(fs.existsSync(path.join(root, "sitemap.xml")), "no sitemap.xml");
});

test("BUG D12: the page respects the reduced-motion setting", { todo: "drift-reduced-motion-2026-12-28.md" }, () => {
  assert.match(html, /@media[^{]*prefers-reduced-motion/, "the pulse never stops");
  assert.match(html, /matchMedia\([^)]*prefers-reduced-motion/, "scrolling is always smooth");
});
