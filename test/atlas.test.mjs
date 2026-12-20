import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { placeOf, spotsOf, wayTo, whereToGo } from '../src/core/atlas.mjs';

const json = (f) => JSON.parse(readFileSync(new URL(`../data/${f}.json`, import.meta.url), 'utf8'));
const z = (act, level, links, more = {}) => ({ name: `z${level}`, act, level, links, ...more });
// town – a – b – c – d, and e beside b
const world = { alias: { b2: 'b' }, sameWaypoint: [], zones: {
  town: z(1, 15, ['a'], { town: true, wp: true }), a: z(1, 2, ['town', 'b'], { wp: true }), b: z(1, 4, ['a', 'c', 'e']), c: z(1, 6, ['b', 'd'], { wp: true }), d: z(1, 8, ['c']), e: z(1, 5, ['b']), far: z(2, 9, []),
} };
const spot = (id, zone, over = {}) => ({ id, zone, from: 1, to: 30, kind: 'gear', once: true, what: id, how: '', good: 2, confidence: 'confirmed', sources: [], ...over });
const data = (loot) => ({ world, areas: { d: { level: 8 } }, loot: { loot, hints: { b: { text: 'kelias' } }, advice: [{ from: 1, to: 10, text: 'x' }, { from: 11, to: 20, text: 'y' }] }, campaign: { rewards: [] } });
const me = (over = {}) => ({ level: 8, visited: ['town', 'a', 'b', 'c'], ...over });

test('the way is walked when near, and starts from a touched waypoint when that is shorter', () => {
  assert.deepEqual(wayTo(world, 'a', 'b', []), { waypoint: null, walk: ['b'] });
  assert.deepEqual(wayTo(world, 'town', 'd', ['a', 'c']), { waypoint: 'c', walk: ['d'] });
  assert.deepEqual(wayTo(world, 'town', 'd', []), { waypoint: null, walk: ['a', 'b', 'c', 'd'] }, 'no waypoint touched yet');
  assert.deepEqual(wayTo(world, 'b2', 'b', []), { waypoint: null, walk: [] }, 'two codes, one place');
  assert.deepEqual(wayTo(world, 'SomeHideout', 'e', ['a']), { waypoint: 'a', walk: ['b', 'e'] }, 'from a place off the map');
  assert.equal(wayTo(world, 'a', 'far', ['a']), null);
});

test('what is in this zone comes first; elsewhere the better and nearer spot wins', () => {
  const r = whereToGo(data([spot('here', 'b'), spot('great', 'd', { good: 3 }), spot('near', 'e', { good: 1 })]), me(), 'b');
  assert.deepEqual(r.inZone.map((s) => s.id), ['here']);
  assert.equal(r.target.spot.id, 'great');
  assert.deepEqual(r.target.way, { waypoint: null, walk: ['c', 'd'] });
  assert.deepEqual(r.more.map((m) => m.spot.id), ['near']);
  assert.equal(r.hint.text, 'kelias');
  assert.deepEqual(r.advice.map((a) => a.text), ['x']);
});

test('taken things, wrong levels and zones too far ahead are not suggested', () => {
  const loot = [spot('taken', 'e'), spot('outgrown', 'e', { to: 5 }), spot('later', 'd', { from: 20 }), spot('act2', 'far')];
  const r = whereToGo(data(loot), me({ lootDone: ['taken'] }), 'b');
  assert.equal(r.target, null);
  assert.equal(whereToGo(data([spot('high', 'd')]), me({ level: 4 }), 'b').target, null, 'the zone is too hard');
});

test('a farm spot is named apart and is never used up', () => {
  const r = whereToGo(data([spot('farm', 'e', { once: false }), spot('gift', 'd')]), me({ lootDone: ['farm'] }), 'b');
  assert.equal(r.farm.spot.id, 'farm');
});

test('every campaign zone is on the map, linked both ways and drawn in its own place', () => {
  const w = json('world');
  const taken = new Set();
  for (const [code, zone] of Object.entries(w.zones)) {
    const at = `${zone.act}:${zone.x},${zone.y}`;
    assert.ok(!taken.has(at), `${code} shares a place`);
    taken.add(at);
    assert.ok(zone.links.length, `${code} has no links`);
    for (const l of zone.links) assert.ok(w.zones[l].links.includes(code), `${code} -> ${l}`);
  }
  for (const r of json('campaign').rewards) assert.ok(placeOf(w, r.areaCode), r.id);
});

test('every loot spot is in both languages, has a source and a real zone', () => {
  const { loot, hints, advice } = json('loot');
  const areas = json('areas');
  const ids = new Set();
  const both = (t, where) => { assert.ok(t?.lt && t?.en, where); assert.doesNotMatch(t.en, /[ąčęėįšųūž]/i, where); };
  for (const l of loot) {
    assert.ok(!ids.has(l.id), l.id); ids.add(l.id);
    assert.ok(l.zone === null || areas[l.zone], `${l.id}: ${l.zone}`);
    assert.ok(l.from >= 1 && l.to >= l.from && l.to <= 100, l.id);
    both(l.what, l.id); both(l.how, l.id);
    assert.ok(l.sources.length && l.sources.every((s) => s.startsWith('https://')), l.id);
  }
  for (const [code, h] of Object.entries(hints)) { assert.ok(areas[code], code); both(h.text, code); }
  for (const a of advice) both(a.text, 'advice');
  assert.ok(spotsOf({ campaign: json('campaign'), areas, loot: { loot } }, {}).length >= loot.length);
});

test('a zone the story still keeps shut is neither walked through nor suggested', () => {
  const shut = { ...world, zones: { ...world.zones, d: { ...world.zones.d, needs: 'e' } } };
  assert.equal(wayTo(shut, 'c', 'd', ['c']), null);
  assert.deepEqual(wayTo(shut, 'c', 'd', ['c', 'e']).walk, ['d']);
  assert.equal(whereToGo({ ...data([spot('x', 'd')]), world: shut }, me(), 'b').target, null);
});

test('seeing a closed gate does not count as its waypoint', () => {
  const w = json('world');
  assert.deepEqual(wayTo(w, 'G2_town', 'G2_3', ['G2_town', 'G2_3a', 'G2_10_2'])?.waypoint ?? null, null);
});

test('league battles off the map are listed for the level, and lead from 65 on', () => {
  const d = data([spot('battle', 'Conquerors_X', { from: 7, to: 13 }), spot('maps', null, { from: 65, to: 100, once: false }), spot('near', 'e')]);
  const low = whereToGo(d, me(), 'b');
  assert.deepEqual([low.offMap.map((s) => s.id), low.target.spot.id], [['battle'], 'near']);
  const high = whereToGo(d, me({ level: 70 }), null);
  assert.deepEqual([high.target.spot.id, high.target.way], ['maps', null]);
});

test('loot in a zone already walked through gives way to loot in a new one', () => {
  const r = whereToGo(data([spot('old', 'c'), spot('new', 'd')]), me(), 'b');
  assert.equal(r.target.spot.id, 'new');
  assert.equal(r.more[0].been, true);
});

test('boss tips are in both languages and belong to zones on the map', () => {
  const w = json('world');
  for (const b of json('bosses')) {
    assert.ok(placeOf(w, b.zone), `${b.name}: ${b.zone}`);
    for (const k of ['danger', 'tip']) { assert.ok(b[k].lt && b[k].en, `${b.name} ${k}`); assert.doesNotMatch(b[k].en, /[ąčęėįšųūž]/i, b.name); }
    assert.ok(b.sources.length && b.sources.every((u) => u.startsWith('https://')), b.name);
  }
});
