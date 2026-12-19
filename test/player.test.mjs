import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emptyPlayer, applyEvent, replay, pickBuildId, toggleReward } from '../src/core/player.mjs';

const level = (name, cls, lvl) => ({ type: 'level', name, cls, level: lvl, time: 't' });
const area = (code, lvl) => ({ type: 'area', code, areaLevel: lvl, time: 't' });
const scene = (name) => ({ type: 'scene', name, time: 't' });

test('events build up who the player is and where they are', () => {
  let p = emptyPlayer();
  p = applyEvent(p, area('G1_14', 14));
  assert.equal(p.areaCode, 'G1_14');
  assert.equal(p.areaName, null);
  p = applyEvent(p, scene('The Manor Ramparts'));
  assert.equal(p.areaName, 'The Manor Ramparts');
  p = applyEvent(p, level('WarpSvc', 'Duelist', 6));
  assert.deepEqual([p.name, p.cls, p.level], ['WarpSvc', 'Duelist', 6]);
});

test('entering a new zone forgets the old zone name until the scene line arrives', () => {
  let p = applyEvent(applyEvent(emptyPlayer(), area('G1_14', 14)), scene('The Manor Ramparts'));
  p = applyEvent(p, area('G1_15', 15));
  assert.equal(p.areaName, null);
});

test('replay gives the latest character and zone', () => {
  const player = replay([level('Warpilion', 'Shadow', 4), area('G1_2', 2), level('WarpSvc', 'Duelist', 5), area('G1_14', 14)]);
  assert.deepEqual([player.name, player.level, player.areaCode], ['WarpSvc', 5, 'G1_14']);
});

test('pickBuildId keeps the chosen build if it still fits, else takes the first build of the class', () => {
  const builds = [{ id: 's1', class: 'Shadow' }, { id: 'd1', class: 'Duelist' }, { id: 'd2', class: 'Duelist' }];
  assert.equal(pickBuildId({ cls: 'Duelist', buildId: 'd2' }, builds), 'd2');
  assert.equal(pickBuildId({ cls: 'Duelist', buildId: 'gone' }, builds), 'd1');
  assert.equal(pickBuildId({ cls: 'Duelist', buildId: 's1' }, builds), 'd1');
  assert.equal(pickBuildId({ cls: 'Witch', buildId: null }, builds), null);
  assert.equal(pickBuildId(undefined, builds), null);
});

test('ticking a reward records it, ticking again takes it back', () => {
  const c = { cls: 'Duelist', level: 12, doneRewards: ['x'] };
  const done = toggleReward(c, { id: 'a1-beira', kind: 'resist' });
  assert.deepEqual(done.doneRewards, ['x', 'a1-beira']);
  assert.deepEqual(toggleReward(done, { id: 'a1-beira' }).doneRewards, ['x']);
});
