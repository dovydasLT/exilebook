// Builds data/world.json (campaign zones, links, bosses, place on the drawn map) and data/loot.json.
//   node tools/make-world.mjs
// Zones come from RePoE and Path of Building; loot from the hand-researched files data/src/loot-*.mjs.

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { parseLuaAssignments } from './lua.mjs';

const ROOT = new URL('../', import.meta.url);
const CACHE = process.env.EXILEBOOK_CACHE;
const SOURCES = {
  'repoe/world_areas.json': 'https://repoe-fork.github.io/poe2/world_areas.min.json',
  'WorldAreas.lua': 'https://raw.githubusercontent.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/dev/src/Data/WorldAreas.lua',
};

async function get(name) {
  if (CACHE && existsSync(`${CACHE}/${name}`)) return readFile(`${CACHE}/${name}`, 'utf8');
  const res = await fetch(SOURCES[name], { headers: { 'User-Agent': 'exilebook-data-fetch' } });
  if (!res.ok) throw new Error(`${res.status} – ${name}`);
  return res.text();
}

// Column and row of each zone on our own schematic map: story order runs left to right.
const PLACES = {
  G1_1: [0, 1], G1_town: [1, 1], G1_2: [2, 1], G1_3: [2, 2], G1_4: [3, 1], G1_5: [3, 0], G1_10: [3, 2], G1_6: [4, 1], G1_7: [5, 1], G1_8: [5, 0], G1_9: [5, 2],
  G1_11: [6, 1], G1_12: [6, 2], G1_13_1: [7, 1], G1_13_2: [7, 2], G1_14: [8, 2], G1_15: [8, 1],
  G2_1: [3, 2], G2_town: [4, 2], G2_10_1: [3, 1], G2_10_2: [2, 1], G2_2: [3, 0], G2_3: [2, 0], G2_5_1: [5, 0], G2_5_2: [6, 0], G2_4_1: [5, 1], G2_4_2: [6, 1], G2_4_3: [7, 1],
  G2_6: [5, 2], G2_7: [6, 2], G2_8: [5, 3], G2_9_1: [6, 3], G2_9_2: [7, 3], G2_13: [4, 3], G2_11: [3, 3], G2_12: [2, 3],
  G3_1: [0, 3], G3_town: [1, 3], G3_3: [2, 2], G3_4: [2, 1], G3_2_1: [3, 1], G3_5: [4, 1], G3_6_1: [5, 1], G3_6_2: [6, 1], G3_10_Airlock: [5, 0], G3_10: [6, 0],
  G3_2_2: [3, 2], G3_7: [4, 2], G3_8: [2, 3], G3_9: [3, 3], G3_11: [3, 4], G3_12: [1, 4], G3_14: [2, 5], G3_16: [3, 5], G3_17: [4, 5],
  G4_town: [3, 3], G4_1_1: [4, 0], G4_1_2: [5, 0], G4_2_1: [4, 1], G4_2_2: [5, 1], G4_3_1: [4, 2], G4_3_2: [5, 2], G4_4_1: [4, 3], G4_4_2: [5, 3], G4_4_3: [6, 3], G4_5_1: [4, 4], G4_5_2: [5, 4],
  G4_7: [2, 1], G4_8b: [2, 2], G4_10: [1, 2], G4_11_1b: [2, 3], G4_11_2: [1, 3], G4_9_: [2, 4], G4_13: [2, 5], G4_14: [3, 5],
  G5_1: [0, 1], G5_town: [1, 1], G5_2: [2, 1], G5_3_1: [3, 1], G5_5: [4, 1], G5_6: [4, 0], G5_7: [5, 1], G5_8_1: [6, 1], G5_8_2: [6, 0], G5_9: [7, 1], G5_10: [8, 1], G5_4: [7, 2], G5_11: [8, 2],
  G5_12: [8, 3], G5_13: [7, 3], G5_14: [6, 3], G5_15: [5, 3], G5_16: [4, 3],
  G6_town: [0, 1], G6_1: [1, 1], G6_2: [1, 0], G6_3: [2, 0], G6_4: [1, 2], G6_5: [2, 1], G6_6_1: [3, 1], G6_6_2: [4, 1],
};
// Zones that a town opens only as the story goes on: the zone that has to be done first.
const NEEDS = {
  G2_2: 'G2_10_2', G2_3: 'G2_2', G2_4_1: 'G2_3', G2_5_1: 'G2_3', G2_6: 'G2_3', G2_8: 'G2_7', G2_11: 'G2_9_2', G2_12: 'G2_11', G2_13: 'G2_2', G3_1: 'G2_12',
  G3_2_2: 'G3_6_2', G3_8: 'G3_2_2', G3_12: 'G3_11', G3_14: 'G3_12', G4_town: 'G3_17',
  G4_8b: 'G4_4_3', G4_9_: 'G4_10', G4_11_1b: 'G4_10', G4_13: 'G4_7', G5_1: 'G4_11_2',
};
const ALIAS = { G2_3a: 'G2_3', G2_3s: 'G2_3', G2_8a: 'G2_8', G4_8a: 'G4_8b', G4_11_1a: 'G4_11_1b' };

