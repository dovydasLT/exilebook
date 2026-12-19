import { test } from 'node:test';
import assert from 'node:assert/strict';
import { progressFor, gemKey, toggleGem, noteVisit } from '../src/core/progress.mjs';
import { itemClassesOf, baseLadder } from '../src/core/gear.mjs';

const tree = {
  classes: [{ name: 'Duelist', startNode: 's', overrides: {}, ascendancies: [{ id: 'D1', name: 'Master at Arms' }] }],
  overrides: {},
  icons: ['Art/a.png'],
  nodes: {
    s: { id: 's', name: 'Duelist', kind: 'start', stats: [], out: ['a'] },
    a: { id: 'a', name: 'Sword Damage', kind: 'small', stats: ['10% more'], out: ['b'], icon: 0 },
    b: { id: 'b', name: 'Deep Cuts', kind: 'notable', stats: [], out: ['c'] },
    c: { id: 'c', name: 'Bleed Chance', kind: 'small', stats: [], out: [] },
  },
};
const gems = [
  { name: 'Sword Slash', kind: 'skill', reqLevel: 1 },
  { name: 'Perforate', kind: 'skill', reqLevel: 14 },
  { name: 'Rage I', kind: 'support', reqLevel: null },
  { name: 'Brutality I', kind: 'support', reqLevel: null },
];
const areas = {
  G1_1: { name: 'The Riverbank', act: 1, level: 1 }, G1_2: { name: 'Clearfell', act: 1, level: 2 },
  G1_4: { name: 'The Grelwood', act: 1, level: 4 }, G2_1: { name: 'Vastiri Outskirts', act: 2, level: 16 },
  Hideout: { name: 'Hideout', act: 10, level: 1 },
};
const campaign = {
  acts: [{ act: 1, title: 'Act 1' }, { act: 2, title: 'Act 2' }],
  rewards: [
    { id: 'r1', act: 1, areaCode: 'G1_2', area: 'Clearfell', kind: 'resist', reward: '+10% Cold' },
    { id: 'r2', act: 1, areaCode: 'G1_4', area: 'The Grelwood', kind: 'passive', points: 2, reward: '2 taškai' },
    { id: 'r3', act: 2, areaCode: 'G2_1', area: 'Vastiri Outskirts', kind: 'spirit', reward: '30 Spirit' },
  ],
  steps: [],
};
const data = { tree, gems, areas, campaign };
const build = {
  id: 'b1', class: 'Duelist', ascendancy: 'Master at Arms',
  passives: ['a', 'b', 'c'], ascendancyPassives: [],
  ascendancySteps: [{ node: 'Formative Years', when: 'Act 2' }, { node: 'Manifold Master', when: 'Act 3' }],
  rewardChoices: {}, areaNotes: {},
  stages: [
    { fromLevel: 1, toLevel: 13, title: 'Pradžia', skills: [{ gem: 'Sword Slash', supports: ['Rage I'] }], gear: [] },
    { fromLevel: 14, toLevel: 100, title: 'Perforate', skills: [{ gem: 'Perforate', supports: ['Rage I', 'Brutality I'] }, { gem: 'Sword Slash', supports: [] }], gear: [] },
  ],
};
const who = (over = {}) => ({ name: 'Warp', cls: 'Duelist', level: 5, taken: ['a'], doneRewards: [], ...over });

test('counts what is done and what is left on every track', () => {
  const p = progressFor(build, who({ doneRewards: ['r1'], gems: ['Sword Slash'], ascDone: 1, visited: ['G1_1', 'G1_2'] }), data, 'G1_2');
  assert.deepEqual([p.passives.done, p.passives.total], [1, 3]);
  assert.equal(p.passives.next[0].name, 'Deep Cuts');
  assert.equal(p.passives.next[0].icon, undefined);
  assert.deepEqual([p.rewards.done, p.rewards.total], [1, 3]);
  assert.deepEqual(p.rewards.byAct.map((a) => [a.act, a.done, a.total]), [[1, 1, 2], [2, 0, 1]]);
  assert.deepEqual([p.ascendancy.done, p.ascendancy.total], [1, 2]);
  assert.equal(p.ascendancy.steps[1].done, false);
  assert.deepEqual([p.gems.done, p.gems.total], [1, 2]);
  assert.deepEqual(p.zones.byAct.map((a) => [a.act, a.visited, a.total]), [[1, 2, 3], [2, 0, 1]]);
  assert.equal(p.stageIndex, 0);
});

