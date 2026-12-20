import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseLogLine } from '../src/core/logparse.mjs';

test('reads a level-up line', () => {
  const e = parseLogLine('2026/12/14 11:42:16 15739140 3ef23181 [INFO Client 4704] : WarpSvc (Duelist) is now level 5');
  assert.deepEqual(e, { type: 'level', name: 'WarpSvc', cls: 'Duelist', level: 5, time: '2026/12/14 11:42:16' });
});

test('reads a zone-generation line', () => {
  const e = parseLogLine('2026/12/19 22:46:20 1387953 2caa05ff [DEBUG Client 5772] Generating level 14 area "G1_14" with seed 3209954983');
  assert.deepEqual(e, { type: 'area', code: 'G1_14', areaLevel: 14, time: '2026/12/19 22:46:20' });
});

test('reads a scene line with the zone name', () => {
  const e = parseLogLine('2026/12/19 22:46:21 1388640 775ae813 [INFO Client 5772] [SCENE] Set Source [The Manor Ramparts]');
  assert.deepEqual(e, { type: 'scene', name: 'The Manor Ramparts', time: '2026/12/19 22:46:21' });
});

test('ignores placeholder scenes', () => {
  assert.equal(parseLogLine('2026/12/19 22:46:20 1387859 775ae813 [INFO Client 5772] [SCENE] Set Source [(null)]'), null);
  assert.equal(parseLogLine('2026/12/19 22:44:22 1269656 775ae813 [INFO Client 5772] [SCENE] Set Source [(unknown)]'), null);
});

test('a chat message that imitates a level-up is not a level-up', () => {
  assert.equal(parseLogLine('2026/12/19 22:50:08 1615734 3ef23181 [INFO Client 5772] #Bob: Foo (Duelist) is now level 99'), null);
  assert.equal(parseLogLine('2026/12/19 22:50:08 1615734 3ef23181 [INFO Client 5772] @From Bob: : Foo (Duelist) is now level 99'), null);
});

test('class names with spaces and a trailing carriage return are handled', () => {
  const e = parseLogLine('2026/12/14 11:42:16 15739140 3ef23181 [INFO Client 4704] : Abc_Def (Master at Arms) is now level 67\r');
  assert.equal(e.cls, 'Master at Arms');
  assert.equal(e.level, 67);
});

test('empty, garbage and non-string input give null', () => {
  assert.equal(parseLogLine(''), null);
  assert.equal(parseLogLine('!!! not a log line'), null);
  assert.equal(parseLogLine(undefined), null);
});

test('reads why the game refused a currency item', () => {
  const e = parseLogLine('2026/12/19 23:21:47 3514921 3ef23181 [INFO Client 5772] : Failed to apply item: Target is not Magic.');
  assert.deepEqual(e, { type: 'fail', reason: 'Target is not Magic', time: '2026/12/19 23:21:47' });
});
