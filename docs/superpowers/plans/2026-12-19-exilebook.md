# Exilebook Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A Windows desktop app that edits and shows Path of Exile 2 builds and draws a click-through overlay over the game that follows the player's zone and level.

**Architecture:** Electron with two windows (main + transparent passthrough overlay). All decisions live in pure ES modules under `src/core/` that run both in Node tests and in the renderer; the Electron main process only does I/O (log tailing, build files, hotkeys, windows). Game data is fetched once by a script into `data/*.json`.

**Tech Stack:** Electron, Preact + htm (no bundler, ES modules from `node_modules`), Node built-in test runner (`node --test`), plain JS with JSDoc.

**Spec:** `docs/superpowers/specs/2026-12-19-exilebook-design.md`

## Global Constraints

- Never read game memory or inject into the game process; the only game file read at runtime is `logs/Client.txt`.
- Every gem name and passive node id in a shipped build must exist in `data/gems.json` / `data/tree.json` (1.0.0); a test enforces it.
- No code, builds or art copied from Mobalytics.
- Shipped builds carry `"tested": false` and the UI shows "neišbandyta žaidime".
- UI text in Lithuanian; game terms (skill, gem, passive names) stay in English as in the game.
- Overlay needs the game in "Windowed Fullscreen"; the app says so on first run.

## Review Focus

1. `Client.txt` is missing or elsewhere (non-Steam install) → app starts normally, overlay shows "žurnalas nerastas", path is settable. (Task 4 test: `findLogPath` returns null without throwing.)
2. Log lines that are malformed, non-English or chat spam containing "is now level" → parser returns null / ignores chat. (Task 2 test.)
3. Build file hand-edited into invalid JSON or naming a gem/node that no longer exists → build still listed with a warning, nothing crashes. (Task 3 test: `validateBuild` returns problems; Task 4 test: store skips unparsable file and reports it.)
4. Log truncated or replaced while tailing (game restart) → tailer restarts from the new end, no duplicate or lost events. (Task 4 test.)
5. Level-up or zone event for a character whose class has no build → overlay says so instead of showing another class's build. (Task 3 test on `adviceFor`.)

---

## File structure

```
package.json
tools/lua.mjs            Lua table-literal parser (for Path of Building data files)
tools/fetch-data.mjs     download sources → data/*.json
data/tree.json           nodes, edges, classes, ascendancies, bounds
data/gems.json           skill + support gems
data/areas.json          area code → {name, act, level}
data/campaign.json       permanent campaign rewards + must-do steps (hand-verified from research)
builds/*.json            shipped builds (copied to the user's build folder on first run)
src/core/logparse.mjs    one log line → event
src/core/treegraph.mjs   adjacency, shortest path, allocation validity
src/core/build.mjs       build schema, newBuild, validateBuild, stageForLevel
src/core/advice.mjs      (build, player state, data) → what the overlay shows
src/core/share.mjs       build ⇄ share code
src/main/main.mjs        app lifecycle, windows, hotkeys, IPC
src/main/logtail.mjs     tail a growing file, emit lines
src/main/store.mjs       build files + settings in the user data folder
src/main/preload.cjs     contextBridge API
src/ui/index.html, app.mjs, styles.css      main window
src/ui/views/*.mjs       BuildList, BuildView, SkillsTab, TreeTab, GearTab, CampaignTab
src/ui/tree-canvas.mjs   canvas tree renderer (pan, zoom, hit-test)
src/ui/overlay.html, overlay.mjs            overlay window
test/*.test.mjs
```

## Data shapes (shared by all tasks)

```js
// data/tree.json
{ version: "1.0.0",
  bounds: {minX, minY, maxX, maxY},
  classes: [{ name, startNode, ascendancies: [{id, name}] }],
  nodes: { [id]: { id, name, x, y, kind, stats: string[], out: string[], asc?: string,
                   arcs?: {[toId]: {cx, cy}} } } }
// kind: "start" | "small" | "attribute" | "notable" | "keystone" | "jewel" | "ascStart"

// data/gems.json
[{ name, kind: "skill"|"support"|"spirit", tags: string[], weapon: string|null,
   tier: number, reqLevel: number|null, description: string }]

// data/areas.json
{ [code]: { name, act, level } }

// data/campaign.json
{ acts: [{ act, title, levelFrom, levelTo }],
  rewards: [{ id, act, area, areaCode: string|null, what, reward, options?: string[],
              kind: "passive"|"resist"|"life"|"spirit"|"choice"|"other", verified: boolean }],
  steps: [{ act, text }] }

// build file
{ id, name, class, ascendancy, gameVersion: "1.0.0", tested: false, summary, playstyle: string[],
  weakPoints: string[],
  passives: string[],            // node ids in allocation order
  ascendancyPassives: string[],  // node ids in allocation order
  stages: [{ fromLevel, toLevel, title,
             skills: [{ gem, supports: string[], note }],
             gear: [{ slot, want, note }],
             notes }],
  areaNotes: { [areaCode]: string },
  rewardChoices: { [rewardId]: number } }
```

