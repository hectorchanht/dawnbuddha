// Dawn Buddha — the gate script scripts/dawn-chrome.mjs, run for real with a fake download.
// CI trusts its exit code, so it must be red whenever the shared component did not run and say OK.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.join(__dirname, "..");
/** Run the gate with `component` served as the shared file (no network). */
const gate = (component, { status = 200, cmd = ["check"] } = {}) => {
  const fake = `globalThis.fetch = async () => new Response(${JSON.stringify(component)}, { status: ${status} });`;
  const r = spawnSync(process.execPath, ["--import", `data:text/javascript,${encodeURIComponent(fake)}`, "scripts/dawn-chrome.mjs", ...cmd], { cwd: root, encoding: "utf8" });
  return { code: r.status, out: r.stdout + r.stderr };
};
const OK = 'console.log("dawn-chrome: OK");';

test("green only when the component ran and said OK; `check` is the default and it gets this repo", () => {
  assert.equal(gate(OK).code, 0);
  const r = gate(`console.log("dawn-chrome: OK", JSON.stringify(process.argv.slice(2)));`, { cmd: [] });
  assert.equal(r.code, 0);
  assert.ok(r.out.includes(JSON.stringify(["check", root])), r.out);
});

test("red when the component reports drift, crashes, is empty, or cannot be downloaded", () => {
  const drift = gate('console.error("header drifted"); process.exit(3);');
  assert.equal(drift.code, 3);
  assert.match(drift.out, /header drifted/, "the reason reaches the CI log");
  assert.notEqual(gate('throw new Error("boom");').code, 0);
  assert.notEqual(gate("").code, 0, "an empty component must not pass silently");
  assert.notEqual(gate("process.kill(process.pid, 'SIGKILL');").code, 0, "killed by a signal");
  assert.notEqual(gate(OK, { status: 503 }).code, 0);
});
