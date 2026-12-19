// Downloads the game's own pictures this app shows and writes data/art.json, the map from names to pictures.
// Run again after a game patch:  npm run art      (needs data/tree.json and data/gems.json first)
//
// Sources (art © Grinding Gear Games):
//   passive tree sprites, class paintings – github.com/grindinggear/poe2-skilltree-export (official export)
//   gem icons, item bases and their icons – repoe-fork.github.io/poe2 (exported from the game files)

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const TREE_VERSION = process.env.TREE_VERSION ?? '1.0.0';
const GGG = `https://raw.githubusercontent.com/grindinggear/poe2-skilltree-export/${TREE_VERSION}`;
const REPOE = 'https://repoe-fork.github.io/poe2';
const ROOT = new URL('../', import.meta.url);
const CACHE = process.env.EXILEBOOK_CACHE; // optional folder with tree.json, assets/*.json|webp, repoe/*.json
const HEADERS = { 'User-Agent': 'exilebook-art-fetch' };

/** Item classes the app can picture, and the word the app uses for the stat that matters on them. */
export const ITEM_CLASSES = [
  'One Hand Sword', 'Two Hand Sword', 'Dagger', 'TrapTool', 'Claw', 'Spear', 'Flail',
  'One Hand Axe', 'Two Hand Axe', 'One Hand Mace', 'Two Hand Mace', 'Warstaff',
  'Bow', 'Crossbow', 'Wand', 'Staff', 'Sceptre', 'Talisman',
  'Body Armour', 'Helmet', 'Gloves', 'Boots', 'Buckler', 'Targe', 'CrestShield', 'TowerShield', 'Focus', 'Quiver',
  'Ring', 'Amulet', 'Belt',
];

async function cached(name) {
  return CACHE && existsSync(`${CACHE}/${name}`) ? readFile(`${CACHE}/${name}`) : null;
}

