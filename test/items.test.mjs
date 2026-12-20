import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { flaskFor, resistNow, resistPenalty, rewardRes, checkLoadout, compareItem, isItemText, parseItem, physDps, eleDps, profileFor, readLoadout, slotOf, wearItem } from '../src/core/items.mjs';

const json = (f) => JSON.parse(readFileSync(new URL(`../${f}.json`, import.meta.url), 'utf8'));
const data = { art: json('data/art'), skills: json('data/skills'), gems: json('data/gems') };
const build = json('builds/duelist-perforate-bleed');
const stages = JSON.parse(JSON.stringify(build), (k, v) => (v && typeof v === 'object' && typeof v.lt === 'string' && typeof v.en === 'string' ? v.lt : v));
const profile = profileFor(stages, 19, data);

// Texts exactly as the game copies them (shape taken from real 1.0 items).
const sword = (name, dmg, extra = '') => `Item Class: Two Hand Swords\r\nRarity: Rare\r\n${name}\r\nRippled Longsword\r\n--------\r\nPhysical Damage: ${dmg}\r\nCritical Hit Chance: 8.00%\r\nAttacks per Second: 1.25\r\n--------\r\nRequires: Level 16, 21 Str, 16 Dex\r\n--------\r\nSockets: S S\r\n--------\r\nItem Level: 18\r\n--------\r\nHits have 12% chance to refresh Bleeding Duration (implicit)\r\n--------\r\n${extra}`;
const MAUL = `Item Class: Two Hand Maces
Rarity: Magic
Crackling Temple Maul of the Brute
--------
Physical Damage: 35-72
Lightning Damage: 1-50 (lightning)
Critical Hit Chance: 5.00%
Attacks per Second: 1.20
--------
Requires: Level 28, 57 (augmented) Str
--------
Item Level: 32
--------
{ Prefix Modifier "Crackling" (Tier: 7) — Damage, Elemental, Lightning, Attack }
Adds 1(1-4) to 50(46-66) Lightning Damage
{ Suffix Modifier "of the Brute" (Tier: 8) — Attribute }
+8(5-8) to Strength
`;
const RING = `Item Class: Rings
Rarity: Rare
Rune Loop
Prismatic Ring
--------
Requires: Level 45
--------
Item Level: 79
--------
{ Implicit Modifier — Elemental, Fire, Cold, Lightning, Resistance }
+8(7-10)% to all Elemental Resistances
--------
+12(9-12) to Strength
+15(11-15)% to Cold Resistance
`;
const boots = (mods) => `Item Class: Boots\nRarity: Magic\nBronze Greaves of X\n--------\nArmour: 74\n--------\nRequires: Level 16, 30 Str\n--------\nItem Level: 20\n--------\n${mods}`;

test('reads a weapon: class, base, damage, speed, requirements, sockets', () => {
  const item = parseItem(sword('Dread Edge', '31-64 (augmented)', '25% increased Physical Damage\r\n+12% to Fire Resistance'), data.art.items);
  assert.deepEqual([item.cls, item.rarity, item.name, item.base, item.baseLevel], ['Two Hand Swords', 'Rare', 'Dread Edge', 'Rippled Longsword', 16]);
  assert.deepEqual([item.phys, item.aps, item.crit, item.sockets, item.ilvl], [[31, 64], 1.25, 8, 2, 18]);
  assert.deepEqual(item.req, { level: 16, str: 21, dex: 16, int: 0 });
  assert.equal(physDps(item), 59.375);
  assert.equal(item.stats.fire, 12);
  assert.equal(slotOf(item), 'weapon');
});

test('reads the detailed copy too: roll ranges and modifier headers are ignored', () => {
  const item = parseItem(MAUL, data.art.items);
  assert.deepEqual([item.base, item.baseLevel, item.req.str], ['Temple Maul', 28, 57]);
  assert.equal(Math.round(eleDps(item) * 10) / 10, 30.6);
  assert.equal(item.stats.str, 8);
  assert.deepEqual(item.mods, ['Adds 1 to 50 Lightning Damage', '+8 to Strength']);
});

