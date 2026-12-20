// Builds and settings as plain JSON files in one folder the player can open and back up.

import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const DEFAULT_SETTINGS = {
  logPath: null, // null = find automatically
  hotkeys: {
    toggleOverlay: 'Alt+B',
    nextPassive: 'Alt+N',
    prevPassive: 'Alt+Shift+N',
    toggleMouse: 'Alt+M',
    wearItem: 'Alt+E',
  },
  overlay: { visible: true, corner: 'top-left', scale: 1, opacity: 0.92 },
  characters: {}, // name -> { cls, level, buildId, taken, questPoints, doneRewards, lootDone, loadout, deaths, gems, ascDone, visited }
  activeCharacter: null,
  lang: 'lt',
  itemCheck: true, // look at the clipboard for item text the game copied
  logAt: null, // time of the last log line already counted; null = read the whole log again
  logWho: null, // who that line belonged to
  seenFullscreenHint: false,
};

const fileId = (id) => String(id ?? '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 80) || 'build';

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

function writeJson(path, value) {
  const tmp = `${path}.tmp`;
  writeFileSync(tmp, JSON.stringify(value, null, 2));
  renameSync(tmp, path); // never leave a half-written file behind
}

/** @param {string} dir folder that holds builds/ and settings.json */
export function createStore(dir) {
  const buildsDir = join(dir, 'builds');
  const settingsPath = join(dir, 'settings.json');
  mkdirSync(buildsDir, { recursive: true });

  const getSettings = () => {
    let saved = {};
    try {
      const v = readJson(settingsPath);
      if (v && typeof v === 'object' && !Array.isArray(v)) saved = v;
    } catch {
      // missing or corrupt: fall back to defaults
    }
    return {
      ...DEFAULT_SETTINGS,
      ...saved,
      hotkeys: { ...DEFAULT_SETTINGS.hotkeys, ...saved.hotkeys },
      overlay: { ...DEFAULT_SETTINGS.overlay, ...saved.overlay },
      characters: { ...saved.characters },
    };
  };

  const listBuilds = () => {
    const builds = [];
    const errors = [];
    for (const file of readdirSync(buildsDir).filter((f) => f.endsWith('.json')).sort()) {
      try {
        const b = readJson(join(buildsDir, file));
        if (!b || typeof b !== 'object' || Array.isArray(b) || !b.id) throw new Error('ne build\'o failas');
        builds.push(b);
      } catch (e) {
        errors.push({ file, message: String(e.message ?? e) });
      }
    }
    return { builds, errors };
  };

  const saveBuild = (build) => {
    const id = fileId(build.id);
    writeJson(join(buildsDir, `${id}.json`), { ...build, id });
    return id;
  };

  return {
    dir,
    buildsDir,
    getSettings,
    setSettings(patch) {
      const cur = getSettings();
      const next = {
        ...cur,
        ...patch,
        hotkeys: { ...cur.hotkeys, ...patch.hotkeys },
        overlay: { ...cur.overlay, ...patch.overlay },
        characters: { ...cur.characters, ...patch.characters },
      };
      writeJson(settingsPath, next);
      return next;
    },
    removeCharacter(name) {
      const cur = getSettings();
      const { [name]: _, ...characters } = cur.characters;
      writeJson(settingsPath, { ...cur, characters, activeCharacter: cur.activeCharacter === name ? Object.keys(characters)[0] ?? null : cur.activeCharacter });
    },
    listBuilds,
    saveBuild,
    deleteBuild(id) {
      rmSync(join(buildsDir, `${fileId(id)}.json`), { force: true });
    },
    /**
     * Copy shipped builds into the player's folder. A build the player edited is never replaced;
     * an untouched one is updated when a newer revision ships.
     */
    seedBuilds(shippedDir) {
      if (!existsSync(shippedDir)) return;
      const mine = new Map(listBuilds().builds.map((b) => [b.id, b]));
      for (const file of readdirSync(shippedDir).filter((f) => f.endsWith('.json'))) {
        let shipped;
        try { shipped = readJson(join(shippedDir, file)); } catch { continue; }
        const have = mine.get(shipped.id);
        if (!have || (!have.edited && (shipped.revision ?? 0) > (have.revision ?? 0))) saveBuild(shipped);
      }
    },
  };
}
