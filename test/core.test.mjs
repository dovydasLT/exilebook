import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeGraph, shortestPath, checkAllocation, resolveNode } from '../src/core/treegraph.mjs';
import { newBuild, validateBuild, stageForLevel } from '../src/core/build.mjs';
import { adviceFor } from '../src/core/advice.mjs';
import { encodeBuild, decodeBuild } from '../src/core/share.mjs';

// S - a - b - c - d      S also starts the ascendancy node A1 - A2 (asc "X1")
//      \         /
//       e ------
const node = (id, out, extra = {}) => ({ id, name: `N${id}`, x: 0, y: 0, kind: 'small', stats: [`stat ${id}`], out, ...extra });
const tree = {
  version: 'test',
  classes: [{ name: 'Duelist', startNode: 'S', overrides: { a: 'ov1' }, ascendancies: [{ id: 'X1', name: 'Knight' }] }],
  overrides: { ov1: { name: 'Attack Damage', kind: 'small', stats: ['10% increased Attack Damage'] } },
  nodes: {
    S: node('S', ['a', 'A1'], { kind: 'start' }),
    a: node('a', ['b', 'e']),
    b: node('b', ['c']),
    c: node('c', ['d']),
    d: node('d', [], { kind: 'notable', name: 'Big One' }),
    e: node('e', ['d']),
    A1: node('A1', ['A2'], { kind: 'ascStart', asc: 'X1' }),
    A2: node('A2', [], { kind: 'notable', asc: 'X1', name: 'Oathsworn' }),
  },
};
const gems = [
  { name: 'Sword Slash', kind: 'skill', tags: [], weapon: 'One Hand Sword', tier: 1, reqLevel: 1, description: '' },
  { name: 'Cyclone', kind: 'skill', tags: [], weapon: 'One Hand Sword', tier: 7, reqLevel: 22, description: '' },
  { name: 'Rage I', kind: 'support', tags: [], weapon: null, tier: 1, reqLevel: null, description: '' },
];
const areas = { G1_1: { name: 'The Riverbank', act: 1, level: 1 }, G1_4: { name: 'Clearfell', act: 1, level: 2 }, G1_14: { name: 'The Manor Ramparts', act: 1, level: 14 }, G2_1: { name: 'Vastiri Outskirts', act: 2, level: 16 } };
const campaign = {
  acts: [{ act: 1, title: 'Act 1', levelFrom: 1, levelTo: 15 }],
  rewards: [
    { id: 'a1-beira', act: 1, area: 'Clearfell', areaCode: 'G1_4', what: 'Beira of the Rotten Pack', reward: '+10% to Cold Resistance', kind: 'resist', verified: true },
    { id: 'a1-candlemass', act: 1, area: 'The Manor Ramparts', areaCode: 'G1_14', what: 'Candlemass', reward: '+20 to maximum Life', kind: 'life', verified: true },
    { id: 'a2-x', act: 2, area: 'Vastiri Outskirts', areaCode: 'G2_1', what: 'X', reward: 'Y', kind: 'other', verified: true },
  ],
  steps: [],
};
const data = { tree, gems, areas, campaign };

const build = () => ({
  ...newBuild('Duelist'),
  ascendancy: 'Knight',
  passives: ['a', 'e', 'd'],
  ascendancyPassives: ['A2'],
  stages: [
    { fromLevel: 1, toLevel: 21, title: 'Pradžia', skills: [{ gem: 'Sword Slash', supports: ['Rage I'], note: '' }], gear: [], notes: '' },
    { fromLevel: 22, toLevel: 60, title: 'Cyclone', skills: [{ gem: 'Cyclone', supports: ['Rage I'], note: '' }], gear: [], notes: '' },
  ],
  areaNotes: { G1_14: 'Nepraleisk Candlemass.' },
});

test('shortestPath returns the nodes to add, nearest first, and prefers the shorter route', () => {
  const g = makeGraph(tree);
  assert.deepEqual(shortestPath(g, new Set(['S']), 'd'), ['a', 'e', 'd']);
  assert.deepEqual(shortestPath(g, new Set(['S', 'a', 'b', 'c']), 'd'), ['d']);
  assert.deepEqual(shortestPath(g, new Set(['S', 'd']), 'd'), []);
});

test('shortestPath never walks from the main tree into an ascendancy', () => {
  const g = makeGraph(tree);
  assert.deepEqual(shortestPath(g, new Set(['S']), 'A2'), []);
  assert.deepEqual(shortestPath(g, new Set(['A1']), 'A2'), ['A2']);
});

test('checkAllocation finds the first node that is not connected to what came before', () => {
  const g = makeGraph(tree);
  assert.deepEqual(checkAllocation(g, 'S', ['a', 'b', 'c']), { ok: true, firstBad: null });
  assert.deepEqual(checkAllocation(g, 'S', ['a', 'c']), { ok: false, firstBad: 'c' });
  assert.deepEqual(checkAllocation(g, 'S', ['a', 'zzz']), { ok: false, firstBad: 'zzz' });
});

test('resolveNode applies the class-specific replacement of a start node', () => {
  assert.equal(resolveNode(tree, 'Duelist', 'a').name, 'Attack Damage');
  assert.equal(resolveNode(tree, 'Shadow', 'a').name, 'Na');
  assert.equal(resolveNode(tree, 'Duelist', 'nope'), null);
});

