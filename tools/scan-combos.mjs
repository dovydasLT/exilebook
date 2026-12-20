// Rank every skill by what its gem alone does at one gem level with the five best supports.
//   node tools/scan-combos.mjs [gemLevel] [--all]
// Attacks are in % of weapon damage per second, spells in raw damage per second: two separate lists.

import { readFileSync } from 'node:fs';
import { bestSupports } from '../src/core/combo.mjs';

const json = (f) => JSON.parse(readFileSync(new URL(`../data/${f}.json`, import.meta.url), 'utf8'));
const skills = json('skills');
const gems = json('gems');
const level = Number(process.argv[2]) || 20;
const shown = process.argv.includes('--all') ? 999 : 35;
const rows = { attack: [], spell: [] };
for (const g of gems) {
  const s = skills[g.name];
  if (g.kind === 'support' || !s?.parts) continue;
  const types = new Set(s.parts.flat());
  const rate = s.cooldown ? Math.max(1 / s.cooldown, 0) : types.has('Attack') ? (s.speed ?? 100) / 100 : 1 / (s.cast ?? 1);
  let base = 0;
  let label = '';
  for (const set of s.sets) {
    const at = [...(set.at?.[level - 1] ?? []), ...(set.fixed ?? [])].join('; ');
    let v = set.dmg?.[level - 1] ?? 0;
    if (!types.has('Attack')) {
      v = [...at.matchAll(/(?:Deals )?(\d+) to (\d+) (?:base )?\w+ Damage/g)].reduce((n, m) => n + (Number(m[1]) + Number(m[2])) / 2, 0);
      v += [...at.matchAll(/Deals ([\d.]+) (?:base )?\w+ [Dd]amage per second/g)].reduce((n, m) => n + Number(m[1]), 0) / rate;
    }
    if (v > base) { base = v; label = set.label ?? ''; }
  }
  if (!base) continue;
  const best = bestSupports(s, skills, { conditional: true });
  const plain = bestSupports(s, skills, { conditional: false });
  rows[types.has('Attack') ? 'attack' : 'spell'].push({ name: g.name, weapon: g.weapon, attr: g.attr.join('/'), req: g.reqLevel, label, base, rate: Math.round(rate * 100) / 100, plain: base * rate * plain.multiplier, total: base * rate * best.multiplier, x: plain.multiplier, sup: plain.names });
}
for (const [kind, list] of Object.entries(rows)) {
  console.log(`\n== ${kind}, gem level ${level} ==`);
  for (const r of list.sort((a, b) => b.plain - a.plain).slice(0, shown)) {
    console.log(`${Math.round(r.plain)} (if every condition is met ${Math.round(r.total)}) | ${r.name} [${r.label}] ${r.weapon ?? r.attr} lvl${r.req} | ${Math.round(r.base)} × ${r.rate}/s × ${r.x.toFixed(2)} | ${r.sup.join(', ')}`);
  }
}