test('points spent outside the build are listed apart and do not count as progress', () => {
  const p = progressFor(build, who({ taken: ['c', 'zz'] }), { ...data, tree: { ...tree, nodes: { ...tree.nodes, zz: { id: 'zz', name: 'Bow Damage', kind: 'small', stats: [], out: [] } } } }, null);
  assert.deepEqual([p.passives.done, p.passives.next[0].id, p.passives.next[0].n], [1, 'a', 1]);
  assert.deepEqual(p.passives.extra.map((x) => x.name), ['Bow Damage']);
  assert.deepEqual([p.passives.budget, p.passives.free], [4, 2]);
});

test('a gem is ticked per socket: the same support under two skills is two ticks', () => {
  const p = progressFor(build, who({ level: 20, gems: [gemKey('Perforate', 'Rage I')] }), data, null);
  assert.equal(p.stageIndex, 1);
  assert.equal(p.gems.total, 4);
  const rage = p.gems.items.find((g) => g.key === 'Perforate>Rage I');
  assert.equal(rage.have, true);
  assert.equal(p.gems.items.find((g) => g.key === 'Perforate').have, false);
  assert.equal(p.gems.items.find((g) => g.key === 'Perforate').isNew, true);
});

test('a skill the character is too low for is listed but not asked for yet', () => {
  const low = { ...build, stages: [{ fromLevel: 1, toLevel: 100, title: 'x', skills: [{ gem: 'Perforate', supports: [] }], gear: [] }] };
  const p = progressFor(low, who({ level: 5 }), data, null);
  assert.equal(p.gems.items[0].fromLevel, 14);
  assert.equal(p.gems.items[0].usable, false);
  assert.ok(!p.next.some((n) => n.type === 'gem'));
});

test('the to-do list starts with this zone, then points, then gems, and flags rewards left behind', () => {
  const p = progressFor(build, who({ level: 16, doneRewards: [] }), data, 'G2_1');
  const kinds = p.next.map((n) => n.type);
  assert.equal(kinds[0], 'reward');
  assert.equal(p.next[0].reward.id, 'r3');
  assert.ok(kinds.indexOf('passive') < kinds.indexOf('gem'));
  assert.deepEqual(p.rewards.missed.map((r) => r.id), ['r1', 'r2']);
  assert.ok(kinds.includes('missed'));
  assert.ok(kinds.includes('ascendancy'));
});

test('nothing to track without a build of the same class', () => {
  assert.deepEqual(progressFor(null, who(), data, null), { noBuild: true });
  assert.deepEqual(progressFor(build, who({ cls: 'Shadow' }), data, null), { noBuild: true });
});

test('toggleGem and noteVisit keep the lists free of repeats', () => {
  const c = toggleGem(who(), 'Perforate');
  assert.deepEqual(c.gems, ['Perforate']);
  assert.deepEqual(toggleGem(c, 'Perforate').gems, []);
  const v = noteVisit(who({ visited: ['G1_1'] }), 'G1_2', areas);
  assert.deepEqual(v.visited, ['G1_1', 'G1_2']);
  assert.equal(noteVisit(v, 'G1_2', areas), v);
  assert.equal(noteVisit(v, 'Hideout', areas), v, 'only campaign zones are kept');
});

test('gear rows name their item class, or it is read from the slot words', () => {
  assert.deepEqual(itemClassesOf({ slot: 'Kardas', item: 'Two Hand Sword' }), [{ cls: 'Two Hand Sword', attr: null }]);
  assert.deepEqual(itemClassesOf({ slot: 'Šarvai', item: 'Body Armour:str' }), [{ cls: 'Body Armour', attr: 'str' }]);
  assert.deepEqual(itemClassesOf({ slot: 'Šarvai, šalmas', want: '' }).map((x) => x.cls), ['Body Armour', 'Helmet']);
  assert.deepEqual(itemClassesOf({ slot: 'Kardas', want: 'Dvirankis, didžiausia fizinė žala' }).map((x) => x.cls), ['Two Hand Sword']);
  assert.deepEqual(itemClassesOf({ slot: 'Spąstai', want: '' }).map((x) => x.cls), ['TrapTool']);
  assert.deepEqual(itemClassesOf({ slot: 'Atsparumai', want: '75%' }), []);
});

test('baseLadder picks the best base for a level and the next upgrade', () => {
  const swords = [{ name: 'A', level: 1 }, { name: 'B', level: 16 }, { name: 'C', level: 23 }];
  assert.deepEqual(baseLadder(swords, 18), { now: swords[1], next: swords[2] });
  assert.deepEqual(baseLadder(swords, 40), { now: swords[2], next: null });
  const armour = [{ name: 'P', level: 1, attr: 'str' }, { name: 'Q', level: 1, attr: 'dex' }, { name: 'R', level: 11, attr: 'str' }];
  assert.deepEqual(baseLadder(armour, 5, 'str'), { now: armour[0], next: armour[2] });
  assert.deepEqual(baseLadder([], 5), { now: null, next: null });
});
