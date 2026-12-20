// Electron main process: windows, hotkeys and file I/O. All decisions live in src/core.

import { app, BrowserWindow, clipboard, dialog, globalShortcut, ipcMain, Menu, screen, shell } from 'electron';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseLogLine } from '../core/logparse.mjs';
import { applyEvent, emptyPlayer, pickBuildId, replay, stepTaken } from '../core/player.mjs';
import { freshCharacter, mergeFromLog, passiveKeys, reassign, startTracking, trackEvent } from '../core/track.mjs';
import { fitToCharacter } from '../core/planner.mjs';
import { isItemText, parseItem, wearItem, weaponSets } from '../core/items.mjs';
import { makeFilter } from '../core/filter.mjs';
import { exportedFile, toGameBuilds } from '../core/gamebuild.mjs';
import { unzip } from './unzip.mjs';
import { localise } from '../core/i18n.mjs';
import { normaliseBuild, stageForLevel } from '../core/build.mjs';
import { setLang, t } from '../core/i18n.mjs';
import { findLogPath, readTailLines, tailFile } from './logtail.mjs';
import { createStore } from './store.mjs';
import { createUpdater } from './updater.mjs';
import { spawn } from 'node:child_process';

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
let tracking = startTracking(); // who the log lines belong to
let logContext = null;

/** Everything the windows need to know; rebuilt and pushed on every change. */
const live = {
  player: emptyPlayer(),
  logPath: null,
  logFound: false,
  overlayVisible: true,
  overlayMouse: false,
  hotkeyErrors: [],
  syncedAt: null, // when the last line of the game log was read
  item: null, // {text, at} – the item the player last copied in the game
  scanning: false, // true while every copied item is saved as worn
  tip: null, // {reason, at} – why the game just refused a currency item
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
    lang: s.lang,
    itemCheck: s.itemCheck !== false,
    autoUpdate: s.autoUpdate !== false,
    seenFullscreenHint: s.seenFullscreenHint,
    buildsDir: store.buildsDir,
  };
}

function broadcast(channel = 'state', payload = snapshot()) {
  for (const w of [mainWin, overlayWin]) if (w && !w.isDestroyed()) w.webContents.send(channel, payload);
}

const WHOLE_LOG = 80_000_000; // bytes; a busy league stays well under this

const logEvents = (bytes) => readTailLines(live.logPath, bytes).map(parseLogLine).filter(Boolean);

/** Put tracked progress on disk. Characters are always re-read first, so a tick made in a window is never lost. */
function saveTracking(event, extra = {}) {
  store.setSettings({ characters: tracking.characters, logAt: event?.time ?? store.getSettings().logAt, logWho: tracking.who, ...extra });
}

let tipTimer = null;

function onLogEvent(event) {
  if (event.type === 'fail') {
    // The game refused a currency item: say why, for a short while.
    live.tip = { reason: event.reason, at: Date.now() };
    clearTimeout(tipTimer);
    tipTimer = setTimeout(() => { live.tip = null; broadcast(); }, ITEM_SHOWN_MS);
    return;
  }
  live.player = applyEvent(live.player, event);
  live.syncedAt = Date.now();
  tracking = trackEvent({ ...tracking, characters: store.getSettings().characters }, event, logContext);
  // A live level-up is certainly the character being played.
  saveTracking(event, event.type === 'level' ? { activeCharacter: event.name } : {});
}

