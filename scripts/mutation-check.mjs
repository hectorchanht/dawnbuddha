#!/usr/bin/env node
// Do the tests really fail when a feature breaks? Breaks one line at a time, runs the suite, restores the file.
//   node scripts/mutation-check.mjs     exit 0 = every break was caught
// Run it after adding tests or changing index.html. New seam covered: add its break to BREAKS.
// It edits files in place, so it refuses to start while one of them has uncommitted changes.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const page = 'index.html';
const BREAKS = [ // [file, text, replacement]
  [page, 'S.bank+=1;save();render();log', 'save();render();log'],
  [page, 'P.ch+=1;P.picked=null;S.joy', 'P.ch+=1;S.joy'],
  [page, 'S.inv[S.sel]-=1;', ''],
  [page, 'S.day+=1;S.water=3;', 'S.day+=1;'],
  [page, 'if(S.unlocked<STORIES.length)S.unlocked+=1;', ''],
  [page, 'if(S.breathed)return;', ''],
  [page, 'if(typeof r.bank!=="number")r.bank=0;if(!r.inv)r.inv={};', ''],
  [page, '{S.cur=_q;save()}', '{}'],
  [page, 'L=_lg;', ''],
  [page, 'try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}', 'localStorage.setItem(KEY,JSON.stringify(S))'],
  [page, "if (lsGet(LS_OFF) === '1') return true;", ''],
  [page, "navigator.doNotTrack === '1' || ", ''],
  [page, 'lsDel(LS_ANON);', ''],
  [page, 'lang: (document', 'url: location.href, lang: (document'],
  [page, '{id:"ls9"', '{id:"lsX"'],
  ['courses.js', '"id": "pa3"', '"id": "paX"'],
  ['_routes.json', '"/courses.js",', ''],
  ['_routes.json', '"/courses.js",', '"/courses.js","/README.md",'],
  ['functions/_middleware.js', 'status: 404', 'status: 200'],
  ['README.md', '玄奘 10 章', '玄奘 9 章'],
  ['README.en.md', 'Laozi in 8', 'Laozi in 7'],
];
const tests = fs.readdirSync('test').filter((f) => f.endsWith('.test.js')).map((f) => `test/${f}`);
const suite = () => spawnSync(process.execPath, ['--test', ...tests], { encoding: 'utf8' }).status;

const files = [...new Set(BREAKS.map(([f]) => f))];
if (execFileSync('git', ['status', '--porcelain', '--', ...files], { encoding: 'utf8' })) { console.error('Commit your changes first: this check edits those files in place.'); process.exit(2); }
if (suite() !== 0) { console.error('The suite is red before any break; fix that first.'); process.exit(2); }

let bad = 0;
for (const [file, from, to] of BREAKS) {
  const original = fs.readFileSync(file, 'utf8');
  let result = 'STALE '; // the text is gone from the file: update this entry
  if (original.includes(from)) {
    try { fs.writeFileSync(file, original.replace(from, () => to)); result = suite() === 0 ? 'MISSED' : 'caught'; }
    finally { fs.writeFileSync(file, original); }
  }
  if (result !== 'caught') bad++;
  console.log(result, file, from.slice(0, 60));
}
console.log(`${BREAKS.length - bad} of ${BREAKS.length} caught`);
process.exit(bad ? 1 : 0);