### Task 1: Project scaffold and data pipeline

**Files:** Create `package.json`, `tools/lua.mjs`, `tools/fetch-data.mjs`, `data/*.json`, `test/lua.test.mjs`, `test/data.test.mjs`

**Interfaces:**
- Produces: `parseLua(src: string): any` (tables with only array part → arrays, otherwise objects; supports `["k"] =`, `k =`, strings with escapes, numbers, booleans, nil, `--` comments, nested tables). `npm run data` regenerates `data/`.

- [ ] Test `parseLua`: `parseLua('return { a = 1, ["b c"] = "x\\ny", t = { 1, 2, }, f = true } ')` deep-equals `{a:1,"b c":"x\ny",t:[1,2],f:true}`; a `-- comment` line is ignored.
- [ ] Implement `tools/lua.mjs`; run `node --test test/lua.test.mjs` → pass.
- [ ] Implement `tools/fetch-data.mjs`: sources are `raw.githubusercontent.com/grindinggear/poe2-skilltree-export/1.0.0/data.json` and `PathOfBuildingCommunity/PathOfBuilding-PoE2/dev/src/Data/{Gems.lua,WorldAreas.lua,Skills/*.lua}`; generic `User-Agent`; output shapes above. Stat text loses the `[Key|Shown]` markup (keep `Shown`, or the single word).
- [ ] Test data sanity (`test/data.test.mjs`): classes include `Duelist` with ascendancies `Master at Arms`, `Knight` and `Shadow` with `Assassin`, `Infiltrator`; `areas.G1_14.name === "The Manor Ramparts"`; every `out` id in tree exists; gems ≥ 1000 and include at least one with `weapon` matching `/Sword/`.
- [ ] Run `npm run data && node --test` → pass. Commit.

### Task 2: Log parser

**Files:** Create `src/core/logparse.mjs`, `test/logparse.test.mjs`

**Interfaces:**
- Produces: `parseLogLine(line: string): null | {type:"level", name, cls, level, time} | {type:"area", code, areaLevel, time} | {type:"scene", name, time}`.

- [ ] Tests with real lines: `…[INFO Client 4704] : WarpSvc (Duelist) is now level 5` → `{type:"level",name:"WarpSvc",cls:"Duelist",level:5}`; `…Generating level 14 area "G1_14" with seed 3209954983` → `{type:"area",code:"G1_14",areaLevel:14}`; `…[SCENE] Set Source [The Manor Ramparts]` → scene; `[SCENE] Set Source [(null)]` and `[(unknown)]` → null; a chat line `#Bob: Foo (Duelist) is now level 99` → null; empty string and garbage → null.
- [ ] Implement, run, commit.

### Task 3: Build model, tree graph, advice, share code

**Files:** Create `src/core/treegraph.mjs`, `build.mjs`, `advice.mjs`, `share.mjs`, tests for each

**Interfaces:**
- `makeGraph(tree) → {neighbors(id): string[]}` (edges undirected; ascendancy nodes only connect within their ascendancy).
- `shortestPath(graph, fromSet: Set<string>, toId): string[]` (nodes to add, in order, excluding ones already in `fromSet`; `[]` if unreachable).
- `checkAllocation(tree, graph, startNode, ids: string[]): {ok, firstBad: string|null}` — every id must touch the start or an earlier id.
- `newBuild(cls): Build`; `validateBuild(build, data): string[]` (human-readable problems, Lithuanian); `stageForLevel(build, level): Stage|null`.
- `adviceFor(build, state, data) → {stage, nextPassives: Node[], rewardsHere: Reward[], rewardsMissedSoFar: Reward[], areaNote: string|null, newGems: string[]}` where `state = {cls, level, areaCode, passiveIndex, doneRewards: string[]}`; returns `{noBuild:true}` when `build` is null or `build.class !== state.cls`.
- `encodeBuild(build): string`, `decodeBuild(code): Build` (throws `Error("Blogas build'o kodas")` on bad input).