function startLog() {
  stopTail();
  const s = store.getSettings();
  live.logPath = process.env.EXILEBOOK_LOG || s.logPath || findLogPath();
  live.logFound = Boolean(live.logPath && existsSync(live.logPath));
  live.player = emptyPlayer();
  if (!live.logFound) return;

  const events = logEvents(WHOLE_LOG);
  live.player = replay(events);
  if (s.logAt) {
    // Only what happened while the app was closed; everything before is already counted (and maybe corrected by hand).
    const before = events.filter((e) => e.time <= s.logAt);
    tracking = startTracking(s.characters, { who: s.logWho, areaCode: replay(before).areaCode });
    tracking = events.filter((e) => e.time > s.logAt).reduce((st, e) => trackEvent(st, e, logContext), tracking);
  } else {
    tracking = events.reduce((st, e) => trackEvent(st, e, logContext), startTracking());
    const characters = {};
    for (const [name, fresh] of Object.entries(tracking.characters)) characters[name] = mergeFromLog(s.characters[name], fresh);
    tracking = { ...tracking, characters: { ...s.characters, ...characters } };
  }
  live.syncedAt = Date.now();
  const active = s.activeCharacter && tracking.characters[s.activeCharacter] && s.logAt ? s.activeCharacter : live.player.name;
  saveTracking(events.at(-1), { activeCharacter: active ?? s.activeCharacter });

  stopTail = tailFile(live.logPath, (line) => {
    const event = parseLogLine(line);
    if (!event) return;
    onLogEvent(event);
    broadcast();
  });
}

/** Undo every hand-made change to one character's points: take them from the log again. */
function rereadPoints(name) {
  const c = store.getSettings().characters[name];
  if (!c || !live.logFound) return false;
  const fresh = logEvents(WHOLE_LOG).reduce((st, e) => trackEvent(st, e, logContext), startTracking()).characters[name];
  if (!fresh || fresh.cls !== c.cls) return false;
  patchOne(name, { taken: fresh.taken, questPoints: fresh.questPoints, ascDone: fresh.ascDone });
  return true;
}

function patchOne(name, patch) {
  const c = store.getSettings().characters[name];
  if (c) store.setSettings({ characters: { [name]: { ...c, ...patch } } });
  broadcast();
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
    wearItem: () => wearCopied(),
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
  const { builds } = store.listBuilds();
  const build = c && fitToCharacter(builds.find((b) => b.id === pickBuildId(c, builds)), c, data.tree);
  if (build) patchOne(s.activeCharacter, { taken: stepTaken(c, build.passives ?? [], delta) });
}

const ITEM_SHOWN_MS = 25_000;
let lastClip = '';
let itemTimer = null;

/** The game puts an item's text on the clipboard when the player presses Ctrl+C over it. Nothing else is looked at. */
function onCopied(text) {
  const s = store.getSettings();
  const name = s.activeCharacter;
  if (!parseItem(text)) return;
  live.item = { text, at: Date.now() };
  if (live.scanning && s.characters[name]) patchOne(name, { loadout: wearItem(s.characters[name].loadout, parseItem(text), null, setsOf(s.characters[name])) });
  clearTimeout(itemTimer);
  itemTimer = setTimeout(() => { live.item = null; broadcast(); }, ITEM_SHOWN_MS);
  broadcast();
}

function watchClipboard() {
  lastClip = clipboard.readText();
  setInterval(() => {
    if (store.getSettings().itemCheck === false) return;
    const text = clipboard.readText();
    if (text === lastClip) return;
    lastClip = text;
    if (isItemText(text)) onCopied(text);
  }, 350).unref?.();
}

/** The weapon sets the character's build asks for at its level. */
function setsOf(c) {
  const { builds } = store.listBuilds();
  const build = builds.find((b) => b.id === pickBuildId(c, builds));
  return build ? weaponSets(stageForLevel(build, c.level ?? 1)) : [];
}

/** "I put this on": the item copied last becomes the worn one in its slot. */
function wearCopied(slot = null) {
  const s = store.getSettings();
  const c = s.characters[s.activeCharacter];
  const item = live.item && parseItem(live.item.text);
  if (!c || !item) return;
  patchOne(s.activeCharacter, { loadout: wearItem(c.loadout, item, slot, setsOf(c)) });
  live.item = { ...live.item, worn: true };
  broadcast();
}

function filterFolder() { return join(app.getPath('documents'), 'My Games', 'Path of Exile 2'); }
/** Where the game's own Build Planner looks for build files. */
function plannerFolder() { return join(filterFolder(), 'BuildPlanner'); }

