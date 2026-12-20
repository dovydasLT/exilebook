// Builds in the two formats the rest of the world uses, so that nothing is locked inside this app:
//  - the game's own Build Planner files (Documents\My Games\Path of Exile 2\BuildPlanner\*.build), which guide sites
//    hand out one per stage of a build, and which the game shows on its own passive tree, skill and gear screens;
//  - Path of Building codes, which every guide site and ladder page can copy.
// Both are read into "variants" (one snapshot of a character) and a list of variants is put together into one build.

import { t, tt } from './i18n.mjs';
import { newBuild } from './build.mjs';
import { makeGraph, ascendancyStart } from './treegraph.mjs';
import { itemClassesOf } from './gear.mjs';

const ascii = (s) => String(s ?? '').replace(/[\u2013\u2014]/g, '-').replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D\u201E]/g, '"').replace(/[^\x20-\x7E\n]/g, '');
const NAME_LIMIT = 40; // guide sites cut planner names here
const TEXT_LIMIT = 400;
// Rough levels of the four ascendancy trials; each gives two points.
const TRIAL_LEVELS = [22, 38, 60, 75];

// Where the game's planner puts an item <-> our own slot names.
const GAME_SLOT = { Weapon1: 'weapon', Offhand1: 'offhand', Helm1: 'helmet', BodyArmour1: 'body', Gloves1: 'gloves', Boots1: 'boots', Amulet1: 'amulet', Ring1: 'ring1', Ring2: 'ring2', Belt1: 'belt' };
const POB_SLOT = { 'Weapon 1': 'weapon', 'Weapon 2': 'offhand', Helmet: 'helmet', 'Body Armour': 'body', Gloves: 'gloves', Boots: 'boots', Amulet: 'amulet', 'Ring 1': 'ring1', 'Ring 2': 'ring2', Belt: 'belt' };
const CLASS_SLOT = { Helmet: 'Helm1', 'Body Armour': 'BodyArmour1', Gloves: 'Gloves1', Boots: 'Boots1', Amulet: 'Amulet1', Belt: 'Belt1', Buckler: 'Offhand1', Targe: 'Offhand1', CrestShield: 'Offhand1', TowerShield: 'Offhand1', Focus: 'Offhand1', Quiver: 'Offhand1' };
const SLOT_LABEL = {
  weapon: tt('Ginklas'), offhand: tt('Antra ranka'), helmet: tt('Šalmas'), body: tt('Šarvai'), gloves: tt('Pirštinės'),
  boots: tt('Batai'), amulet: tt('Amuletas'), ring1: tt('Žiedas'), ring2: tt('Antras žiedas'), belt: tt('Diržas'),
};
const SLOT_CLASS = { helmet: 'Helmet', body: 'Body Armour', gloves: 'Gloves', boots: 'Boots', amulet: 'Amulet', ring1: 'Ring', ring2: 'Ring', belt: 'Belt' };

const indexes = new WeakMap();
/** Lookups between our data and the ids the game and Path of Building use. */
function indexOf(data) {
  if (indexes.has(data.tree)) return indexes.get(data.tree);
  const nodes = Object.values(data.tree.nodes);
  const ix = {
    keyToId: new Map(nodes.filter((n) => n.key).map((n) => [n.key, n.id])),
    gemById: new Map(data.gems.filter((g) => g.id).map((g) => [g.id, g])),
    gemByName: new Map(data.gems.map((g) => [g.name, g])),
    asc: new Map(data.tree.classes.flatMap((c) => c.ascendancies.map((a) => [a.id, { cls: c.name, name: a.name }]))),
    base: new Map(Object.entries(data.art?.items ?? {}).flatMap(([cls, list]) => list.map((b) => [b.name, { cls, attr: b.attr ?? null }]))),
    graph: makeGraph(data.tree),
  };
  indexes.set(data.tree, ix);
  return ix;
}