test('a well-formed build has no problems', () => {
  assert.deepEqual(validateBuild(build(), data), []);
});

test('validateBuild names an unknown gem, an unknown node and a broken path', () => {
  const b = build();
  b.stages[0].skills[0].gem = 'Sword Slasher';
  b.stages[1].skills[0].supports = ['Cyclone'];
  b.passives = ['a', 'ghost', 'c'];
  const problems = validateBuild(b, data).join('\n');
  assert.match(problems, /Sword Slasher/);
  assert.match(problems, /Cyclone.*support/i);
  assert.match(problems, /ghost/);
});

test('validateBuild rejects a class that does not exist and an ascendancy of another class', () => {
  const b = build();
  b.ascendancy = 'Assassin';
  assert.match(validateBuild(b, data).join('\n'), /Assassin/);
  b.class = 'Wizard';
  assert.match(validateBuild(b, data).join('\n'), /Wizard/);
});

test('validateBuild survives a build with missing fields', () => {
  assert.ok(validateBuild({}, data).length > 0);
  assert.ok(validateBuild(null, data).length > 0);
});

test('stageForLevel picks by range and falls back to the nearest stage', () => {
  const b = build();
  assert.equal(stageForLevel(b, 5).title, 'Pradžia');
  assert.equal(stageForLevel(b, 22).title, 'Cyclone');
  assert.equal(stageForLevel(b, 95).title, 'Cyclone');
  assert.equal(stageForLevel({ stages: [] }, 5), null);
});

test('adviceFor says there is no build for another class', () => {
  const state = { cls: 'Shadow', level: 5, areaCode: 'G1_14', passiveIndex: 0, doneRewards: [] };
  assert.deepEqual(adviceFor(build(), state, data), { noBuild: true });
  assert.deepEqual(adviceFor(null, state, data), { noBuild: true });
});

test('adviceFor lists the reward in this zone, the ones left behind and the next passives', () => {
  const state = { cls: 'Duelist', level: 14, areaCode: 'G1_14', passiveIndex: 1, doneRewards: [] };
  const a = adviceFor(build(), state, data);
  assert.deepEqual(a.rewardsHere.map((r) => r.id), ['a1-candlemass']);
  assert.deepEqual(a.rewardsMissedSoFar.map((r) => r.id), ['a1-beira']);
  assert.deepEqual(a.nextPassives.map((p) => [p.n, p.id]), [[2, 'e'], [3, 'd']]);
  assert.equal(a.areaNote, 'Nepraleisk Candlemass.');
  assert.equal(a.stage.title, 'Pradžia');
});

test('adviceFor hides rewards already marked done and flags gems new in this stage', () => {
  const state = { cls: 'Duelist', level: 22, areaCode: 'G1_14', passiveIndex: 0, doneRewards: ['a1-beira', 'a1-candlemass'] };
  const a = adviceFor(build(), state, data);
  assert.deepEqual(a.rewardsHere, []);
  assert.deepEqual(a.rewardsMissedSoFar, []);
  assert.deepEqual(a.newGems, ['Cyclone']);
});

test('adviceFor works when the zone is unknown', () => {
  const state = { cls: 'Duelist', level: 3, areaCode: 'Mystery_1', passiveIndex: 0, doneRewards: [] };
  const a = adviceFor(build(), state, data);
  assert.deepEqual(a.rewardsHere, []);
  assert.deepEqual(a.rewardsMissedSoFar, []);
  assert.equal(a.areaNote, null);
});

test('share code round-trips a build, including non-ASCII text', () => {
  const b = build();
  const code = encodeBuild(b);
  assert.match(code, /^EXB1:[A-Za-z0-9_-]+$/);
  assert.deepEqual(decodeBuild(code), b);
});

test('a bad share code throws a readable error', () => {
  assert.throws(() => decodeBuild('hello'), /Blogas build'o kodas/);
  assert.throws(() => decodeBuild('EXB1:!!!!'), /Blogas build'o kodas/);
  assert.throws(() => decodeBuild('EXB1:' + Buffer.from('[1,2]').toString('base64url')), /Blogas build'o kodas/);
});

// ── build files that were edited by hand or pasted from someone else ──
import { normaliseBuild } from '../src/core/build.mjs';

test('normaliseBuild fills every hole so a half-written build file can still be shown', () => {
  const b = normaliseBuild({ id: 'x', class: 'Duelist', stages: [{ title: 'A', skills: [{ gem: 'Perforate' }, null, { supports: [] }] }, 'junk'], passives: 'oops', credits: [null] });
  assert.equal(b.id, 'x');
  assert.deepEqual(b.passives, []);
  assert.deepEqual(b.ascendancyPassives, []);
  assert.equal(b.stages.length, 1);
  assert.deepEqual(b.stages[0].skills, [{ note: '', gem: 'Perforate', supports: [] }]);
  assert.deepEqual(b.stages[0].gear, []);
  assert.equal(b.stages[0].fromLevel, 1);
  assert.deepEqual(b.credits, []);
  assert.deepEqual(b.areaNotes, {});
  assert.ok(Array.isArray(b.playstyle) && Array.isArray(b.weakPoints) && Array.isArray(b.ascendancySteps));
});

test('normaliseBuild gives a build with no stages one stage for the whole game', () => {
  assert.equal(normaliseBuild({ class: 'Shadow' }).stages.length, 1);
});
