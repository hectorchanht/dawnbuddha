// Dawn Buddha — publish seam: functions/_middleware.js with the real allowlist. Offline half of
// dawn-publish.yml (that job also checks the live site). Fails if a repo-only file would be served,
// or a file the page needs would answer 404.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { html, root } = require("./helpers/page.js");

const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const allow = JSON.parse(read("_routes.json")).exclude;
// Cloudflare's bundler imports JSON without an import attribute; Node does not, so inline the two files.
const source = read("functions/_middleware.js").replace(/^import (\w+) from '\.\.\/([\w.-]+\.json)';$/gm, (_, name, file) => `const ${name} = ${read(file)};`);
const load = import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);

const ask = async (p, method = "GET") => {
  const { onRequest } = await load;
  return onRequest({
    request: new Request(`https://dawnbuddha.dawnstudio.app${p}`, { method }),
    env: { ASSETS: { fetch: async (u) => new Response(`asset ${new URL(u).pathname}`) } },
    next: async () => new Response("served"),
  });
};
const files = (dir = "") => fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((d) => {
  const f = path.posix.join(dir, d.name);
  if ([".git", ".claude", ".codegraph", "node_modules", ".DS_Store"].includes(d.name)) return [];
  return d.isDirectory() ? files(f) : [f];
});

test("every repo file off the allowlist answers 404", async () => {
  const hidden = files().filter((f) => !["index.html", "404.html"].includes(f) && !allow.includes(`/${f}`));
  for (const must of ["README.md", "EXPANSION-QUEUE.md", "_routes.json", "test/publish.test.js", ".github/workflows/test.yml"]) assert.ok(hidden.includes(must), `${must} is on the allowlist`);
  for (const f of hidden) assert.equal((await ask(`/${f}`)).status, 404, f);
});

test("the page, its spellings and every file it loads are served", async () => {
  const local = [...html.matchAll(/(?:src|href|content)="(?:https:\/\/dawnbuddha\.dawnstudio\.app)?(\/[^"/?#][^"?#]*)"/g)].map((m) => m[1]);
  for (const f of ["/courses.js", "/favicon.svg", "/og.png"]) assert.ok(local.includes(f), `the page no longer uses ${f}`);
  for (const p of ["/", "/index.html", "/404", ...local]) assert.equal(await (await ask(p)).text(), "served", p);
  for (const p of local) assert.ok(fs.existsSync(path.join(root, p)), `${p} does not exist`);
});

test("a hidden path gets the site's own 404 page, uncached; HEAD has no body", async () => {
  const r = await ask("/README.md");
  assert.equal(r.status, 404);
  assert.equal(await r.text(), "asset /404");
  assert.equal(r.headers.get("cache-control"), "no-store");
  assert.equal(r.headers.get("x-content-type-options"), "nosniff");
  const head = await ask("/README.md", "HEAD");
  assert.equal(head.status, 404);
  assert.equal(await head.text(), "");
});

test("the 404 page is not indexed and leads home", () => {
  const page = read("404.html");
  assert.match(page, /<meta name="robots" content="noindex">/);
  assert.match(page, /<a href="\/">/);
});
