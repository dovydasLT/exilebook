import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, appendFileSync, readFileSync, mkdirSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { findLogPath, readTailLines, tailFile } from '../src/main/logtail.mjs';
import { createStore } from '../src/main/store.mjs';

const tmp = () => mkdtempSync(join(tmpdir(), 'exilebook-'));
const until = async (cond, ms = 2000) => {
  const end = Date.now() + ms;
  while (!cond() && Date.now() < end) await sleep(15);
};

test('findLogPath returns the first file that exists, or null', () => {
  const dir = tmp();
  const file = join(dir, 'Client.txt');
  writeFileSync(file, '');
  assert.equal(findLogPath([join(dir, 'nope.txt'), file]), file);
  assert.equal(findLogPath([join(dir, 'nope.txt')]), null);
  assert.equal(findLogPath([]), null);
});

test('readTailLines returns only whole lines from the end of a big file', () => {
  const file = join(tmp(), 'Client.txt');
  const lines = Array.from({ length: 500 }, (_, i) => `line number ${i}`);
  writeFileSync(file, lines.join('\r\n') + '\r\n');
  const tail = readTailLines(file, 200);
  assert.ok(tail.length > 3 && tail.length < 20);
  assert.equal(tail.at(-1), 'line number 499');
  assert.match(tail[0], /^line number \d+$/);
  assert.deepEqual(readTailLines(join(tmp(), 'missing.txt'), 200), []);
});

test('tailFile reports each appended line once and ignores what was already there', async () => {
  const file = join(tmp(), 'Client.txt');
  writeFileSync(file, 'old line\n');
  const seen = [];
  const stop = tailFile(file, (l) => seen.push(l), { pollMs: 15 });
  await sleep(40);
  appendFileSync(file, 'first\nsec');
  await sleep(60);
  appendFileSync(file, 'ond\r\nthird\n');
  await until(() => seen.length >= 3);
  stop();
  assert.deepEqual(seen, ['first', 'second', 'third']);
});

test('tailFile starts over when the file is replaced by a shorter one', async () => {
  const file = join(tmp(), 'Client.txt');
  writeFileSync(file, 'a long line that was here before the game restarted\n');
  const seen = [];
  const stop = tailFile(file, (l) => seen.push(l), { pollMs: 15 });
  await sleep(40);
  writeFileSync(file, 'fresh\n');
  await until(() => seen.length >= 1);
  stop();
  assert.deepEqual(seen, ['fresh']);
});

test('tailFile waits for a file that does not exist yet', async () => {
  const file = join(tmp(), 'Client.txt');
  const seen = [];
  const stop = tailFile(file, (l) => seen.push(l), { pollMs: 15 });
  await sleep(40);
  writeFileSync(file, 'hello\n');
  await until(() => seen.length >= 1);
  stop();
  assert.deepEqual(seen, ['hello']);
});

test('store saves, lists and deletes builds', () => {
  const store = createStore(tmp());
  store.saveBuild({ id: 'duelist-1', name: 'A', class: 'Duelist' });
  store.saveBuild({ id: 'shadow-1', name: 'B', class: 'Shadow' });
  store.saveBuild({ id: 'duelist-1', name: 'A2', class: 'Duelist' });
  const { builds, errors } = store.listBuilds();
  assert.deepEqual(builds.map((b) => [b.id, b.name]).sort(), [['duelist-1', 'A2'], ['shadow-1', 'B']]);
  assert.deepEqual(errors, []);
  store.deleteBuild('duelist-1');
  assert.deepEqual(store.listBuilds().builds.map((b) => b.id), ['shadow-1']);
});

test('store reports a corrupt build file instead of throwing', () => {
  const dir = tmp();
  const store = createStore(dir);
  store.saveBuild({ id: 'ok', name: 'Fine', class: 'Duelist' });
  writeFileSync(join(dir, 'builds', 'broken.json'), '{ "id": "broken", ');
  writeFileSync(join(dir, 'builds', 'list.json'), '[1,2,3]');
  const { builds, errors } = store.listBuilds();
  assert.deepEqual(builds.map((b) => b.id), ['ok']);
  assert.deepEqual(errors.map((e) => e.file).sort(), ['broken.json', 'list.json']);
});

test('store refuses a build id that would escape the builds folder', () => {
  const dir = tmp();
  const store = createStore(dir);
  store.saveBuild({ id: '../../evil', name: 'x', class: 'Duelist' });
  assert.ok(!existsSync(join(dir, '..', 'evil.json')));
  assert.equal(store.listBuilds().builds.length, 1);
});

test('settings merge with defaults and survive a corrupt settings file', () => {
  const dir = tmp();
  const store = createStore(dir);
  assert.equal(store.getSettings().hotkeys.toggleOverlay, 'Alt+B');
  store.setSettings({ logPath: 'X:/Client.txt', hotkeys: { toggleOverlay: 'F9' } });
  const again = createStore(dir).getSettings();
  assert.equal(again.logPath, 'X:/Client.txt');
  assert.equal(again.hotkeys.toggleOverlay, 'F9');
  assert.equal(again.hotkeys.nextPassive, 'Alt+N');
  writeFileSync(join(dir, 'settings.json'), 'not json');
  assert.equal(createStore(dir).getSettings().hotkeys.toggleOverlay, 'Alt+B');
});

test('seedBuilds copies shipped builds once and never overwrites the player\'s edits', () => {
  const shipped = tmp();
  writeFileSync(join(shipped, 'duelist-starter.json'), JSON.stringify({ id: 'duelist-starter', name: 'Shipped', class: 'Duelist', revision: 1 }));
  const dir = tmp();
  const store = createStore(dir);
  store.seedBuilds(shipped);
  assert.equal(store.listBuilds().builds[0].name, 'Shipped');
  store.saveBuild({ id: 'duelist-starter', name: 'Mine', class: 'Duelist', revision: 1, edited: true });
  store.seedBuilds(shipped);
  assert.equal(store.listBuilds().builds[0].name, 'Mine');
});

test('seedBuilds updates an unedited shipped build when a newer revision ships', () => {
  const shipped = tmp();
  const dir = tmp();
  const store = createStore(dir);
  writeFileSync(join(shipped, 'b.json'), JSON.stringify({ id: 'b', name: 'v1', class: 'Duelist', revision: 1 }));
  store.seedBuilds(shipped);
  writeFileSync(join(shipped, 'b.json'), JSON.stringify({ id: 'b', name: 'v2', class: 'Duelist', revision: 2 }));
  store.seedBuilds(shipped);
  assert.equal(store.listBuilds().builds[0].name, 'v2');
});
