// Downloads the game data this app shows and converts it to data/*.json.
// Run again after a game patch:  npm run data
//
// Sources (data © Grinding Gear Games):
//   passive tree  – github.com/grindinggear/poe2-skilltree-export (official export)
//   gems, areas   – github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2 (generated from game files)

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { parseLua, parseLuaAssignments } from './lua.mjs';

const TREE_VERSION = process.env.TREE_VERSION ?? '1.0.0';
const TREE_URL = `https://raw.githubusercontent.com/grindinggear/poe2-skilltree-export/${TREE_VERSION}/data.json`;
const POB = 'https://raw.githubusercontent.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/dev/src/Data';
const SKILL_FILES = ['act_str', 'act_dex', 'act_int', 'sup_str', 'sup_dex', 'sup_int', 'other'];
const OUT = new URL('../data/', import.meta.url);
const CACHE = process.env.EXILEBOOK_CACHE; // optional folder with already downloaded files

// Character level needed for a skill gem of each tier (uncut gem level).
const TIER_LEVEL = [1, 1, 3, 6, 10, 14, 18, 22, 26, 31, 36, 41, 46, 52, 58, 64, 66, 72, 78, 84, 90];

async function get(url, cacheName) {
  if (CACHE && existsSync(`${CACHE}/${cacheName}`)) return readFile(`${CACHE}/${cacheName}`, 'utf8');
  const res = await fetch(url, { headers: { 'User-Agent': 'exilebook-data-fetch' } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} – ${url}`);
  return res.text();
}

/** "[Key|Shown]" -> "Shown", "[Word]" -> "Word". */
export function cleanText(s) {
  return String(s).replace(/<\w+>\{([^}]*)\}/g, '$1').replace(/\[([^\]|]*)\|([^\]]*)\]/g, '$2').replace(/\[([^\]]*)\]/g, '$1').replace(/[\[\]|]/g, '');
}

function nodeKind(n) {
  if (n.classStartIndex) return 'start';
  if (n.isAscendancyStart) return 'ascStart';
  if (n.isKeystone) return 'keystone';
  if (n.isJewelSocket) return 'jewel';
  if (n.isNotable) return 'notable';
  if (n.isGenericAttribute) return 'attribute';
  return 'small';
}

export function convertTree(raw, version) {
  const keep = (n) => n && n.id !== undefined && !n.isMastery;
  const nodes = {};
  // Icon paths repeat a lot, so nodes hold an index into one shared list.
  const icons = [];
  const iconAt = new Map();
  const iconIndex = (path) => {
    if (!path) return undefined;
    if (!iconAt.has(path)) { iconAt.set(path, icons.length); icons.push(path); }
    return iconAt.get(path);
  };
  for (const [id, n] of Object.entries(raw.nodes)) {
    if (id === 'root' || !keep(n)) continue;
    const node = {
      id,
      key: n.id, // the name the game log uses: "allocated passive skill id: two_handed14"
      name: cleanText(n.name),
      x: Math.round(n.x * 10) / 10,
      y: Math.round(n.y * 10) / 10,
      kind: nodeKind(n),
      stats: (n.stats ?? []).flatMap((s) => cleanText(s).split('\n')),
      out: [],
    };
    if (n.icon) node.icon = iconIndex(n.icon);
    if (n.ascendancyId) node.asc = n.ascendancyId;
    if (n.isMultipleChoiceOption) node.option = true;
    if (n.isBlighted) node.anoint = true;
    nodes[id] = node;
  }
  for (const [id, n] of Object.entries(raw.nodes)) {
    const node = nodes[id];
    if (!node) continue;
    const group = raw.groups[n.group];
    const explicit = Object.fromEntries((n.connections ?? []).map((c) => [c.to, c]));
    for (const to of n.out ?? []) {
      const other = raw.nodes[to];
      if (!nodes[to] || to === id) continue;
      if (nodes[to].out.includes(id) || node.out.includes(to)) continue;
      node.out.push(to);
      const c = explicit[to];
      let centre = null;
      if (c && c.orbitX !== undefined) centre = [c.orbitX, c.orbitY];
      else if (!c && other.group === n.group && other.orbit === n.orbit && n.orbit !== 0 && group) centre = [group.x, group.y];
      if (centre) (node.arcs ??= {})[to] = { cx: Math.round(centre[0] * 10) / 10, cy: Math.round(centre[1] * 10) / 10 };
    }
  }

  const startOf = {};
  for (const [id, n] of Object.entries(raw.nodes)) for (const idx of n.classStartIndex ?? []) startOf[idx] = id;

  const classes = raw.classes
    .map((c, idx) => ({
      name: c.name,
      startNode: startOf[idx],
      overrides: Object.fromEntries(Object.entries(c.overridePairs ?? {}).map(([k, v]) => [k, String(v)])),
      ascendancies: (c.ascendancies ?? []).filter((a) => a.name).map((a) => ({ id: a.id, name: a.name })),
    }))
    .filter((c) => c.startNode && c.ascendancies.length);

  const overrides = {};
  for (const [id, n] of Object.entries(raw.skillOverrides ?? {})) {
    overrides[id] = { name: cleanText(n.name), kind: nodeKind(n), stats: (n.stats ?? []).flatMap((s) => cleanText(s).split('\n')) };
    if (n.icon) overrides[id].icon = iconIndex(n.icon);
  }

  const main = Object.values(nodes).filter((n) => !n.asc);
  const bounds = {
    minX: Math.min(...main.map((n) => n.x)), minY: Math.min(...main.map((n) => n.y)),
    maxX: Math.max(...main.map((n) => n.x)), maxY: Math.max(...main.map((n) => n.y)),
  };
  return { version, bounds, classes, overrides, icons, nodes };
}

/** name/description of every skills["Id"] = { ... } block in a Path of Building skill file. */
export function skillDescriptions(src) {
  const out = {};
  const blocks = src.split(/^skills\["/m).slice(1);
  for (const block of blocks) {
    const id = block.slice(0, block.indexOf('"'));
    // top-level field of the skill table: exactly one tab of indentation
    const d = /\n\tdescription\s*=\s*"((?:[^"\\]|\\.)*)"/.exec(block);
    if (d) out[id] = d[1].replace(/\\n/g, '\n').replace(/\\"/g, '"');
  }
  return out;
}

export function convertGems(gemsLua, descriptions) {
  const seen = new Set();
  const gems = [];
  for (const g of Object.values(parseLua(gemsLua))) {
    if (!g.name || seen.has(g.name)) continue;
    seen.add(g.name);
    const support = g.gemType === 'Support';
    const tier = g.Tier ?? 0;
    const tags = g.tagString ? g.tagString.split(', ') : [];
    if (!support && g.gemType && !tags.includes(g.gemType)) tags.unshift(g.gemType);
    gems.push({
      name: g.name,
      id: g.gameId ?? null, // the game's own id, used by the in-game Build Planner files
      kind: support ? 'support' : 'skill',
      spirit: Boolean(g.tags?.persistent),
      tags,
      weapon: g.weaponRequirements ?? null,
      ...(support && g.gemFamily ? { family: g.gemFamily } : {}), // one support of each family per skill
      attr: [g.reqStr && 'str', g.reqDex && 'dex', g.reqInt && 'int'].filter(Boolean),
      tier,
      reqLevel: support ? null : TIER_LEVEL[tier] ?? null,
      description: cleanText(descriptions[g.grantedEffectId] ?? ''),
    });
  }
  return gems.sort((a, b) => a.name.localeCompare(b.name));
}

export function convertAreas(worldAreasLua) {
  const areas = {};
  for (const [code, a] of Object.entries(parseLuaAssignments(worldAreasLua, 'worldAreas'))) {
    areas[code] = { name: a.baseName ?? a.name, act: a.act, level: a.level };
  }
  return areas;
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const write = (name, value) => writeFile(new URL(name, OUT), JSON.stringify(value));

  console.log('medis…');
  const tree = convertTree(JSON.parse(await get(TREE_URL, 'tree.json')), TREE_VERSION);
  await write('tree.json', tree);

  console.log('gem\'ai…');
  const descriptions = {};
  for (const f of SKILL_FILES) Object.assign(descriptions, skillDescriptions(await get(`${POB}/Skills/${f}.lua`, `${f}.lua`)));
  const gems = convertGems(await get(`${POB}/Gems.lua`, 'Gems.lua'), descriptions);
  await write('gems.json', gems);

  console.log('zonos…');
  const areas = convertAreas(await get(`${POB}/WorldAreas.lua`, 'WorldAreas.lua'));
  await write('areas.json', areas);

  console.log(`paruošta: ${Object.keys(tree.nodes).length} medžio taškų, ${gems.length} gem'ų, ${Object.keys(areas).length} zonų`);
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) await main();
