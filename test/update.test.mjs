import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { newerThan, pickRelease } from '../src/core/update.mjs';
import { createUpdater } from '../src/main/updater.mjs';

const BYTES = Buffer.from('this stands in for the installer');
const SHA = createHash('sha256').update(BYTES).digest('hex');
const URL_OK = 'https://github.com/someone/exilebook/releases/download/v0.9.0/Exilebook-Setup.exe';
const release = (over = {}) => ({ tag_name: 'v0.9.0', html_url: 'https://github.com/someone/exilebook/releases/tag/v0.9.0', body: 'New things',
  assets: [{ name: 'Exilebook-Setup.exe', size: BYTES.length, digest: `sha256:${SHA}`, browser_download_url: URL_OK }], ...over });

test('versions compare by number, not by letter', () => {
  assert.ok(newerThan('v0.10.0', '0.9.3'));
  assert.ok(newerThan('1.0', '0.99.99'));
  assert.ok(!newerThan('0.8.0', '0.8.0'));
  assert.ok(!newerThan('0.7.9', '0.8.0'));
});

test('a release is an update only when it is newer, public and carries the installer from GitHub', () => {
  assert.equal(pickRelease(release(), '0.9.0'), null);
  assert.equal(pickRelease(release({ prerelease: true }), '0.8.0'), null);
  assert.deepEqual(pickRelease(release(), '0.8.0'), { version: '0.9.0', url: URL_OK, size: BYTES.length, sha256: SHA, page: release().html_url, notes: 'New things' });
  const elsewhere = release({ assets: [{ name: 'Exilebook-Setup.exe', size: 1, digest: `sha256:${SHA}`, browser_download_url: 'https://evil.example/Exilebook-Setup.exe' }] });
  assert.equal(pickRelease(elsewhere, '0.8.0').url, null);
  assert.equal(pickRelease(release({ assets: [{ ...release().assets[0], digest: null }] }), '0.8.0').sha256, null);
});

const net = (rel, body = BYTES) => async (url) => (String(url).startsWith('https://api.github.com/')
  ? new Response(JSON.stringify(rel), { status: rel ? 200 : 404 })
  : new Response(body, { status: 200 }));
const make = (over = {}) => {
  const ran = [];
  const dir = mkdtempSync(join(tmpdir(), 'eb-upd-'));
  const up = createUpdater({ repo: 'someone/exilebook', current: '0.8.0', dir, run: (f) => ran.push(f), fetchImpl: net(release()), ...over });
  return { up, ran, dir };
};

test('finds the update, downloads it, checks it and runs it', async () => {
  const { up, ran } = make();
  assert.equal((await up.check()).status, 'found');
  assert.equal(up.state.canInstall, true);
  assert.equal((await up.install()).status, 'ready');
  assert.equal(ran.length, 1);
  assert.deepEqual(readFileSync(ran[0]), BYTES);
});

test('a file that does not match the checksum is deleted and never run', async () => {
  const { up, ran, dir } = make({ fetchImpl: net(release(), Buffer.from('tampered')) });
  await up.check();
  const s = await up.install();
  assert.deepEqual([s.status, s.error, ran.length], ['error', 'checksum', 0]);
  assert.ok(!existsSync(join(dir, 'Exilebook-Setup-0.9.0.exe')));
});

test('no checksum, the portable app, no release, no source: nothing is installed', async () => {
  const noSum = make({ fetchImpl: net(release({ assets: [{ ...release().assets[0], digest: undefined }] })) });
  assert.deepEqual([(await noSum.up.check()).status, noSum.up.state.canInstall], ['found', false]);
  await noSum.up.install();
  assert.equal(noSum.ran.length, 0);
  const portable = make({ portable: true });
  assert.equal((await portable.up.check()).canInstall, false);
  assert.equal((await make({ fetchImpl: net(null) }).up.check()).status, 'none');
  assert.equal((await make({ repo: '' }).up.check()).status, 'off');
  assert.equal((await make({ fetchImpl: async () => { throw new Error('offline'); } }).up.check()).status, 'error');
});