- [ ] Tests: path on a 5-node toy tree; allocation order violation detected; `validateBuild` flags unknown gem and unknown node; `stageForLevel` picks by range and falls back to the last stage above its range; `adviceFor` returns `noBuild` for class mismatch, lists rewards whose `areaCode` equals the current area, and `newGems` = gems in the current stage absent from the previous stage; share round-trip equals input and garbage throws.
- [ ] Implement, run, commit.

### Task 4: Electron shell (I/O only)

**Files:** Create `src/main/logtail.mjs`, `store.mjs`, `main.mjs`, `preload.cjs`, tests for logtail and store

**Interfaces:**
- `findLogPath(candidates?: string[]): string|null` — checks the Steam uninstall registry location, `D:/SteamLibrary/...`, standalone default; never throws.
- `tailFile(path, onLine, {pollMs=500}) → stop()`; starts at end of file; on shrink restarts at 0 of the new file; `readTailLines(path, maxBytes=2_000_000): string[]` for start-up state.
- `createStore(dir) → {listBuilds(): {builds, errors}, saveBuild(build), deleteBuild(id), getSettings(), setSettings(patch)}`; unparsable files go to `errors`, not thrown.
- IPC (preload `window.api`): `data()`, `builds.list/save/delete/export/import`, `settings.get/set`, `state.get`, `on("state", cb)`, `overlay.toggle/setInteractive`.
- Player state kept in main: `{name, cls, level, areaCode, areaName, passiveIndex, doneRewards, activeBuildId, logFound}`; persisted per character name.
- Overlay window: `transparent, frame:false, alwaysOnTop("screen-saver"), focusable:false, setIgnoreMouseEvents(true,{forward:true})`, covers the primary display work area.
- Default hotkeys (settings-overridable): `Alt+B` show/hide overlay, `Alt+N` next passive, `Alt+Shift+N` previous passive, `Alt+M` mouse on/off for overlay.

- [ ] Tests: `tailFile` on a temp file sees appended lines once, survives truncation; `readTailLines` on a file larger than `maxBytes` returns only whole lines; store round-trip, corrupt file reported in `errors`; `findLogPath([])` → null.
- [ ] Implement; `npm start` opens the main window with no console errors. Commit.

### Task 5: Main window – list and build view

**Files:** `src/ui/index.html`, `app.mjs`, `styles.css`, `views/*.mjs`, `tree-canvas.mjs`

- [ ] Build list (grouped by class, warning badge when `validateBuild` is non-empty, "neišbandyta žaidime" tag).
- [ ] Build view tabs: Apžvalga, Skill'ai (per stage), Pasyvai (canvas tree: allocated nodes highlighted and numbered in order, hover tooltip with stats, a slider "taškų: N" that shows the tree at N points), Ascendancy, Daiktai, Kampanija (rewards by act with a checkbox per reward stored in player state).
- [ ] Verify in the running app with screenshots at 1540×800. Commit.

### Task 6: Editor

- [ ] Edit mode on the same view: text fields for name/summary/playstyle; stages add/remove with level ranges; gem picker (search over `gems.json`, filter skill/support, shows tags and requirement); tree click = allocate via `shortestPath` from the current allocation, click on the last allocated node = remove; gear rows; area notes.
- [ ] New build / duplicate / delete / export code / import code.
- [ ] Verify: create a build, allocate 10 nodes, restart the app, the build is still there. Commit.

### Task 7: Overlay

- [ ] `overlay.html`: one compact panel top-right (position in settings): character + level + zone, "Šioje zonoje" (rewards here + area note), "Kiti pasyvai" (next 5), "Skill'ai dabar" (current stage; new gems flagged), missed rewards counter.
- [ ] First-run hint about Windowed Fullscreen in the main window; "žurnalas nerastas" state in the overlay.
- [ ] Verify by appending real lines to a copy of the log and watching the overlay change (screenshot). Commit.

### Task 8: Shipped builds

- [ ] `tools/make-build.mjs`: turns an authoring file (ordered notable names + stages) into a build JSON by path-finding from the class start; fails on any unknown name.
- [ ] Author `builds/duelist-*.json` and `builds/shadow-*.json` from the research notes, `data/campaign.json` from the campaign research.
- [ ] Test `test/builds.test.mjs`: every shipped build has `validateBuild(...) == []`, `checkAllocation.ok`, ≥ 90 passives, stages covering levels 1–100 with no gap.
- [ ] Commit.

### Task 9: End-to-end check

- [ ] `node --test` all green; start the app, screenshot each tab for both builds and the overlay; fix what looks wrong.