/** Passive points a character of `level` has: one per level after the first, plus the campaign's books up to there. */
export function pointsAt(level, data) {
  const books = data.campaign.rewards.filter((r) => r.kind === 'passive' && (data.areas[r.areaCode]?.level ?? 0) <= level).reduce((n, r) => n + (r.points ?? 0), 0);
  return Math.max(0, level - 1) + books;
}

/** The lowest level at which a character can have `points` passives; 100 when no level is enough. */
export function levelForPoints(points, data) {
  for (let level = 1; level <= 100; level++) if (pointsAt(level, data) >= points) return level;
  return 100;
}

// ---------------------------------------------------------------- our build -> the game's planner

const safeId = (id) => String(id).replace(/[^A-Za-z0-9_-]/g, '_');
/** Matches the planner files this app wrote for one build, so a new export can replace the old ones. */
export const exportedFile = (buildId) => new RegExp(`^EB ${safeId(buildId).replace(/[-]/g, '\\-')} \\d+ lv\\d+-\\d+\\.build$`);

function slotsOf(stage) {
  const text = new Map();
  let weapons = 0;
  let rings = 0;
  for (const row of stage.gear ?? []) {
    const cls = itemClassesOf(row)[0]?.cls;
    if (!cls) continue;
    let slot = CLASS_SLOT[cls];
    if (cls === 'Ring') slot = rings++ === 0 ? 'Ring1' : 'Ring2';
    else if (!slot) slot = weapons++ === 0 ? 'Weapon1' : 'Offhand1';
    const words = ascii([row.want, row.note].filter(Boolean).join('\n')).trim() || cls;
    text.set(slot, text.has(slot) ? `${text.get(slot)}\n${words}` : words);
  }
  return [...text].map(([inventory_id, words]) => ({ additional_text: words.slice(0, TEXT_LIMIT), inventory_id, level_interval: [stage.fromLevel, 100], slot_x: 0, slot_y: 0 }));
}

/**
 * One planner file per stage of the build. Each shows the passives a character can have by the end of that stage,
 * so the game's own tree lights up the next points to take.
 * @param {any} build  in English (the game's fonts are not sure to have Lithuanian letters)
 * @param {{tree: any, gems: any[], areas: any, campaign: any}} data
 * @returns {{fileName: string, content: object}[]}
 */
