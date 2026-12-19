// Electron main process: windows, hotkeys and file I/O. All decisions live in src/core.

import { app, BrowserWindow, clipboard, dialog, globalShortcut, ipcMain, Menu, screen, shell } from 'electron';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseLogLine } from '../core/logparse.mjs';
import { applyEvent, emptyPlayer, replay, updateCharacter } from '../core/player.mjs';
import { noteVisit } from '../core/progress.mjs';
import { findLogPath, readTailLines, tailFile } from './logtail.mjs';
import { createStore } from './store.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const UI = join(ROOT, 'src', 'ui');

const readData = (name, fallback) => {
  try {
    return JSON.parse(readFileSync(join(ROOT, 'data', `${name}.json`), 'utf8'));
  } catch {
    return fallback;
  }
};

let store;
let data;
let mainWin = null;
let overlayWin = null;
let stopTail = () => {};

/** Everything the windows need to know; rebuilt and pushed on every change. */
const live = {
  player: emptyPlayer(),
  logPath: null,
  logFound: false,
  overlayVisible: true,
  overlayMouse: false,
  hotkeyErrors: [],
  syncedAt: null, // when the last line of the game log was read
};

function snapshot() {
  const s = store.getSettings();
  const active = s.activeCharacter && s.characters[s.activeCharacter] ? s.activeCharacter : null;
  return {
    ...live,
    activeCharacter: active,
    characters: s.characters,
    hotkeys: s.hotkeys,
    overlay: s.overlay,
    seenFullscreenHint: s.seenFullscreenHint,
    buildsDir: store.buildsDir,
  };
}

function broadcast(channel = 'state', payload = snapshot()) {
  for (const w of [mainWin, overlayWin]) if (w && !w.isDestroyed()) w.webContents.send(channel, payload);
}

function onLogEvent(event, { activate = true } = {}) {
  live.player = applyEvent(live.player, event);
  live.syncedAt = Date.now();
  const s = store.getSettings();
  if (event.type === 'area') {
    // The log does not say who entered a zone: it is whoever levelled last, else the character picked in the app.
    const name = live.player.name ?? s.activeCharacter;
    const c = s.characters[name];
    const seen = c && noteVisit(c, event.code, data.areas);
    if (seen && seen !== c) store.setSettings({ characters: { [name]: seen } });
    return;
  }
  if (event.type !== 'level') return;
  const next = updateCharacter(s.characters[event.name], { cls: event.cls, level: event.level });
  const patch = { characters: { [event.name]: next } };
  if (activate) patch.activeCharacter = event.name; // a live level-up is certainly the character being played
  store.setSettings(patch);
}

function startLog() {
  stopTail();
  const s = store.getSettings();
  live.logPath = process.env.EXILEBOOK_LOG || s.logPath || findLogPath();
  live.logFound = Boolean(live.logPath && existsSync(live.logPath));
  live.player = emptyPlayer();
  if (!live.logFound) return;

  const events = readTailLines(live.logPath).map(parseLogLine).filter(Boolean);
  const { player, seen } = replay(events);
  live.player = player;
  const characters = {};
  for (const [name, now] of Object.entries(seen)) characters[name] = updateCharacter(s.characters[name], now);
  // Zones walked before the app was opened; lines before the first level-up belong to nobody we can name.
  let walker = null;
  for (const e of events) {
    if (e.type === 'level') walker = e.name;
    else if (e.type === 'area' && walker && characters[walker]) characters[walker] = noteVisit(characters[walker], e.code, data.areas);
  }
  live.syncedAt = Date.now();
  const patch = { characters };
  if (!s.activeCharacter || !({ ...s.characters, ...characters })[s.activeCharacter]) patch.activeCharacter = player.name;
  store.setSettings(patch);

  stopTail = tailFile(live.logPath, (line) => {
    const event = parseLogLine(line);
    if (!event) return;
    onLogEvent(event);
    broadcast();
  });
}

function registerHotkeys() {
  globalShortcut.unregisterAll();
  live.hotkeyErrors = [];
  const { hotkeys } = store.getSettings();
  const actions = {
    toggleOverlay: () => setOverlayVisible(!live.overlayVisible),
    nextPassive: () => movePassive(1),
    prevPassive: () => movePassive(-1),
    toggleMouse: () => setOverlayMouse(!live.overlayMouse),
  };
  for (const [name, run] of Object.entries(actions)) {
    const key = hotkeys[name];
    if (!key) continue;
    let ok = false;
    try { ok = globalShortcut.register(key, run); } catch { ok = false; }
    if (!ok) live.hotkeyErrors.push(key);
  }
}