async function getJson(url, cacheName) {
  const hit = await cached(cacheName);
  if (hit) return JSON.parse(hit.toString('utf8'));
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} – ${url}`);
  return res.json();
}

/** Save url as assets/<rel> unless it is already there. @returns true when the file exists afterwards */
async function saveFile(url, rel, cacheName) {
  const out = new URL(`assets/${rel}`, ROOT);
  if (existsSync(out)) return true;
  let bytes = cacheName ? await cached(cacheName) : null;
  if (!bytes) {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) return false;
    bytes = Buffer.from(await res.arrayBuffer());
  }
  await writeFile(out, bytes);
  return true;
}

/** Run `job` over `list`, a few at a time, so a thousand small files do not all start at once. */
async function eachLimited(list, limit, job) {
  let next = 0;
  await Promise.all(Array.from({ length: limit }, async () => {
    while (next < list.length) await job(list[next++]);
  }));
}

const rect = (f) => [f.x, f.y, f.w, f.h];
const flat = (path, prefix) => path.replace(prefix, '').replace(/\.dds$/, '').replace(/[^A-Za-z0-9]+/g, '_');

/** Positions of node icons, frames and class paintings inside the tree sprite sheets. */
export function treeArt(rawTree, tree, sheets) {
  const iconIndex = new Map(tree.icons.map((path, i) => [path, i]));
  const icons = { normal: {}, notable: {}, keystone: {} };
  for (const [key, v] of Object.entries(sheets.skills.frames)) {
    const [kind, path] = key.split(/:(.*)/);
    const i = iconIndex.get(path);
    if (i !== undefined) icons[kind.replace('Active', '')][i] = [v.frame.x, v.frame.y];
  }
  const sizeOf = (kind) => {
    const f = Object.entries(sheets.skills.frames).find(([k]) => k.startsWith(`${kind}Active:`))[1].frame;
    return [f.w, f.h];
  };
  const frames = Object.fromEntries(Object.entries(sheets.frame.frames).map(([k, v]) => [k.replace('frame:', ''), rect(v.frame)]));
  const ring = Object.fromEntries(Object.entries(sheets.ring.frames).map(([k, v]) => [k.replace('startNode:', ''), rect(v.frame)]));

  // Painting 0 is the class itself; painting i+1 belongs to its i-th ascendancy as the game lists them.
  const classArt = {};
  for (const c of rawTree.classes) {
    const sheet = sheets.classes[c.name];
    if (!sheet) continue;
    const at = (i) => { const f = Object.values(sheet.frames).find((_, n) => n === i)?.frame; return f ? rect(f) : null; };
    const byName = Object.fromEntries(Object.entries(sheet.frames).map(([k, v]) => [k.split(':')[1], rect(v.frame)]));
    const entry = { file: `tree/class-${c.name.toLowerCase()}.webp`, size: [sheet.meta.size.w, sheet.meta.size.h], base: byName.Class0 ?? at(0), asc: {} };
    (c.ascendancies ?? []).forEach((a, i) => { if (a.name && byName[`Class${i + 1}`]) entry.asc[a.id] = byName[`Class${i + 1}`]; });
    classArt[c.name] = entry;
  }
  const sheetSize = (s) => [s.meta.size.w, s.meta.size.h];
  return { scale: 2, sheets: { skills: sheetSize(sheets.skills), frame: sheetSize(sheets.frame), ring: sheetSize(sheets.ring) }, icons, iconSize: { normal: sizeOf('normal'), notable: sizeOf('notable'), keystone: sizeOf('keystone') }, frames, ring, classArt };
}

/** Our gem name -> icon path in the game files. Released gems win over unreleased ones of the same name. */
export function gemIcons(gems, repoeGems) {
  const byName = new Map();
  for (const g of Object.values(repoeGems)) {
    const name = g.base_item?.display_name;
    if (!name || !g.icon_dds_file) continue;
    if (!byName.has(name) || g.base_item.release_state === 'released') byName.set(name, g.icon_dds_file);
  }
  const out = {};
  for (const g of gems) if (byName.has(g.name)) out[g.name] = byName.get(g.name);
  return out;
}

const ARMOUR_ATTR = { str_armour: 'str', dex_armour: 'dex', int_armour: 'int', str_dex_armour: 'str_dex', str_int_armour: 'str_int', dex_int_armour: 'dex_int', str_dex_int_armour: 'all' };

/** Base items of one class, weakest first: name, level it starts dropping, picture, and the numbers printed on it. */
export function itemBases(repoeBases, itemClass) {
  const seen = new Set();
  const out = [];
  for (const b of Object.values(repoeBases)) {
    if (b.item_class !== itemClass || b.release_state !== 'released' || b.domain !== 'item') continue;
    if (b.tags?.some((t) => t === 'not_for_sale' || t === 'demigods') || !b.visual_identity?.dds_file || seen.has(b.name)) continue;
    if (/^Rune(forged|mastered) /.test(b.name)) continue; // crafted copies of a base, not something that drops
    seen.add(b.name);
    const p = b.properties ?? {};
    const item = { name: b.name, level: b.drop_level ?? 1, dds: b.visual_identity.dds_file, w: b.inventory_width, h: b.inventory_height };
    if (p.physical_damage_max) {
      item.dmg = [p.physical_damage_min, p.physical_damage_max];
      item.aps = Math.round(100000 / p.attack_time) / 100;
      item.crit = p.critical_strike_chance / 100;
    }
    if (p.armour) item.armour = p.armour.min;
    if (p.evasion) item.evasion = p.evasion.min;
    if (p.energy_shield) item.es = p.energy_shield.min;
    if (p.block) item.block = p.block;
    const attr = b.tags?.map((t) => ARMOUR_ATTR[t]).find(Boolean);
    if (attr) item.attr = attr;
    const r = b.requirements;
    if (r && (r.strength || r.dexterity || r.intelligence)) item.req = [r.strength, r.dexterity, r.intelligence];
    out.push(item);
  }
  return out.sort((a, b) => a.level - b.level || a.name.localeCompare(b.name));
}

async function main() {
  const tree = JSON.parse(await readFile(new URL('data/tree.json', ROOT), 'utf8'));
  const gems = JSON.parse(await readFile(new URL('data/gems.json', ROOT), 'utf8'));
  for (const dir of ['tree', 'gems', 'items']) await mkdir(new URL(`assets/${dir}/`, ROOT), { recursive: true });

  console.log('medžio paveikslėliai…');
  const rawTree = await getJson(`${GGG}/data.json`, 'tree.json');
  const sheet = async (name) => getJson(`${GGG}/assets/${name}.json`, `assets/${name}.json`);
  const image = async (name, as = name) => {
    if (!(await saveFile(`${GGG}/assets/${name}.webp`, `tree/${as}.webp`, `assets/${name}.webp`))) throw new Error(`nepavyko gauti ${name}.webp`);
  };
  const sheets = { skills: await sheet('skills'), frame: await sheet('frame'), ring: await sheet('group-background'), classes: {} };
  for (const name of ['skills', 'skills-disabled', 'frame', 'group-background']) await image(name);
  for (const c of tree.classes) {
    const file = `background-${c.name.toLowerCase()}`;
    sheets.classes[c.name] = await sheet(file);
    await image(file, `class-${c.name.toLowerCase()}`);
  }
  const art = { source: { tree: `grindinggear/poe2-skilltree-export ${TREE_VERSION}`, icons: 'repoe-fork.github.io/poe2' }, tree: treeArt(rawTree, tree, sheets) };

  console.log('gem\'ų ikonos…');
  const paths = gemIcons(gems, await getJson(`${REPOE}/skill_gems.min.json`, 'repoe/skill_gems.json'));
  const gemFile = (dds) => `gems/${flat(dds, 'Art/2DArt/SkillIcons/')}.webp`;
  const failed = new Set();
  await eachLimited([...new Set(Object.values(paths))], 6, async (dds) => {
    if (!(await saveFile(`${REPOE}/${dds.replace(/\.dds$/, '.webp')}`, gemFile(dds)))) failed.add(dds);
  });
  art.gems = Object.fromEntries(Object.entries(paths).filter(([, dds]) => !failed.has(dds)).map(([name, dds]) => [name, gemFile(dds)]));

  console.log('daiktų bazės…');
  const bases = await getJson(`${REPOE}/base_items.min.json`, 'repoe/base_items.json');
  const itemFile = (dds) => `items/${flat(dds, 'Art/2DItems/')}.webp`;
  art.items = {};
  for (const cls of ITEM_CLASSES) art.items[cls] = itemBases(bases, cls);
  const itemDds = [...new Set(Object.values(art.items).flat().map((i) => i.dds))];
  await eachLimited(itemDds, 6, async (dds) => {
    if (!(await saveFile(`${REPOE}/${dds.replace(/\.dds$/, '.webp')}`, itemFile(dds)))) failed.add(dds);
  });
  for (const list of Object.values(art.items)) {
    for (const item of list) { if (!failed.has(item.dds)) item.icon = itemFile(item.dds); delete item.dds; }
  }

  await writeFile(new URL('data/art.json', ROOT), JSON.stringify(art));
  const itemCount = Object.values(art.items).reduce((n, l) => n + l.length, 0);
  console.log(`paruošta: ${Object.keys(art.gems).length} gem'ų ikonų, ${itemCount} daiktų bazių, ${Object.keys(art.tree.classArt).length} klasių paveikslai` +
    (failed.size ? `; nepavyko gauti ${failed.size} paveikslėlių` : ''));
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) await main();