export function toGameBuilds(build, data) {
  const ix = indexOf(data);
  const cls = data.tree.classes.find((c) => c.name === build.class);
  const asc = cls?.ascendancies.find((a) => a.name === build.ascendancy);
  const link = (build.credits ?? []).map((c) => c.url).find((u) => /^https:\/\//.test(String(u))) ?? '';
  const key = (id) => data.tree.nodes[id]?.key;
  return build.stages.map((stage, i) => {
    const last = i === build.stages.length - 1;
    const main = last ? build.passives : build.passives.slice(0, pointsAt(stage.toLevel, data));
    const trials = TRIAL_LEVELS.filter((l) => l <= stage.toLevel).length;
    const ascPoints = last ? build.ascendancyPassives : build.ascendancyPassives.slice(0, trials * 2);
    const skills = (stage.skills ?? []).filter((k) => ix.gemByName.get(k.gem)?.id).map((k) => ({
      id: ix.gemByName.get(k.gem).id,
      ...(k.fromLevel > stage.fromLevel ? { level_interval: [k.fromLevel, 100] } : {}),
      support_skills: (k.supports ?? []).map((s) => ix.gemByName.get(s)?.id).filter(Boolean).map((id) => ({ id })),
    }));
    const content = {
      author: 'Exilebook',
      link,
      ...(asc ? { ascendancy: asc.id } : {}),
      inventory_slots: slotsOf(stage),
      name: ascii(`${i + 1}. Lv ${stage.fromLevel}-${stage.toLevel} - ${build.name}`).replace(/\n/g, ' ').slice(0, NAME_LIMIT).trim(),
      passives: [...new Set([...main, ...ascPoints].map(key).filter(Boolean))].map((id) => ({ id })),
      skills,
    };
    return { fileName: `EB ${safeId(build.id)} ${i + 1} lv${stage.fromLevel}-${stage.toLevel}.build`, content };
  });
}

// ---------------------------------------------------------------- the game's planner -> a variant

/** Does this text look like a planner file? */
export function isGameBuildText(text) {
  if (typeof text !== 'string' || !text.trimStart().startsWith('{')) return false;
  try {
    const o = JSON.parse(text);
    return Boolean(o) && Array.isArray(o.passives) && Array.isArray(o.skills);
  } catch { return false; }
}

const splitNodes = (ids, tree) => ({
  nodes: ids.filter((id) => !tree.nodes[id].asc && tree.nodes[id].kind !== 'start'),
  asc: ids.filter((id) => tree.nodes[id].asc && tree.nodes[id].kind !== 'ascStart'),
});

/** A skill and what is socketed into it; anything socketed that is not a support (a curse in Blasphemy) goes to `extra`. */
function skillOf(main, socketed, fromLevel) {
  return {
    gem: main.name,
    supports: [...new Set(socketed.filter((g) => g.kind === 'support').map((g) => g.name))],
    extra: [...new Set(socketed.filter((g) => g.kind !== 'support').map((g) => g.name))],
    fromLevel,
  };
}

/**
 * @param {string} text  the contents of a .build file
 * @returns a variant: {name, author, link, className, ascendancy, level, nodes, asc, skills, gear, unknown}
 */
export function parseGameBuild(text, data) {
  if (!isGameBuildText(text)) throw new Error(t('Tai ne žaidimo Build Planner failas.'));
  const o = JSON.parse(text);
  const ix = indexOf(data);
  const unknown = { passives: 0, gems: [] };
  const ids = [];
  for (const p of o.passives) {
    const id = ix.keyToId.get(String(p?.id));
    if (!id) unknown.passives += /^QuestFlag/.test(String(p?.id)) ? 0 : 1; // campaign rewards the planner ticks off, not tree points
    else if (!ids.includes(id)) ids.push(id);
  }
  const gem = (id) => {
    const g = ix.gemById.get(String(id));
    if (!g) unknown.gems.push(String(id));
    return g;
  };
  const skills = [];
  for (const s of o.skills) {
    const main = gem(s?.id);
    const socketed = (Array.isArray(s?.support_skills) ? s.support_skills : []).map((x) => gem(x?.id)).filter(Boolean);
    if (main && main.kind !== 'support') skills.push(skillOf(main, socketed, Number(s.level_interval?.[0]) || null));
  }
  const gear = [];
  for (const slot of Array.isArray(o.inventory_slots) ? o.inventory_slots : []) {
    const where = GAME_SLOT[slot?.inventory_id];
    if (!where || gear.some((g) => g.slot === where)) continue;
    const lines = String(slot.additional_text ?? '').split('\n').map((l) => l.trim()).filter(Boolean);
    const named = lines.length && !/^\d+\.\s/.test(lines[0]) ? lines.shift() : null;
    const unique = slot.unique_name ? String(slot.unique_name) : null;
    gear.push({ slot: where, base: named ?? unique ?? '', unique, mods: lines.map((l) => l.replace(/^\d+\.\s*/, '')), fromLevel: Number(slot.level_interval?.[0]) || null });
  }
  const asc = ix.asc.get(String(o.ascendancy)) ?? null;
  return {
    name: String(o.name ?? ''), author: String(o.author ?? ''), link: String(o.link ?? ''),
    className: asc?.cls ?? null, ascendancy: asc?.name ?? null, level: null,
    ...splitNodes(ids, data.tree), skills, gear: gear.filter((g) => g.base), unknown,
  };
}

// ---------------------------------------------------------------- Path of Building -> a variant

/** One Path of Building code: base64 of zlib-packed XML. */
export const isPobCode = (text) => typeof text === 'string' && /^e[A-Za-z0-9_\-+/]{100,}=*$/.test(text.trim());

/** @param {string} code @returns {Promise<string>} the XML inside */
export async function decodePob(code) {
  const bad = new Error(t('Blogas Path of Building kodas.'));
  try {
    const bin = atob(String(code).trim().replace(/-/g, '+').replace(/_/g, '/'));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const xml = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'))).text();
    if (!/^\s*<PathOfBuilding/.test(xml)) throw bad;
    return xml;
  } catch { throw bad; }
}

const unescapeXml = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const attrs = (tag) => Object.fromEntries([...String(tag ?? '').matchAll(/([\w:]+)="([^"]*)"/g)].map((m) => [m[1], unescapeXml(m[2])]));
/** The element with this id among siblings, or the first one. */
function pick(body, name, id) {
  const all = [...body.matchAll(new RegExp(`<${name}\\b([^>]*)>([\\s\\S]*?)</${name}>`, 'g'))];
  return all.find((m) => attrs(m[1]).id === String(id)) ?? all[0] ?? null;
}

function pobItem(text) {
  const lines = unescapeXml(text).split('\n').map((l) => l.trim()).filter(Boolean);
  const rarity = (lines[0]?.match(/^Rarity: (\w+)/) ?? [])[1] ?? '';
  const named = rarity === 'RARE' || rarity === 'UNIQUE';
  const at = lines.findIndex((l) => /^Implicits: \d+/.test(l));
  return {
    base: (named ? lines[2] : lines[1]) ?? '',
    unique: rarity === 'UNIQUE' ? lines[1] ?? null : null,
    mods: at < 0 ? [] : lines.slice(at + 1).map((l) => l.replace(/^(\{[^}]*\})+/, '').trim()).filter(Boolean),
  };
}

/** @param {string} xml  what decodePob returned */
export function variantFromPob(xml, data) {
  const ix = indexOf(data);
  const build = attrs(xml.match(/<Build\b[^>]*>/)?.[0]);
  const unknown = { passives: 0, gems: [] };

  const tree = xml.match(/<Tree\b([^>]*)>([\s\S]*?)<\/Tree>/);
  const specs = [...(tree?.[2] ?? '').matchAll(/<Spec\b[^>]*>/g)];
  const spec = attrs((specs[Number(attrs(tree?.[1]).activeSpec || 1) - 1] ?? specs[0])?.[0]);
  const ids = [];
  for (const id of String(spec.nodes ?? '').split(',').map((s) => s.trim()).filter(Boolean)) {
    if (!data.tree.nodes[id]) unknown.passives++;
    else if (!ids.includes(id)) ids.push(id);
  }

  const skillsTag = xml.match(/<Skills\b([^>]*)>([\s\S]*?)<\/Skills>/);
  const set = pick(skillsTag?.[2] ?? '', 'SkillSet', attrs(skillsTag?.[1]).activeSkillSet ?? 1)?.[2] ?? skillsTag?.[2] ?? '';
  const skills = [];
  for (const group of set.matchAll(/<Skill\b([^>]*)>([\s\S]*?)<\/Skill>/g)) {
    if (attrs(group[1]).enabled === 'false') continue;
    const gems = [];
    for (const tag of group[2].matchAll(/<Gem\b[^>]*>/g)) {
      const a = attrs(tag[0]);
      if (a.enabled === 'false') continue;
      const g = ix.gemById.get(a.gemId) ?? ix.gemByName.get(a.nameSpec);
      if (g) gems.push(g);
      else if (a.gemId) unknown.gems.push(a.nameSpec || a.gemId); // no gemId: a skill every character has, like Dodge Roll
    }
    const main = gems.find((g) => g.kind !== 'support');
    if (main && !skills.some((s) => s.gem === main.name)) skills.push(skillOf(main, gems.filter((g) => g !== main), null));
  }

  const itemsTag = xml.match(/<Items\b([^>]*)>([\s\S]*?)<\/Items>/);
  const items = new Map([...(itemsTag?.[2] ?? '').matchAll(/<Item\b([^>]*)>([\s\S]*?)<\/Item>/g)].map((m) => [attrs(m[1]).id, pobItem(m[2])]));
  const itemSet = pick(itemsTag?.[2] ?? '', 'ItemSet', attrs(itemsTag?.[1]).activeItemSet ?? 1)?.[2] ?? '';
  const gear = [];
  for (const tag of itemSet.matchAll(/<Slot\b[^>]*>/g)) {
    const a = attrs(tag[0]);
    const item = items.get(a.itemId);
    const where = POB_SLOT[a.name];
    if (item?.base && where && !gear.some((g) => g.slot === where)) gear.push({ slot: where, ...item, fromLevel: null });
  }

  const cls = data.tree.classes.find((c) => c.name === build.className);
  return {
    name: '', author: '', link: '',
    className: cls?.name ?? null, ascendancy: cls?.ascendancies.find((a) => a.name === build.ascendClassName)?.name ?? null,
    level: Math.min(100, Math.max(1, Number(build.level) || 0)) || null,
    ...splitNodes(ids, data.tree), skills, gear, unknown,
  };
}

// ---------------------------------------------------------------- variants -> one build

/** A legal order of allocation for the points in `wanted`, following the order of `lists` wherever the tree allows. */
function orderNodes(graph, start, lists, wanted) {
  const pending = [];
  for (const list of lists) for (const id of list) if (wanted.has(id) && !pending.includes(id)) pending.push(id);
  const have = new Set([start]);
  const ids = [];
  for (;;) {
    const at = pending.findIndex((id) => graph.neighbors(id).some((n) => have.has(n)));
    if (at < 0) break;
    const [id] = pending.splice(at, 1);
    have.add(id);
    ids.push(id);
  }
  return { ids, dropped: pending.length };
}

/** Guide sites name a file "<stage> - <build>", cut at 40 characters. */
function namesOf(variants) {
  const parts = variants.map((v) => { const at = v.name.indexOf(' - '); return at < 0 ? [v.name.trim(), ''] : [v.name.slice(0, at).trim(), v.name.slice(at + 3).trim()]; });
  const longest = parts.map((p) => p[1]).sort((a, b) => b.length - a.length)[0] ?? '';
  const shared = variants.length > 1 && longest.length >= 3 && parts.every((p) => p[1] && longest.startsWith(p[1]));
  return { name: shared ? longest : '', titles: parts.map((p, i) => (shared ? p[0] : variants.length > 1 ? variants[i].name.trim() : '')) };
}

function gearRow(g, ix) {
  const known = ix.base.get(g.base);
  const cls = known?.cls ?? SLOT_CLASS[g.slot] ?? null;
  return {
    slot: SLOT_LABEL[g.slot],
    want: g.unique && g.unique !== g.base ? `${g.unique} (${g.base})` : g.base,
    note: g.mods.join('; '),
    ...(cls ? { item: known?.attr && !g.unique ? `${cls}:${known.attr}` : cls } : {}),
  };
}

/**
 * @param {any[]} variants  snapshots of one build, in any order
 * @param {{name?: string}} [opts]
 * @returns {{build: object, notes: string[]}} the build, and what could not be read, as sentences for the player
 */
export function assembleBuild(variants, data, opts = {}) {
  if (!variants.length) throw new Error(t('Nėra ko įkelti.'));
  const ix = indexOf(data);
  const starts = (v) => data.tree.classes.find((c) => v.nodes.some((id) => ix.graph.neighbors(c.startNode).includes(id)))?.name ?? null;
  const classes = [...new Set(variants.map((v) => v.className).filter(Boolean))];
  if (classes.length > 1) throw new Error(t('Failai yra skirtingų klasių ({0}). Įkelk vieno build\'o failus.', classes.join(', ')));
  const className = classes[0] ?? variants.map(starts).find(Boolean);
  const cls = data.tree.classes.find((c) => c.name === className);
  if (!cls) throw new Error(t('Nepavyko suprasti, kuriai klasei šis build\'as.'));

  const sorted = variants.map((v) => ({ v, level: v.level ?? levelForPoints(v.nodes.length, data) })).sort((a, b) => a.level - b.level || a.v.nodes.length - b.v.nodes.length);
  const kept = [];
  for (const s of sorted) {
    const level = Math.max(s.level, (kept.at(-1)?.level ?? 0) + 1);
    if (level <= 100) kept.push({ ...s, level });
  }
  const final = kept.at(-1).v;
  const ascendancy = [...kept].reverse().map((s) => s.v.ascendancy).find(Boolean) ?? '';
  const lists = kept.map((s) => s.v);

  const main = orderNodes(ix.graph, cls.startNode, lists.map((v) => v.nodes), new Set(final.nodes));
  const ascStart = ascendancy ? ascendancyStart(data.tree, className, ascendancy) : null;
  const ascWanted = new Set(final.asc.filter((id) => data.tree.nodes[id].asc === ascStart?.id));
  const asc = ascStart ? orderNodes(ix.graph, ascStart.startNode, lists.map((v) => v.asc), ascWanted) : { ids: [], dropped: final.asc.length };

  const { name, titles } = namesOf(lists);
  const stages = kept.map((s, i) => {
    const fromLevel = i === 0 ? 1 : kept[i - 1].level + 1;
    const toLevel = i === kept.length - 1 ? 100 : s.level;
    return {
      fromLevel, toLevel,
      title: titles[i] || (kept.length === 1 ? tt('Visas žaidimas') : `${fromLevel}–${toLevel}`),
      skills: s.v.skills.map((k) => ({
        gem: k.gem, supports: k.supports,
        note: k.extra.length ? tt('Kartu įdėta: {0}.', k.extra.join(', ')) : '',
        ...(k.fromLevel > fromLevel ? { fromLevel: k.fromLevel } : {}),
      })),
      gear: s.v.gear.map((g) => gearRow(g, ix)),
      notes: '',
    };
  });

  const author = lists.map((v) => v.author).find(Boolean) ?? '';
  const link = lists.map((v) => v.link).find((u) => /^https:\/\//.test(u)) ?? '';
  const build = {
    ...newBuild(className),
    name: opts.name || name || (lists.length === 1 && final.name) || `${className}${ascendancy ? ` ${ascendancy}` : ''}`,
    ascendancy,
    summary: tt('Įkeltas iš kito šaltinio. Programa jo neperžiūrėjo ir žaidime neišbandė.'),
    credits: author || link ? [{ who: author || '?', what: tt('build\'o autorius; įkelta iš jo failo'), ...(link ? { url: link } : {}) }] : [],
    passives: main.ids,
    ascendancyPassives: asc.ids,
    stages,
    imported: true,
  };

  const notes = [];
  const lostPassives = lists.reduce((n, v) => n + v.unknown.passives, 0);
  const lostGems = [...new Set(lists.flatMap((v) => v.unknown.gems))];
  if (lostPassives) notes.push(t('Praleista medžio įrašų, kurių programa nepažįsta: {0}.', lostPassives));
  if (lostGems.length) notes.push(t('Praleista nepažįstamų gem\'ų: {0}.', lostGems.length));
  if (main.dropped + asc.dropped) notes.push(t('Nepavyko prijungti pasyvų taškų: {0}. Patikrink medį.', main.dropped + asc.dropped));
  if (kept.length < variants.length) notes.push(t('Praleista variantų, kurie netilpo į lygių eilę: {0}.', variants.length - kept.length));
  return { build, notes };
}