test('"all Elemental Resistances" counts for each element', () => {
  const s = parseItem(RING).stats;
  assert.deepEqual([s.fire, s.cold, s.lightning, s.str], [8, 23, 8, 12]);
});

test('only item text is taken for an item', () => {
  assert.equal(isItemText('hello'), false);
  assert.equal(isItemText('Item Class: Rings\nRarity: Rare'), false);
  assert.equal(parseItem('my password'), null);
  assert.equal(parseItem('Item Class: Boots\nRarity: Rare\nDunerunner Sandals\n--------\nItem Level: 68\n--------\nUnidentified').unidentified, true);
});

test('the build decides what counts: an attack build wants its own weapon class', () => {
  assert.deepEqual([profile.kind, profile.physOnly, profile.skillKind], ['attack', false, 'Melee']);
  assert.ok(profile.weapons.includes('Two Hand Swords'));
  assert.equal(compareItem(parseItem(MAUL), {}, profile, 30).verdict, 'wrong');
});

test('a copied item is judged against what is worn', () => {
  const loadout = readLoadout({ weapon: sword('Old', '18-38') }, data.art.items);
  const better = compareItem(parseItem(sword('New', '31-64')), loadout, profile, 19);
  assert.deepEqual([better.verdict, better.slot, better.changes[0]], ['better', 'weapon', { key: 'pdps', from: 35, to: 59, diff: 24 }]);
  assert.equal(compareItem(parseItem(sword('Bad', '10-20')), loadout, profile, 19).verdict, 'worse');
  assert.equal(compareItem(parseItem(sword('Twin', '18-39')), loadout, profile, 19).verdict, 'same');
  assert.deepEqual([compareItem(parseItem(sword('New', '31-64')), loadout, profile, 12).verdict, compareItem(parseItem(sword('New', '31-64')), loadout, profile, 12).needsLevel], ['later', 16]);
  assert.equal(compareItem(parseItem(sword('First', '31-64')), {}, profile, 19).verdict, 'first');
});

test('a resistance you already have capped is worth little', () => {
  const fire = boots('+30% to Fire Resistance');
  const life = boots('+25 to maximum Life');
  const capped = readLoadout({ boots: life, helmet: boots('+40% to Fire Resistance').replace('Boots', 'Helmets'), body: boots('+40% to Fire Resistance').replace('Boots', 'Body Armours') }, data.art.items);
  assert.equal(compareItem(parseItem(fire), capped, profile, 19).verdict, 'worse');
  assert.equal(compareItem(parseItem(fire), readLoadout({ boots: life }), profile, 19).verdict, 'better');
});

test('a new ring competes with the weaker of the two worn', () => {
  const weak = RING.replace('+15(11-15)% to Cold Resistance', '+3% to Cold Resistance').replace('Rune Loop', 'Weak');
  const loadout = readLoadout({ ring1: RING, ring2: weak });
  assert.equal(compareItem(parseItem(RING.replace('Rune Loop', 'Other')), loadout, profile, 50).slot, 'ring2');
  assert.deepEqual(Object.keys(wearItem(wearItem({}, parseItem(RING)), parseItem(weak))), ['ring1', 'ring2']);
  assert.deepEqual(Object.keys(wearItem({}, parseItem(RING))), ['ring1']);
});

test('the loadout check names what costs the most first', () => {
  const ctx = { profile, level: 24, build: stages, data };
  assert.deepEqual(checkLoadout({}, ctx).map((i) => i.key), ['empty']);
  const loadout = readLoadout({ weapon: sword('Old', '18-38'), boots: boots('+10 to maximum Life') }, data.art.items);
  const issues = checkLoadout(loadout, ctx);
  assert.equal(issues[0].key, 'weakWeapon');
  assert.ok(issues.some((i) => i.key === 'slowBoots'));
  assert.ok(issues.some((i) => i.key === 'emptySockets' && i.slots.includes('weapon')));
  assert.ok(issues.some((i) => i.key === 'unscanned' && i.slots.includes('helmet')));
  const fine = readLoadout({ weapon: sword('Good', '60-110').replace('Rippled Longsword', 'Ritual Sword').replace('Sockets: S S\r\n--------\r\n', '') + 'x', boots: boots('15% increased Movement Speed') }, data.art.items);
  assert.ok(!checkLoadout(fine, ctx).some((i) => ['weakWeapon', 'oldBase', 'slowBoots', 'emptySockets'].includes(i.key)));
});

