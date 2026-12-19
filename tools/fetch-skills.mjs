// Numbers for the hover cards: what a gem does at each level, and the fixed modifier printed on each item base.
// Run after fetch-data and fetch-art:  npm run skills
// Source: repoe-fork.github.io/poe2 (generated from game files, data © Grinding Gear Games)

import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { cleanText } from './fetch-data.mjs';

const ROOT = new URL('../', import.meta.url);
const REPOE = 'https://repoe-fork.github.io/poe2';
const CACHE = process.env.EXILEBOOK_CACHE;
export const MAX_LEVEL = 20;

async function getJson(name) {
  const cached = `${CACHE}/repoe/${name}.json`;
  if (CACHE && existsSync(cached)) return JSON.parse(await readFile(cached, 'utf8'));
  const res = await fetch(`${REPOE}/${name}.min.json`, { headers: { 'User-Agent': 'exilebook-data-fetch' } });
  if (!res.ok) throw new Error(`${res.status} – ${name}`);
  return res.json();
}

const round = (n) => Math.round(n * 100) / 100;
const tidy = (s) => cleanText(s).replace(/\s*\n\s*/g, ' ').trim();

/** The lines of one stat set at one gem level, in the order the game prints them. */
function linesAt(set, level) {
  const text = { ...set.static?.stat_text, ...set.per_level?.[level]?.stat_text };
  const order = set.static?.tooltip_order ?? [];
  const keys = Object.keys(text).filter((k) => text[k]);
  const at = (k) => { const i = order.indexOf(k); return i < 0 ? 999 : i; };
  return keys.sort((a, b) => at(a) - at(b)).map((k) => tidy(text[k]));
}

/** Quality lines are templates: "{stat}% more X" with the value per 1% quality in thousandths. Shown for 20% quality. */
export function qualityLine(q) {
  const value = Object.values(q.stats ?? {})[0];
  if (value === undefined) return null;
  return tidy(q.stat.replace(/\{([^}]*)\}/g, (_, expr) => {
    let n = (value * 20) / 1000;
    if (/divide_by_ten/.test(expr)) n /= 10;
    if (/milliseconds_to_seconds/.test(expr)) n /= 1000;
    if (/divide_by_one_hundred/.test(expr)) n /= 100;
    return String(round(n));
  }));
}

/**
 * @param {string[]} ids skills a gem grants; the first one carries cost and cooldown
 * @param {Record<string, any>} skills
 */
export function skillInfo(ids, skills) {
  const parts = ids.map((id) => skills[id]).filter(Boolean);
  if (!parts.length) return null;
  const main = parts[0];
  const info = {};
  const st = main.static ?? {};
  if (st.cost_multiplier && st.cost_multiplier !== 100) info.costMult = st.cost_multiplier;
  if (main.active_skill && main.cast_time && !main.active_skill.types.includes('Attack') && main.active_skill.is_manually_casted) info.cast = round(main.cast_time / 1000);
  if (st.cooldown) info.cooldown = round(st.cooldown / 1000);
  if (st.stored_uses > 1) info.uses = st.stored_uses;
  const levels = main.is_support ? 1 : MAX_LEVEL;

  const cost = [];
  let kind = null;
  for (let l = 1; l <= levels; l++) {
    const c = main.per_level?.[l]?.costs ?? st.costs;
    if (c) kind ??= Object.keys(c)[0];
    cost.push(c?.[kind] ?? null);
  }
  if (kind) info.cost = { kind, at: cost };
  const spirit = main.per_level?.[levels]?.reservations?.spirit ?? st.reservations?.spirit;
  if (spirit) info.spirit = spirit;

  info.sets = [];
  for (const part of parts) {
    for (const set of part.stat_sets ?? []) {
      const label = set.label?.[1];
      if (label === 'Hidden') continue;
      const out = {};
      if (label) out.label = label;
      const scales = Object.values(set.per_level ?? {}).some((p) => p.damage_multiplier !== undefined);
      if (scales) out.dmg = Array.from({ length: levels }, (_, i) => set.per_level[i + 1]?.damage_multiplier ?? 100);
      const perLevel = Array.from({ length: levels }, (_, i) => linesAt(set, i + 1));
      const fixed = perLevel[0].filter((line) => perLevel.every((ls) => ls.includes(line)));
      if (fixed.length) out.fixed = fixed;
      const moving = perLevel.map((ls) => ls.filter((line) => !fixed.includes(line)));
      if (moving.some((ls) => ls.length)) out.at = moving;
      if (out.dmg || out.fixed || out.at) info.sets.push(out);
    }
  }
  const quality = [...new Set(parts.flatMap((p) => p.stat_sets ?? []).flatMap((s) => s.static?.quality_stats ?? []).map(qualityLine).filter(Boolean))];
  if (quality.length) info.quality = quality.slice(0, 3);
  return info;
}

async function main() {
  const gems = JSON.parse(await readFile(new URL('data/gems.json', ROOT), 'utf8'));
  const [skills, skillGems, bases, mods] = [await getJson('skills'), await getJson('skill_gems'), await getJson('base_items'), await getJson('mods')];
  const byName = new Map();
  for (const g of Object.values(skillGems)) {
    const name = g.base_item?.display_name;
    if (name && (!byName.has(name) || g.base_item.release_state === 'released')) byName.set(name, g);
  }
  const out = {};
  for (const g of gems) {
    const info = skillInfo(byName.get(g.name)?.grants_skills ?? [], skills);
    if (info) out[g.name] = info;
  }
  await writeFile(new URL('data/skills.json', ROOT), JSON.stringify(out));

  const art = JSON.parse(await readFile(new URL('data/art.json', ROOT), 'utf8'));
  const implicits = new Map(Object.values(bases).filter((b) => b.release_state === 'released').map((b) => [`${b.item_class}|${b.name}`, (b.implicits ?? []).map((id) => mods[id]?.text).filter(Boolean).map(tidy)]));
  let n = 0;
  for (const [cls, list] of Object.entries(art.items)) for (const item of list) {
    const lines = implicits.get(`${cls}|${item.name}`);
    if (lines?.length) { item.implicit = lines; n++; } else delete item.implicit;
  }
  await writeFile(new URL('data/art.json', ROOT), JSON.stringify(art));
  console.log(`paruošta: ${Object.keys(out).length} gem'ų skaičiai, ${n} bazių su implicit`);
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) await main();
