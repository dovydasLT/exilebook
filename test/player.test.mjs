import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emptyPlayer, applyEvent, replay, updateCharacter, pickBuildId } from '../src/core/player.mjs';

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

test('replay gives the latest character and zone and every character seen', () => {
  const { player, seen } = replay([
    level('Warpilion', 'Shadow', 4), area('G1_2', 2), level('WarpSvc', 'Duelist', 4), level('WarpSvc', 'Duelist', 5), area('G1_14', 14),
  ]);
  assert.deepEqual([player.name, player.level, player.areaCode], ['WarpSvc', 5, 'G1_14']);
  assert.deepEqual(seen, { Warpilion: { cls: 'Shadow', level: 4 }, WarpSvc: { cls: 'Duelist', level: 5 } });
});

test('a character seen for the first time is assumed to have spent its points so far', () => {
  const c = updateCharacter(undefined, { cls: 'Duelist', level: 5 });
  assert.deepEqual(c, { cls: 'Duelist', level: 5, buildId: null, passiveIndex: 4, doneRewards: [] });
});

test('levelling up moves the passive pointer forward by the levels gained, and replaying does not move it twice', () => {
  let c = { cls: 'Duelist', level: 5, buildId: 'b', passiveIndex: 6, doneRewards: ['x'] };
  c = updateCharacter(c, { cls: 'Duelist', level: 7 });
  assert.deepEqual(c, { cls: 'Duelist', level: 7, buildId: 'b', passiveIndex: 8, doneRewards: ['x'] });
  assert.deepEqual(updateCharacter(c, { cls: 'Duelist', level: 7 }), c);
  assert.deepEqual(updateCharacter(c, { cls: 'Duelist', level: 3 }).passiveIndex, 8, 'an older line never moves it back');
});

test('a character re-created with the same name under another class starts over', () => {
  const c = updateCharacter({ cls: 'Duelist', level: 40, buildId: 'b', passiveIndex: 50, doneRewards: ['x'] }, { cls: 'Shadow', level: 2 });
  assert.deepEqual(c, { cls: 'Shadow', level: 2, buildId: null, passiveIndex: 1, doneRewards: [] });
});

test('pickBuildId keeps the chosen build if it still fits, else takes the first build of the class', () => {
  const builds = [{ id: 's1', class: 'Shadow' }, { id: 'd1', class: 'Duelist' }, { id: 'd2', class: 'Duelist' }];
  assert.equal(pickBuildId({ cls: 'Duelist', buildId: 'd2' }, builds), 'd2');
  assert.equal(pickBuildId({ cls: 'Duelist', buildId: 'gone' }, builds), 'd1');
  assert.equal(pickBuildId({ cls: 'Duelist', buildId: 's1' }, builds), 'd1');
  assert.equal(pickBuildId({ cls: 'Witch', buildId: null }, builds), null);
  assert.equal(pickBuildId(undefined, builds), null);
});

import { toggleReward } from '../src/core/player.mjs';

test('ticking a passive-point reward moves the pointer by its points, unticking moves it back', () => {
  const c = { cls: 'Duelist', level: 12, buildId: 'b', passiveIndex: 11, doneRewards: [] };
  const book = { id: 'a1-crowbell', kind: 'passive', points: 2 };
  const done = toggleReward(c, book);
  assert.deepEqual([done.doneRewards, done.passiveIndex], [['a1-crowbell'], 13]);
  const undone = toggleReward(done, book);
  assert.deepEqual([undone.doneRewards, undone.passiveIndex], [[], 11]);
});

test('ticking a reward without points only records it', () => {
  const c = { cls: 'Duelist', level: 12, buildId: 'b', passiveIndex: 11, doneRewards: ['x'] };
  const next = toggleReward(c, { id: 'a1-beira', kind: 'resist' });
  assert.deepEqual([next.doneRewards, next.passiveIndex], [['x', 'a1-beira'], 11]);
});
