// Runs the real page scripts (courses.js + every inline script of index.html) against a small DOM stub.
// No browser, no dependency: enough DOM for what the page uses, and getElementById answers null for an
// id the markup does not have, as a browser does. It does NOT check layout, CSS or real browser events.
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..", "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const courses = fs.readFileSync(path.join(root, "courses.js"), "utf8");
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const markup = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "");
const ids = [...markup.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);

class El {
  constructor(tag) { this.tag = tag; this.children = []; this.attrs = {}; this.style = {}; this.className = ""; this.hidden = false; this.disabled = false; this.own = ""; this.parentNode = null; }
  get textContent() { return this.own + this.children.map((c) => c.textContent).join(""); }
  set textContent(v) { this.children = []; this.own = String(v); }
  get innerHTML() { return this.textContent; }
  set innerHTML(v) { if (v !== "") throw new Error("stub: innerHTML only supports clearing"); this.textContent = ""; }
  get classList() { return { add: (c) => { this.className += ` ${c}`; }, contains: (c) => this.className.split(/\s+/).includes(c) }; }
  appendChild(c) { c.parentNode = this; this.children.push(c); return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  closest() { return this.href ? this : null; }
  scrollIntoView() {}
  click() { if (this.disabled) return; if (!this.onclick) throw new Error(`nothing to click on <${this.tag}> ${this.textContent}`); this.onclick(); }
}

/** A Storage over a plain object; pass the same object twice to model a page reload. */
function storage(data, broken) {
  const guard = () => { if (broken) throw new Error("storage blocked"); };
  return {
    getItem: (k) => { guard(); return k in data ? data[k] : null; },
    setItem: (k, v) => { guard(); data[k] = String(v); },
    removeItem: (k) => { guard(); delete data[k]; },
  };
}

/** Open the page. opts: data (saved storage), search, random, storageBroken, doNotTrack, beacon, fetch. */
function open(opts = {}) {
  const data = opts.data || {};
  const els = Object.fromEntries(ids.map((id) => [id, new El("static")]));
  const listeners = {};
  const on = (type, fn) => (listeners[type] ||= []).push(fn);
  const sent = [];
  const math = Object.create(Math);
  math.random = () => (opts.random === undefined ? 0.99 : opts.random);
  const document = {
    getElementById: (id) => els[id] || null,
    createElement: (tag) => new El(tag),
    createTextNode: (t) => { const n = new El("#text"); n.textContent = t; return n; },
    documentElement: new El("html"),
    visibilityState: "visible",
    addEventListener: on,
  };
  const w = {
    document, Math: math, URL, URLSearchParams, console,
    location: { search: opts.search || "", pathname: "/", host: "dawnbuddha.dawnstudio.app", href: `https://dawnbuddha.dawnstudio.app/${opts.search || ""}` },
    localStorage: storage(data, opts.storageBroken),
    navigator: {
      doNotTrack: opts.doNotTrack || null,
      sendBeacon: opts.beacon || ((url, blob) => { sent.push({ url, body: JSON.parse(blob.text) }); return true; }),
    },
    Blob: class { constructor(parts) { this.text = parts.join(""); } },
    fetch: opts.fetch || (() => { throw new Error("unexpected fetch"); }),
    crypto: { randomUUID: () => `uuid-${Math.random().toString(16).slice(2)}` },
    setInterval: () => 1, clearInterval: () => {},
    addEventListener: on, innerWidth: 360,
  };
  w.window = w;
  vm.createContext(w);
  vm.runInContext(courses, w, { filename: "courses.js" });
  inline.forEach((s, i) => vm.runInContext(s, w, { filename: `index.html#script${i + 1}` }));
  return {
    w, data, sent,
    $: (id) => { if (!els[id]) throw new Error(`no #${id} in the markup`); return els[id]; },
    text: (id) => els[id].textContent,
    fire: (type, ev) => (listeners[type] || []).forEach((f) => f(ev || {})),
    link: (href) => { const a = new El("a"); a.href = href; return a; },
    saved: () => JSON.parse(data["dawnbuddha-v1"]),
  };
}

module.exports = { open, html, markup, ids, root };
