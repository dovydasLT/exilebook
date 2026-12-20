import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { EN } from '../src/core/en.mjs';
import { localise, setLang, t } from '../src/core/i18n.mjs';

const root = new URL('../src/', import.meta.url);
const files = ['core', 'main', 'ui', 'ui/views'].flatMap((d) => readdirSync(new URL(`${d}/`, root)).filter((f) => f.endsWith('.mjs') && f !== 'en.mjs').map((f) => `${d}/${f}`));
const sources = files.map((f) => [f, readFileSync(new URL(f, root), 'utf8').replace(/^\s*(\/\/|\*|\/\*).*$/gm, '')]);
const CALL = /\bt{1,2}\('((?:[^'\\]|\\.)*)'/g; // t() for the screen, tt() for text saved in both languages
const unescape = (s) => s.replace(/\\(.)/g, '$1');
const used = new Map();
for (const [f, src] of sources) for (const m of src.matchAll(CALL)) used.set(unescape(m[1]), f);

test('every sentence shown has an English version with the same blanks', () => {
  const missing = [...used].filter(([k]) => !EN[k]).map(([k, f]) => `${f}: ${k}`);
  assert.deepEqual(missing, []);
  const blanks = (s) => [...new Set(s.match(/\{\d\}/g) ?? [])].sort().join();
  for (const k of used.keys()) assert.equal(blanks(EN[k]), blanks(k), k);
});

test('the dictionary holds nothing that is no longer used', () => {
  assert.deepEqual(Object.keys(EN).filter((k) => !used.has(k)), []);
});

test('no Lithuanian text in the windows bypasses translation', () => {
  const left = [];
  for (const [f, src] of sources) {
    if (f === 'core/gear.mjs') continue; // slot words it recognises, never shown
    src.replace(CALL, 't(').split('\n').forEach((line, i) => { if (/[ąčęėįšųūžĄČĘĖĮŠŲŪŽ]/.test(line.replace('Lietuvių', '').replace(/\/\/.*$/, ''))) left.push(`${f}:${i + 1} ${line.trim().slice(0, 120)}`); });
  }
  assert.deepEqual(left, []);
});

test('texts switch language and data is localised', () => {
  setLang('en');
  assert.equal(t('nuo {0} lygio', 14), 'from level 14');
  assert.deepEqual(localise({ a: [{ lt: 'Kardas', en: 'Sword' }], b: 1, c: { lt: 'x', en: 'y', z: 1 } }), { a: ['Sword'], b: 1, c: { lt: 'x', en: 'y', z: 1 } });
  setLang('lt');
  assert.equal(t('nuo {0} lygio', 14), 'nuo 14 lygio');
});

test('campaign texts exist in both languages', () => {
  const c = JSON.parse(readFileSync(new URL('../data/campaign.json', import.meta.url), 'utf8'));
  for (const r of c.rewards) assert.ok(r.what.lt && r.what.en, r.id);
  for (const s of c.steps) assert.ok(s.text.lt && s.text.en);
});