export function makeWorld(raw, bossNames) {
  const real = (code) => ALIAS[code] ?? code;
  const zones = {};
  for (const [code, [x, y]] of Object.entries(PLACES)) {
    const a = raw[code];
    if (!a) throw new Error(`nėra zonos ${code}`);
    zones[code] = { name: a.name, act: a.act, level: a.area_level, x, y, links: [], ...(a.has_waypoint ? { wp: true } : {}), ...(a.is_town ? { town: true } : {}), ...(NEEDS[code] ? { needs: NEEDS[code] } : {}) };
    const bosses = bossNames[code] ?? [];
    if (bosses.length) zones[code].bosses = bosses;
  }
  for (const [code, a] of Object.entries(raw)) {
    const me = real(code);
    for (const to of a.connections ?? []) {
      const other = real(to);
      if (!zones[me] || !zones[other] || me === other) continue;
      if (!zones[me].links.includes(other)) zones[me].links.push(other);
      if (!zones[other].links.includes(me)) zones[other].links.push(me);
    }
  }
  // Seeing the closed Halani Gates (G2_3a) is not the same as having its waypoint.
  return { zones, alias: ALIAS, sameWaypoint: Object.keys(ALIAS).filter((c) => raw[c]?.has_waypoint) };
}

async function main() {
  const raw = JSON.parse(await get('repoe/world_areas.json'));
  const lua = parseLuaAssignments(await get('WorldAreas.lua'), 'worldAreas');
  const bossNames = Object.fromEntries(Object.entries(lua).map(([k, v]) => [k, [...new Set(Object.values(v.bossVarieties ?? {}))]]));
  const world = makeWorld(raw, bossNames);
  await writeFile(new URL('data/world.json', ROOT), JSON.stringify(world));

  const all = { loot: [], hints: {}, advice: [] };
  const dir = new URL('data/src/', ROOT);
  for (const file of existsSync(dir) ? (await readdir(dir)).filter((f) => /^loot-.*\.mjs$/.test(f)).sort() : []) {
    const part = await import(new URL(file, dir));
    all.loot.push(...part.loot);
    Object.assign(all.hints, part.hints);
    all.advice.push(...part.advice);
  }
  await writeFile(new URL('data/loot.json', ROOT), JSON.stringify(all));
  const bossFile = new URL('bosses.mjs', dir);
  const bosses = existsSync(bossFile) ? (await import(bossFile)).bosses : [];
  await writeFile(new URL('data/bosses.json', ROOT), JSON.stringify(bosses));
  console.log(`paruošta: ${Object.keys(world.zones).length} zonų žemėlapyje, ${all.loot.length} loot'o vietų, ${Object.keys(all.hints).length} orientyrų, ${all.advice.length} patarimų, ${bosses.length} bosų`);
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) await main();