test('resistances are what is left after the penalty of the level, with campaign rewards added', () => {
  assert.deepEqual([1, 16, 33, 45, 54, 60, 65].map(resistPenalty), [0, 10, 20, 30, 40, 50, 60]);
  const loadout = readLoadout({ ring1: RING });
  assert.deepEqual(resistNow(loadout, 19, { cold: 10 }), { fire: -2, cold: 23, lightning: -2 });
  const campaign = { rewards: [{ id: 'a', kind: 'resist', reward: { lt: 'x', en: '+10% to Cold Resistance' } }, { id: 'b', kind: 'resist', reward: '+10% to Fire Resistance' }] };
  assert.deepEqual(rewardRes({ doneRewards: ['a'] }, campaign), { fire: 0, cold: 10, lightning: 0 });
  const issue = checkLoadout(readLoadout({ ring1: RING, weapon: sword('x', '60-110'), helmet: boots('').replace('Boots', 'Helmets'), body: boots('').replace('Boots', 'Body Armours'), gloves: boots('').replace('Boots', 'Gloves') }, data.art.items), { profile, level: 19, build: stages, data }).find((i) => i.key === 'lowRes');
  assert.deepEqual([issue.low, issue.goal, issue.penalty, issue.weight], [['fire', 'lightning', 'cold'], 30, 10, 3]);
});

test('an old life flask is called out', () => {
  assert.deepEqual([flaskFor(19).now[1], flaskFor(19).next], ['Grand', [23, 'Giant']]);
  const flask = (name) => `Item Class: Life Flasks\nRarity: Normal\n${name}\n--------\nRecovers 90 Life over 3 Seconds\n--------\nItem Level: 5`;
  const ctx = { profile, level: 19, build: stages, data };
  assert.equal(checkLoadout(readLoadout({ lifeFlask: flask('Medium Life Flask') }), ctx).find((i) => i.key === 'oldFlask').better, 'Grand');
  assert.ok(!checkLoadout(readLoadout({ lifeFlask: flask('Grand Life Flask') }), ctx).some((i) => i.key === 'oldFlask'));
});

test('weapon sets: each weapon class the stage names is a set, and a copied weapon lands in its own', async () => {
  const { weaponSets, weaponSetFor, moveToSet, mainWeapon } = await import('../src/core/items.mjs');
  const stage = { gear: [{ item: 'One Hand Sword,Two Hand Sword' }, { item: 'Buckler' }, { item: 'Boots:str' }] };
  const sets = weaponSets(stage);
  assert.deepEqual(sets, [{ weapons: ['One Hand Swords'], offhands: ['Bucklers'] }, { weapons: ['Two Hand Swords'], offhands: [] }]);
  const two = parseItem(sword('Big', '31-64'));
  assert.equal(weaponSetFor(two, sets), 2);
  assert.equal(weaponSetFor(parseItem(MAUL), sets), 1);
  const worn = wearItem({}, two, null, sets);
  assert.deepEqual(Object.keys(worn), ['weapon2']);
  assert.equal(compareItem(two, {}, { ...profile, sets }, 19).slot, 'weapon2');
  assert.deepEqual(Object.keys(moveToSet(worn, 'weapon2', 1)), ['weapon']);
  assert.equal(mainWeapon(readLoadout(worn), profile).slot, 'weapon2');
  // a weapon in a set that is not in hand does not count as "no weapon"
  assert.ok(!checkLoadout(readLoadout(worn), { profile, level: 19, build: stages, data }).some((i) => i.key === 'unscanned' && i.slots.includes('weapon')));
});

test('charms fill three places', () => {
  const charm = (n) => `Item Class: Charms\nRarity: Magic\nCharm ${n}\n--------\nItem Level: 10`;
  let worn = {};
  for (const n of [1, 2, 3]) worn = wearItem(worn, parseItem(charm(n)));
  assert.deepEqual(Object.keys(worn), ['charm1', 'charm2', 'charm3']);
});
