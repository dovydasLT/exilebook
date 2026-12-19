// Finding and following the game's log file. Reading only – the file is never written to.

import { closeSync, existsSync, fstatSync, openSync, readFileSync, readSync, statSync } from 'node:fs';
import { join } from 'node:path';

const GAME_DIR = join('steamapps', 'common', 'Path of Exile 2');

/** Likely places for logs/Client.txt: every Steam library, then the standalone client. */
export function defaultLogCandidates(env = process.env) {
  const out = [];
  const pf86 = env['ProgramFiles(x86)'] ?? 'C:/Program Files (x86)';
  const steamRoots = [join(pf86, 'Steam'), join(env.ProgramFiles ?? 'C:/Program Files', 'Steam')];
  for (const root of steamRoots) {
    out.push(join(root, GAME_DIR, 'logs', 'Client.txt'));
    try {
      const vdf = readFileSync(join(root, 'steamapps', 'libraryfolders.vdf'), 'utf8');
      for (const m of vdf.matchAll(/"path"\s+"([^"]+)"/g)) {
        out.push(join(m[1].replace(/\\\\/g, '\\'), GAME_DIR, 'logs', 'Client.txt'));
      }
    } catch {
      // no Steam here
    }
  }
  out.push(join(pf86, 'Grinding Gear Games', 'Path of Exile 2', 'logs', 'Client.txt'));
  return [...new Set(out)];
}

/** @returns {string|null} the first candidate that exists */
export function findLogPath(candidates = defaultLogCandidates()) {
  for (const p of candidates) {
    try {
      if (p && existsSync(p) && statSync(p).isFile()) return p;
    } catch {
      // unreadable drive – try the next one
    }
  }
  return null;
}

function readRange(path, from, to) {
  const fd = openSync(path, 'r');
  try {
    const buf = Buffer.alloc(to - from);
    let got = 0;
    while (got < buf.length) {
      const n = readSync(fd, buf, got, buf.length - got, from + got);
      if (n <= 0) break;
      got += n;
    }
    return buf.subarray(0, got).toString('utf8');
  } finally {
    closeSync(fd);
  }
}

/**
 * Whole lines from the last `maxBytes` of a file (the log can be hundreds of MB).
 * @returns {string[]} [] when the file cannot be read
 */
export function readTailLines(path, maxBytes = 2_000_000) {
  try {
    const size = statSync(path).size;
    const from = Math.max(0, size - maxBytes);
    const lines = readRange(path, from, size).split(/\r?\n/);
    if (from > 0) lines.shift(); // first piece is probably cut in the middle
    if (lines.at(-1) === '') lines.pop();
    return lines;
  } catch {
    return [];
  }
}

/**
 * Call `onLine` for every line appended to `path` from now on.
 * Survives the file not existing yet and being replaced by a shorter one.
 * @param {string} path
 * @param {(line: string) => void} onLine
 * @param {{pollMs?: number}} [opts]
 * @returns {() => void} stop
 */
export function tailFile(path, onLine, { pollMs = 500 } = {}) {
  let pos = null; // null = file not seen yet
  let rest = '';
  const sizeNow = () => {
    try {
      const fd = openSync(path, 'r');
      try { return fstatSync(fd).size; } finally { closeSync(fd); }
    } catch {
      return null;
    }
  };
  const first = sizeNow();
  if (first !== null) pos = first; // skip what is already there

  const tick = () => {
    const size = sizeNow();
    if (size === null) { pos = null; rest = ''; return; }
    if (pos === null || size < pos) { pos = 0; rest = ''; } // new or replaced file: read it from the top
    if (size === pos) return;
    let chunk;
    try {
      chunk = readRange(path, pos, size);
    } catch {
      return;
    }
    pos = size;
    const parts = (rest + chunk).split('\n');
    rest = parts.pop();
    for (const p of parts) onLine(p.replace(/\r$/, ''));
  };
  const timer = setInterval(tick, pollMs);
  timer.unref?.();
  return () => clearInterval(timer);
}