/** Writes one build as planner files, one per stage, replacing the ones written for it before. */
function writePlanner(buildId) {
  const found = store.listBuilds().builds.find((b) => b.id === buildId);
  if (!found) return { ok: false };
  if (!existsSync(filterFolder())) return { ok: false, folder: filterFolder() };
  const folder = plannerFolder();
  mkdirSync(folder, { recursive: true });
  const mine = exportedFile(found.id);
  for (const f of readdirSync(folder)) if (mine.test(f)) unlinkSync(join(folder, f));
  const files = toGameBuilds(normaliseBuild(localise(found, 'en')), data);
  for (const f of files) writeFileSync(join(folder, f.fileName), JSON.stringify(f.content));
  return { ok: true, folder, count: files.length, first: files[0]?.content.name ?? '' };
}

/** The player picks planner files, or the zip a guide site gave them; returns their texts. */
async function choosePlannerFiles() {
  const r = await dialog.showOpenDialog(mainWin, {
    title: t('Parink build\'o failus (.build) arba jų zip'),
    defaultPath: existsSync(plannerFolder()) ? plannerFolder() : app.getPath('downloads'),
    properties: ['openFile', 'multiSelections'], filters: [{ name: 'Build Planner', extensions: ['build', 'zip'] }],
  });
  if (r.canceled) return null;
  const out = [];
  for (const path of r.filePaths) {
    try {
      if (statSync(path).size > 20 * 1024 * 1024) continue;
      if (/\.zip$/i.test(path)) {
        for (const f of unzip(readFileSync(path))) if (/\.build$/i.test(f.name)) out.push({ name: basename(f.name), text: f.data.toString('utf8') });
      } else out.push({ name: basename(path), text: readFileSync(path, 'utf8') });
    } catch { /* an unreadable file is simply not offered */ }
  }
  return out;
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
    backgroundColor: '#101113', title: 'Exilebook', icon: join(ROOT, 'build', 'icon.png'), show: false, webPreferences,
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
  handle('character:activate', (name) => {
    // Choosing who you play also settles whose the log lines since the last login are.
    tracking = reassign({ ...tracking, characters: store.getSettings().characters }, name, logContext);
    saveTracking(null, { activeCharacter: name });
    broadcast();
  });
  handle('character:reread', (name) => rereadPoints(name));
  handle('character:remove', (name) => { store.removeCharacter(name); broadcast(); });
  handle('character:patch', (name, patch) => {
    const c = store.getSettings().characters[name];
    if (!c) return;
    const clean = {};
    if (typeof patch.buildId === 'string' || patch.buildId === null) clean.buildId = patch.buildId;
    if (Array.isArray(patch.taken)) clean.taken = [...new Set(patch.taken.map(String))].filter((id) => data.tree.nodes[id]);
    if (Number.isInteger(patch.level)) clean.level = Math.min(100, Math.max(1, patch.level));
    if (patch.loadout && typeof patch.loadout === 'object') clean.loadout = Object.fromEntries(Object.entries(patch.loadout).filter(([, v]) => isItemText(v)).slice(0, 24));
    if (Array.isArray(patch.lootDone)) clean.lootDone = [...new Set(patch.lootDone.map(String))];
    if (Array.isArray(patch.doneRewards)) clean.doneRewards = patch.doneRewards.map(String);
    if (Array.isArray(patch.gems)) clean.gems = [...new Set(patch.gems.map(String))].slice(0, 400);
    if (Number.isInteger(patch.ascDone)) clean.ascDone = Math.min(8, Math.max(0, patch.ascDone));
    patchOne(name, clean);
  });
  handle('character:add', (name, cls) => {
    const clean = String(name ?? '').trim().slice(0, 40);
    if (!clean || !data.tree.classes.some((c) => c.name === cls)) return;
    store.setSettings({ characters: { [clean]: freshCharacter(cls, 1) }, activeCharacter: clean });
    broadcast();
  });
  handle('settings:patch', (patch) => {
    const allowed = {};
    if (patch.hotkeys) allowed.hotkeys = patch.hotkeys;
    if (patch.overlay) allowed.overlay = patch.overlay;
    if ('seenFullscreenHint' in patch) allowed.seenFullscreenHint = Boolean(patch.seenFullscreenHint);
    if ('itemCheck' in patch) allowed.itemCheck = Boolean(patch.itemCheck);
    if ('autoUpdate' in patch) allowed.autoUpdate = Boolean(patch.autoUpdate);
    if (patch.lang === 'lt' || patch.lang === 'en') { allowed.lang = patch.lang; setLang(patch.lang); }
    store.setSettings(allowed);
    if (patch.hotkeys) registerHotkeys();
    broadcast();
  });
  handle('log:choose', async () => {
    const r = await dialog.showOpenDialog(mainWin, {
      title: t('Parink Path of Exile 2 failą logs\\Client.txt'),
      properties: ['openFile'], filters: [{ name: 'Client.txt', extensions: ['txt'] }],
    });
    if (r.canceled || !r.filePaths[0]) return;
    store.setSettings({ logPath: r.filePaths[0], logAt: null });
    startLog();
    broadcast();
  });
  handle('log:auto', () => { store.setSettings({ logPath: null }); startLog(); broadcast(); });
  handle('item:check', (text) => { if (isItemText(String(text))) onCopied(String(text)); });
  handle('item:wear', (slot) => wearCopied(typeof slot === 'string' ? slot : null));
  handle('item:dismiss', () => { live.item = null; broadcast(); });
  handle('item:scan', (on) => { live.scanning = Boolean(on); broadcast(); });
  handle('filter:write', (buildId) => {
    const found = store.listBuilds().builds.find((b) => b.id === buildId);
    if (!found) return { ok: false };
    const build = normaliseBuild(localise(found, 'en'));
    const folder = filterFolder();
    if (!existsSync(folder)) return { ok: false, folder };
    const file = join(folder, 'Exilebook.filter');
    writeFileSync(file, makeFilter({ build, art: data.art, date: new Date().toISOString().slice(0, 10) }));
    return { ok: true, file };
  });
  handle('planner:write', (buildId) => writePlanner(String(buildId)));
  handle('planner:choose', () => choosePlannerFiles());
  handle('link:open', (url) => { if (/^https:\/\//.test(String(url))) shell.openExternal(String(url)); });
  handle('overlay:setVisible', (v) => setOverlayVisible(Boolean(v)));
  handle('overlay:setMouse', (v) => setOverlayMouse(Boolean(v)));
  handle('clipboard:write', (text) => clipboard.writeText(String(text)));
  handle('clipboard:read', () => clipboard.readText());
  handle('update:check', () => updater?.check());
  handle('update:install', () => updater?.install());
}

let updater = null;

/** Updates come from the GitHub repository named in package.json ("updates.repo"). The portable .exe only reports them. */
function startUpdater() {
  let pkg = {};
  try { pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')); } catch { /* no source then */ }
  updater = createUpdater({
    repo: process.env.EXILEBOOK_UPDATE_REPO ?? pkg.updates?.repo ?? '',
    current: app.getVersion(),
    dir: join(app.getPath('temp'), 'exilebook-update'),
    portable: Boolean(process.env.PORTABLE_EXECUTABLE_FILE) || !app.isPackaged,
    onChange: (state) => { live.update = state; broadcast(); },
    // The installer closes over the old files, then starts the new app itself.
    run: (file) => { spawn(file, [], { detached: true, stdio: 'ignore' }).unref(); setTimeout(() => app.quit(), 400); },
  });
  live.update = updater.state;
  if (store.getSettings().autoUpdate !== false && !process.env.EXILEBOOK_SHOT_DIR) setTimeout(() => updater.check(), 6000).unref?.();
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

// A test profile is a separate app: it may run beside the player's own.
if (process.env.EXILEBOOK_DIR) app.setPath('userData', process.env.EXILEBOOK_DIR);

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
      skills: readData('skills', {}),
      world: readData('world', { zones: {}, alias: {} }),
      loot: readData('loot', { loot: [], hints: {}, advice: [] }),
      bosses: readData('bosses', []),
    };
    logContext = { keys: passiveKeys(data.tree), tree: data.tree, areas: data.areas, campaign: data.campaign };
    setLang(store.getSettings().lang);
    live.overlayVisible = store.getSettings().overlay.visible !== false;
    startLog();
    registerIpc();
    registerHotkeys();
    watchClipboard();
    startUpdater();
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
