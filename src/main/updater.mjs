// The updater: asks GitHub for the latest release, downloads the installer, checks it against GitHub's checksum, runs it.
// It never installs a file whose checksum it could not check.

import { createHash } from 'node:crypto';
import { createWriteStream, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { pickRelease } from '../core/update.mjs';

/**
 * @param {object} o
 * @param {string} o.repo  "owner/name" on GitHub; empty = no update source
 * @param {string} o.current  running version
 * @param {string} o.dir  where the installer is saved
 * @param {boolean} [o.portable]  the portable .exe cannot replace itself: it only tells the player
 * @param {(state: object) => void} [o.onChange]
 * @param {(file: string) => void} o.run  start the installer and quit
 * @param {typeof fetch} [o.fetchImpl]
 */
export function createUpdater({ repo, current, dir, portable = false, onChange = () => {}, run, fetchImpl = fetch }) {
  // status: off | idle | checking | none | found | downloading | ready | error
  let state = { status: repo ? 'idle' : 'off', current, version: null, notes: '', page: null, pct: 0, error: null, portable, canInstall: false };
  let found = null;
  let busy = false;
  const set = (patch) => { state = { ...state, ...patch }; onChange(state); return state; };
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'Exilebook' };

  async function check() {
    if (!repo || busy) return state;
    busy = true;
    set({ status: 'checking', error: null });
    try {
      const res = await fetchImpl(`https://api.github.com/repos/${repo}/releases/latest`, { headers });
      if (res.status === 404) return set({ status: 'none' }); // no release published yet
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      found = pickRelease(await res.json(), current);
      if (!found) return set({ status: 'none', version: null });
      return set({ status: 'found', version: found.version, notes: found.notes, page: found.page, canInstall: Boolean(found.url && found.sha256 && !portable) });
    } catch (e) {
      return set({ status: 'error', error: 'network' });
    } finally { busy = false; }
  }

  async function install() {
    if (!found || !state.canInstall || busy) return state;
    busy = true;
    const file = join(dir, `Exilebook-Setup-${found.version}.exe`);
    try {
      mkdirSync(dir, { recursive: true });
      set({ status: 'downloading', pct: 0, error: null });
      const res = await fetchImpl(found.url, { headers: { 'User-Agent': headers['User-Agent'] } });
      if (!res.ok || !res.body) throw new Error('network');
      const hash = createHash('sha256');
      const out = createWriteStream(file);
      let got = 0;
      let shown = 0;
      for await (const chunk of res.body) {
        hash.update(chunk);
        got += chunk.length;
        if (!out.write(chunk)) await new Promise((r) => out.once('drain', r));
        const pct = found.size ? Math.min(99, Math.floor((got / found.size) * 100)) : 0;
        if (pct >= shown + 2) { shown = pct; set({ pct }); }
      }
      await new Promise((ok, fail) => { out.on('error', fail); out.end(ok); });
      if (hash.digest('hex') !== found.sha256) { rmSync(file, { force: true }); throw new Error('checksum'); }
      set({ status: 'ready', pct: 100 });
      run(file);
    } catch (e) {
      set({ status: 'error', error: e.message === 'checksum' ? 'checksum' : 'network' });
    } finally { busy = false; }
    return state;
  }

  return { check, install, get state() { return state; } };
}
