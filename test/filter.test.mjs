import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { GEAR_CLASSES, makeFilter, wantsOf } from '../src/core/filter.mjs';
import { localise } from '../src/core/i18n.mjs';

const json = (f) => JSON.parse(readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'));
const art = json('data/art.json');
const builds = readdirSync(new URL('../builds/', import.meta.url)).filter((f) => f.endsWith('.json')).map((f) => localise(json(`builds/${f}`), 'en'));
const duelist = builds.find((b) => b.id === 'duelist-perforate-bleed');

const KEYWORDS = ['Class', 'BaseType', 'Rarity', 'AreaLevel', 'Sockets', 'Quality', 'BaseArmour', 'BaseEvasion', 'BaseEnergyShield', 'SetFontSize', 'SetTextColor', 'SetBorderColor', 'SetBackgroundColor', 'PlayAlertSound', 'PlayEffect', 'MinimapIcon'];
// Other classes the 1.0 format accepts, as used by community filters.
const OTHER_CLASSES = ['Instance Local Items', 'Quest Items', 'Augment', 'Stackable Currency', 'Jewels', 'Charms', 'Vault Keys', 'Pinnacle Keys', 'Waystones', 'Tablet', 'Omen', 'Expedition Logbook', 'Map Fragments', 'Life Flasks', 'Mana Flasks'];

test('every build gets a filter made only of known keywords, classes and real base names', () => {
  const bases = new Set(Object.values(art.items).flat().map((b) => b.name));
  for (const build of builds) {
    const text = makeFilter({ build, art });
    const blocks = text.trimEnd().split('\n\n').filter((b) => /^(Show|Hide)/.test(b));
    assert.ok(blocks.length >= 15, build.id);
    for (const b of blocks) {
      for (const line of b.split('\n').slice(1)) {
        assert.match(line, /^\t\S/, `${build.id}: ${line}`);
        assert.ok(KEYWORDS.includes(line.trim().split(' ')[0]), `${build.id}: ${line}`);
      }
      for (const m of b.matchAll(/Class == (.*)/g)) for (const c of m[1].matchAll(/"([^"]+)"/g)) assert.ok([...GEAR_CLASSES, ...OTHER_CLASSES].includes(c[1]), `${build.id}: class ${c[1]}`);
      for (const m of b.matchAll(/BaseType == "([^"]+)"/g)) assert.ok(m[1] === 'Gold' || bases.has(m[1]), `${build.id}: base ${m[1]}`);
    }
    assert.doesNotMatch(text, /[^\x00-\x7F]/, `${build.id}: plain ASCII only`);
  }
});

test('the build\'s own weapon bases are shown while they are the best, and the clutter is hidden last', () => {
  const text = makeFilter({ build: duelist, art });
  assert.ok(wantsOf(duelist).weapons.includes('Two Hand Sword'));
  assert.equal(wantsOf(duelist).defence, 'str');
  const at = (s) => text.indexOf(s);
  assert.match(text, /BaseType == "Rippled Longsword"\n\tRarity Normal Magic\n\tAreaLevel <= 26/); // Ritual Sword starts at 23
  assert.ok(at('Class == "Stackable Currency"') < at('Hide #') && at('Rarity Unique') < at('Hide #') && at('BaseType == "Rippled Longsword"') < at('Hide #'));
  assert.equal(text.match(/^Hide/gm).length, 1);
  assert.ok(text.trimEnd().split('\n\n').at(-1).startsWith('Hide'));
  assert.match(text, /BaseArmour > 0\n\tBaseEvasion 0\n\tBaseEnergyShield 0/);
});