function movePassive(delta) {
  const s = store.getSettings();
  const c = s.characters[s.activeCharacter];
  if (!c) return;
  store.setSettings({ characters: { [s.activeCharacter]: { ...c, passiveIndex: Math.max(0, c.passiveIndex + delta) } } });
  broadcast();
}

function setOverlayVisible(visible) {
  live.overlayVisible = visible;
  store.setSettings({ overlay: { visible } });
  if (overlayWin && !overlayWin.isDestroyed()) {
    if (visible) overlayWin.showInactive(); else overlayWin.hide();
  }
  if (!visible && live.overlayMouse) setOverlayMouse(false);
  broadcast();
}

function setOverlayMouse(on) {
  live.overlayMouse = on;
  if (overlayWin && !overlayWin.isDestroyed()) {
    overlayWin.setIgnoreMouseEvents(!on, { forward: true });
    overlayWin.setFocusable(on);
    if (!on) overlayWin.blur();
  }
  broadcast();
}

// The overlay is never focused, so it must keep drawing while the game has the keyboard.
const webPreferences = { preload: join(ROOT, 'src', 'main', 'preload.cjs'), contextIsolation: true, sandbox: true, nodeIntegration: false, backgroundThrottling: false };

function createMainWindow() {
  mainWin = new BrowserWindow({
    width: 1540, height: 900, minWidth: 1100, minHeight: 700,
    backgroundColor: '#100f0e', title: 'Exilebook', show: false, webPreferences,
  });
  mainWin.loadFile(join(UI, 'index.html'));
  mainWin.once('ready-to-show', () => mainWin.show());
  mainWin.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  mainWin.on('closed', () => { mainWin = null; app.quit(); });
}

function createOverlayWindow() {
  const { bounds } = screen.getPrimaryDisplay();
  overlayWin = new BrowserWindow({
    ...bounds,
    transparent: true, frame: false, resizable: false, movable: false, minimizable: false, maximizable: false,
    skipTaskbar: true, focusable: false, hasShadow: false, show: false, fullscreenable: false, webPreferences,
  });
  overlayWin.setAlwaysOnTop(true, 'screen-saver');
  overlayWin.setIgnoreMouseEvents(true, { forward: true });
  overlayWin.setVisibleOnAllWorkspaces?.(true);
  overlayWin.loadFile(join(UI, 'overlay.html'));
  overlayWin.once('ready-to-show', () => { if (live.overlayVisible) overlayWin.showInactive(); });
  overlayWin.on('closed', () => { overlayWin = null; });
}

function registerIpc() {
  const handle = (name, fn) => ipcMain.handle(name, (_e, ...args) => fn(...args));
  handle('data', () => data);
  handle('state:get', () => snapshot());
  handle('builds:list', () => store.listBuilds());
  handle('builds:save', (build) => {
    store.saveBuild({ ...build, edited: true });
    broadcast('builds');
    return store.listBuilds();
  });
  handle('builds:delete', (id) => {
    store.deleteBuild(id);
    broadcast('builds');
    return store.listBuilds();
  });
  handle('builds:openFolder', () => shell.openPath(store.buildsDir));
  handle('character:activate', (name) => { store.setSettings({ activeCharacter: name }); broadcast(); });
  handle('character:patch', (name, patch) => {
    const c = store.getSettings().characters[name];
    if (!c) return;
    const clean = {};
    if (typeof patch.buildId === 'string' || patch.buildId === null) clean.buildId = patch.buildId;
    if (Number.isInteger(patch.passiveIndex)) clean.passiveIndex = Math.max(0, patch.passiveIndex);
    if (Number.isInteger(patch.level)) clean.level = Math.min(100, Math.max(1, patch.level));
    if (Array.isArray(patch.doneRewards)) clean.doneRewards = patch.doneRewards.map(String);
    if (Array.isArray(patch.gems)) clean.gems = [...new Set(patch.gems.map(String))].slice(0, 400);
    if (Number.isInteger(patch.ascDone)) clean.ascDone = Math.min(8, Math.max(0, patch.ascDone));
    store.setSettings({ characters: { [name]: { ...c, ...clean } } });
    broadcast();
  });
  handle('character:add', (name, cls) => {
    const clean = String(name ?? '').trim().slice(0, 40);
    if (!clean || !data.tree.classes.some((c) => c.name === cls)) return;
    store.setSettings({ characters: { [clean]: updateCharacter(undefined, { cls, level: 1 }) }, activeCharacter: clean });
    broadcast();
  });
  handle('settings:patch', (patch) => {
    const allowed = {};
    if (patch.hotkeys) allowed.hotkeys = patch.hotkeys;
    if (patch.overlay) allowed.overlay = patch.overlay;
    if ('seenFullscreenHint' in patch) allowed.seenFullscreenHint = Boolean(patch.seenFullscreenHint);
    store.setSettings(allowed);
    if (patch.hotkeys) registerHotkeys();
    broadcast();
  });
  handle('log:choose', async () => {
    const r = await dialog.showOpenDialog(mainWin, {
      title: 'Parink Path of Exile 2 failą logs\\Client.txt',
      properties: ['openFile'], filters: [{ name: 'Client.txt', extensions: ['txt'] }],
    });
    if (r.canceled || !r.filePaths[0]) return;
    store.setSettings({ logPath: r.filePaths[0] });
    startLog();
    broadcast();
  });
  handle('log:auto', () => { store.setSettings({ logPath: null }); startLog(); broadcast(); });
  handle('overlay:setVisible', (v) => setOverlayVisible(Boolean(v)));
  handle('overlay:setMouse', (v) => setOverlayMouse(Boolean(v)));
  handle('clipboard:write', (text) => clipboard.writeText(String(text)));
  handle('clipboard:read', () => clipboard.readText());
}

