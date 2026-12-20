import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseLogLine } from '../src/core/logparse.mjs';
import { startTracking, trackEvent, mergeFromLog, passiveKeys, reassign } from '../src/core/track.mjs';
import { routeState, stepTaken, toggleTaken, pointBudget } from '../src/core/player.mjs';

const tree = { nodes: {
  1: { id: '1', key: 'sword1' }, 2: { id: '2', key: 'sword2_' }, 3: { id: '3', key: 'bow1' },
  8: { id: '8', key: 'asc1', asc: 'D1' }, 9: { id: '9', key: 'asc2', asc: 'D1' },
} };
const areas = { G1_town: { name: 'Camp', act: 1, level: 15 }, G1_11: { name: 'Hunting Grounds', act: 1, level: 10 }, G1_13: { name: 'Farmlands', act: 1, level: 12 } };
const campaign = { rewards: [
  { id: 'crowbell', act: 1, areaCode: 'G1_11', kind: 'passive', points: 2 },
  { id: 'lute', act: 1, areaCode: 'G1_13', kind: 'passive', points: 2 },
] };
const ctx = { tree, areas, campaign, keys: passiveKeys(tree) };
const level = (name, lvl, cls = 'Duelist') => ({ type: 'level', name, cls, level: lvl });
const take = (key) => ({ type: 'passive', key, taken: true });
const refund = (key) => ({ type: 'passive', key, taken: false });
const area = (code) => ({ type: 'area', code });
const login = { type: 'login' };
const run = (events, start = startTracking()) => events.reduce((s, e) => trackEvent(s, e, ctx), start);

test('reads points taken, refunded and given by quests from the log', () => {
  const head = '2026/12/19 23:03:06 2393859 f4ab5b1d [INFO Client 5772] ';
  assert.deepEqual(parseLogLine(`${head}Successfully allocated passive skill id: two_handed15, name: Curved Weapon`), { type: 'passive', key: 'two_handed15', taken: true, time: '2026/12/19 23:03:06' });
  assert.equal(parseLogLine(`${head}Successfully unallocated passive skill id: two_handed15, name: Curved Weapon`).taken, false);
  assert.equal(parseLogLine(`${head}: You have received 2 Passive Skill Points.`).points, 2);
  assert.equal(parseLogLine(`${head}: You have received 2 Weapon Set Passive Skill Points.`), null, 'the same two points, announced twice');
  assert.equal(parseLogLine(`${head}Async connecting to fra.login.pathofexile2.com:21267`).type, 'login');
  assert.equal(parseLogLine(`${head}#Bob: Successfully allocated passive skill id: x, name: y`), null);
});

test('keeps the points a character really has, in either direction', () => {
  const s = run([level('A', 2), take('sword1'), take('bow1'), refund('bow1'), take('sword2_'), take('nonsense')]);
  assert.deepEqual(s.characters.A.taken, ['1', '2']);
});

test('a character made again under the same name starts empty but keeps its build', () => {
  const s = run([level('A', 5), take('sword1'), level('A', 2), take('bow1')], startTracking({ A: { cls: 'Duelist', level: 4, buildId: 'b', taken: [], doneRewards: [] } }));
  assert.deepEqual([s.characters.A.taken, s.characters.A.level, s.characters.A.buildId], [['3'], 2, 'b']);
});

test('after a login the points go to the last character, and move when a level-up shows it was another', () => {
  const s = run([level('A', 5), take('sword1'), login, take('bow1')]);
  assert.deepEqual(s.characters.A.taken, ['1', '3']);
  const t = run([level('B', 3, 'Shadow')], s);
  assert.deepEqual(t.characters.A.taken, ['1']);
  assert.deepEqual(t.characters.B.taken, ['3']);
});

test('what happened before the first level-up belongs to the character that levels up', () => {
  const s = run([area('G1_11'), level('A', 2)]);
  assert.deepEqual(s.characters.A.visited, ['G1_11']);
});

test('picking another character in the app moves what was guessed since login', () => {
  const s = run([level('B', 3), level('A', 5), login, take('sword1')]);
  const t = reassign(s, 'B', ctx);
  assert.deepEqual([t.characters.A.taken, t.characters.B.taken, t.who], [[], ['1'], 'B']);
});

test('quest points tick the reward of the zone, or the only one possible in town', () => {
  const s = run([level('A', 10), area('G1_11'), { type: 'points', points: 2 }, area('G1_13'), area('G1_town'), { type: 'points', points: 2 }]);
  assert.deepEqual(s.characters.A.doneRewards, ['crowbell', 'lute']);
  assert.equal(pointBudget(s.characters.A, campaign), 9 + 4);
});

test('two ascendancy points make one finished trial', () => {
  assert.equal(run([level('A', 20), take('asc1')]).characters.A.ascDone, 0);
  assert.equal(run([level('A', 20), take('asc1'), take('asc2')]).characters.A.ascDone, 1);
});

test('reading the log afresh replaces the counter, keeps what only the player knows', () => {
  const fresh = run([level('A', 19), take('sword1')]).characters.A;
  const m = mergeFromLog({ cls: 'Duelist', level: 19, buildId: 'b', passiveIndex: 177, gems: ['X'], doneRewards: ['crowbell'] }, fresh);
  assert.deepEqual([m.taken, m.buildId, m.gems, m.doneRewards, m.passiveIndex], [['1'], 'b', ['X'], ['crowbell'], undefined]);
});

test('stepping along the route never runs past either end', () => {
  const route = ['1', '2'];
  let c = { taken: ['3'] };
  c = { taken: stepTaken(c, route, 1) };
  c = { taken: stepTaken(c, route, 1) };
  assert.deepEqual(stepTaken(c, route, 1), ['3', '1', '2'], 'the build is complete: nothing to add');
  c = { taken: stepTaken(c, route, -1) };
  assert.deepEqual(c.taken, ['3', '1']);
  assert.deepEqual(stepTaken({ taken: ['3'] }, route, -1), ['3'], 'a point outside the build is left alone');
  assert.deepEqual(routeState(route, ['2']), { done: ['2'], next: ['1'] });
  assert.deepEqual(toggleTaken({ taken: ['1'] }, '1'), []);
});

test('a death is kept with its zone, and says who is being played', () => {
  assert.deepEqual(parseLogLine('2026/12/19 23:21:47 3514921 3ef23181 [INFO Client 5772] : WarpSvc has been slain.'), { type: 'death', name: 'WarpSvc', time: '2026/12/19 23:21:47' });
  const s = run([level('B', 3), level('A', 5), login, area('G1_11'), { type: 'death', name: 'B', time: '2026/12/19 23:21:47' }, take('sword1')]);
  assert.deepEqual(s.characters.B.deaths, [{ at: '2026/12/19 23:21:47', zone: 'G1_11', level: 3 }]);
  assert.deepEqual([s.who, s.characters.B.taken, s.characters.A.taken], ['B', ['1'], []]);
});
