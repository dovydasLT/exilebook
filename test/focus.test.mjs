import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aheadFor, forgottenFor, movesFor, struggleFor } from '../src/core/focus.mjs';

const node = (id, kind = 'small') => ({ id, name: id, kind, stats: [], out: [] });
const data = {
  tree: { classes: [{ name: 'Duelist', overrides: {} }], overrides: {}, nodes: Object.fromEntries([node('a'), node('b'), node('c', 'notable'), node('d')].map((n) => [n.id, n])) },
  gems: [{ name: 'Slash', reqLevel: 1 }, { name: 'Skewer', reqLevel: 22 }, { name: 'Late', reqLevel: 31 }],
};
const build = { class: 'Duelist', passives: ['a', 'b', 'c', 'd'], stages: [{ fromLevel: 14, toLevel: 30, skills: [{ gem: 'Slash' }, { gem: 'Skewer' }] }, { fromLevel: 31, toLevel: 100, skills: [{ gem: 'Slash' }, { gem: 'Late' }] }] };
const gem = (name, over = {}) => ({ name, key: name, support: false, isNew: true, usable: true, have: false, ...over });
const progress = (over = {}) => ({
  stageIndex: 0, passives: { free: 0, next: [{ id: 'b' }], extra: [], ...over.passives }, gems: { items: [], ...over.gems },
  ascendancy: { done: 0, total: 4, steps: [{ node: 'A' }, { node: 'B' }], ...over.ascendancy }, rewards: { missed: [] },
});
const spot = (id, over = {}) => ({ id, good: 2, once: true, ...over });
const go = (over = {}) => ({ inZone: [], target: null, more: [], ...over });
const types = (p, g, level = 19) => movesFor({ progress: p, go: g, character: { level } }).map((m) => m.type);

test('a point in the pocket comes first, then this zone, then a missing skill, then travelling', () => {
  const p = progress({ passives: { free: 2 }, gems: { items: [gem('Perforate'), gem('Rage I', { support: true }), gem('Old', { isNew: false }), gem('Had', { have: true })] } });
  assert.deepEqual(types(p, go({ inZone: [spot('x'), spot('meh', { good: 1 })], target: { spot: spot('y'), way: null } })), ['passive', 'here', 'gem', 'travel']);
});

test('a vendor in town never blocks the way to something new', () => {
  const moves = movesFor({ progress: progress(), go: go({ inZone: [spot('vendor', { once: false, good: 3 })], target: { spot: spot('gem') } }), character: { level: 19 } });
  assert.deepEqual(moves.map((m) => m.spot.id), ['gem', 'vendor']);
});

test('what town people offer waits behind what can be done at once', () => {
  const g = go({ inTown: true, inZone: [spot('quest')] });
  assert.deepEqual(types(progress({ gems: { items: [gem('Perforate')] } }), g), ['gem', 'here']);
});

test('a trial is asked for only when the character is strong enough for it', () => {
  assert.deepEqual(types(progress(), go(), 21), []);
  assert.deepEqual(types(progress(), go(), 22), ['trial']);
  assert.deepEqual(types(progress({ ascendancy: { done: 1 } }), go(), 30), []);
  assert.equal(movesFor({ progress: progress({ ascendancy: { done: 1 } }), go: go(), character: { level: 40 } })[0].step.node, 'B');
});

test('the road ahead has one stop per level: the next point, then only what is worth waiting for', () => {
  const character = { cls: 'Duelist', level: 19, taken: ['a'] };
  const ahead = aheadFor({ build, character, progress: progress(), weapon: { next: { name: 'Ritual Sword', level: 23 } }, data });
  assert.deepEqual(ahead.map((s) => [s.level, s.items.map((i) => i.name)]), [[20, ['b']], [21, ['c']], [22, ['Skewer']], [23, ['Ritual Sword']], [31, ['Late']]]);
});

test('unspent points are not promised again for the coming levels', () => {
  const ahead = aheadFor({ build, character: { cls: 'Duelist', level: 19, taken: ['a'] }, progress: progress({ passives: { free: 1 } }), weapon: null, data });
  assert.deepEqual(ahead[0], { level: 20, items: [{ kind: 'passive', name: 'c', node: data.tree.nodes.c }] });
});

test('forgotten: rewards left behind with the nearest one, and points outside the build', () => {
  const p = progress({ passives: { extra: [1, 2] } });
  p.rewards.missed = ['r1', 'r2'];
  const f = forgottenFor({ progress: p, go: go({ target: { spot: spot('loot') }, more: [{ spot: spot('r1', { reward: {} }) }] }) });
  assert.deepEqual([f.rewards.length, f.nearest.spot.id, f.extraPoints], [2, 'r1', 2]);
});

test('dying twice in a zone, or a zone two levels above you, is called out before anything else', () => {
  const areas = { G2_2: { level: 19 }, G2_town: { level: 32 } };
  const at = '2026/12/19 23:21:47';
  const now = new Date(2026, 11, 19, 23, 40).getTime();
  const twice = { level: 19, deaths: [{ at, zone: 'G2_2' }, { at, zone: 'G2_2' }, { at, zone: 'G1_1' }] };
  assert.deepEqual(struggleFor({ character: twice, areaCode: 'G2_2', areas, now }), { deaths: 2, under: 0, zoneLevel: 19 });
  assert.equal(struggleFor({ character: twice, areaCode: 'G2_2', areas, now: now + 3 * 3600_000 }), null, 'old deaths are forgotten');
  assert.deepEqual(struggleFor({ character: { level: 16 }, areaCode: 'G2_2', areas, now }), { deaths: 0, under: 3, zoneLevel: 19 });
  assert.equal(struggleFor({ character: { level: 16 }, areaCode: 'G2_town', areas, now }), null, 'a town is never too hard');
  const moves = movesFor({ progress: progress({ passives: { free: 1 } }), go: go(), character: { level: 19 }, struggle: { deaths: 2 }, gear: [{ key: 'weakWeapon', weight: 3 }, { key: 'slowBoots', weight: 2 }, { key: 'noLife', weight: 1 }] });
  assert.deepEqual(moves.map((m) => m.type + (m.issue ? ':' + m.issue.key : '')), ['struggle', 'gear:weakWeapon', 'passive', 'gear:slowBoots']);
});