/** Developer aid: EXILEBOOK_SHOT_DIR=folder saves a picture of both windows a moment after start. */
async function devScreenshots() {
  const dir = process.env.EXILEBOOK_SHOT_DIR;
  if (!dir) return;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const shoot = async (name, win) => {
    if (!win || win.isDestroyed()) return;
    const image = await win.webContents.capturePage();
    writeFileSync(join(dir, `${name}.png`), image.toPNG());
  };
  await wait(Number(process.env.EXILEBOOK_SHOT_DELAY ?? 2500));
  await shoot('main', mainWin);
  await shoot('overlay', overlayWin);
  // EXILEBOOK_SHOT_STEPS=[{"name":"tree","js":"…","win":"main"}]: run a script in a window, then take a picture.
  let steps = [];
  try { steps = JSON.parse(process.env.EXILEBOOK_SHOT_STEPS ?? '[]'); } catch { steps = []; }
  for (const step of steps) {
    const win = step.win === 'overlay' ? overlayWin : mainWin;
    try { await win.webContents.executeJavaScript(step.js, true); } catch (e) { console.error(`step ${step.name}: ${e.message}`); }
    await wait(step.wait ?? 700);
    await shoot(step.name, win);
  }
  if (process.env.EXILEBOOK_SHOT_QUIT) app.quit();
}

// Pictures for checking the UI must not come out stale when another window covers ours.
if (process.env.EXILEBOOK_SHOT_DIR) app.commandLine.appendSwitch('disable-features', 'CalculateNativeWinOcclusion');

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWin) { if (mainWin.isMinimized()) mainWin.restore(); mainWin.focus(); }
  });
  app.whenReady().then(() => {
    if (!process.env.EXILEBOOK_DEV) Menu.setApplicationMenu(null);
    store = createStore(process.env.EXILEBOOK_DIR || app.getPath('userData'));
    store.seedBuilds(join(ROOT, 'builds'));
    data = {
      tree: readData('tree', { version: '?', classes: [], overrides: {}, nodes: {}, bounds: { minX: 0, minY: 0, maxX: 0, maxY: 0 } }),
      gems: readData('gems', []),
      areas: readData('areas', {}),
      campaign: readData('campaign', { acts: [], rewards: [], steps: [] }),
      art: readData('art', { tree: null, gems: {}, items: {} }),
    };
    live.overlayVisible = store.getSettings().overlay.visible !== false;
    startLog();
    registerIpc();
    registerHotkeys();
    createMainWindow();
    createOverlayWindow();
    if (process.env.EXILEBOOK_DEV) {
      for (const [name, win] of [['main', mainWin], ['overlay', overlayWin]]) {
        win.webContents.on('console-message', (_e, level, message, line, source) => {
          if (level >= 2) console.error(`[${name}] ${message} (${source}:${line})`);
        });
        win.webContents.on('did-fail-load', (_e, code, text, url) => console.error(`[${name}] load failed ${code} ${text} ${url}`));
      }
    }
    devScreenshots();
  });
  app.on('will-quit', () => { globalShortcut.unregisterAll(); stopTail(); });
  app.on('window-all-closed', () => app.quit());
}
