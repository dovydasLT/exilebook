// Which supports fit a skill, and how much damage they add together – from the game's own rules and numbers.
// It answers "what do these gems multiply to", not "what is my DPS": gear, passives, crit, overlaps and the
// number of projectiles that really hit are outside it.

/** The game writes type conditions in postfix: ["Attack","Melee","AND"]. Loose entries are alternatives. */
export function matches(expr, types) {
  const stack = [];
  for (const e of expr ?? []) {
    if (e === 'AND') stack.push([stack.pop(), stack.pop()].every(Boolean));
    else if (e === 'OR') stack.push([stack.pop(), stack.pop()].some(Boolean));
    else if (e === 'NOT') stack.push(!stack.pop());
    else stack.push(types.has(e));
  }
  return stack.some(Boolean);
}

/**
 * Can this support go into this skill? (entries of data/skills.json)
 * A minion skill also accepts what suits its minions; a meta gem passes its supports on to the skill socketed in it,
 * which we do not know here, so anything is allowed there.
 */
export function fits(skill, support) {
  if (!support?.sup) return false;
  const { allow, deny } = support.sup;
  return (skill?.parts ?? []).some((list) => {
    const types = new Set(list);
    if (types.has('Meta')) return true;
    return (!allow?.length || matches(allow, new Set([...list, ...(skill.minion ?? [])]))) && !matches(deny, types);
  });
}

/** The game allows one support of each family in a skill: tiers of one gem, but also e.g. Searing and Scouring Flame. */
export const family = (name, support) => support?.sup?.family ?? name.replace(/ (I|II|III|IV|V)$/, '');

/** Pairs in a list of supports that the game will not let sit together. */
export function clashes(names, skills) {
  const seen = new Map();
  const out = [];
  for (const n of names) {
    const f = family(n, skills[n]);
    if (seen.has(f)) out.push([seen.get(f), n]); else seen.set(f, n);
  }
  return out;
}

/**
 * Damage multiplier of a set of supports on one skill.
 * @param {any} skill
 * @param {any[]} supports
 * @param {{conditional?: boolean, ailment?: boolean}} [opts] conditional: count "only when…" bonuses; ailment: the damage is poison, bleed or ignite
 */
export function comboMultiplier(skill, supports, { conditional = true, ailment = false } = {}) {
  const types = new Set([...(skill?.parts ?? []).flat(), ...(skill?.minion ?? [])]);
  let more = 1;
  let gain = 0;
  let speed = 1;
  for (const s of supports) {
    for (const m of s?.sup?.mods ?? []) {
      if (m.when && !conditional) continue;
      if (m.need && !m.need.every((t) => types.has(t))) continue;
      if (m.any && !m.any.some((t) => types.has(t))) continue;
      if (m.kind === 'more') more *= 1 + m.v / 100;
      else if (m.kind === 'hit') { if (!ailment) more *= 1 + m.v / 100; }
      else if (m.kind === 'ailment') { if (ailment && (!m.only || types.has(m.only) || skill.ailments?.includes(m.only))) more *= 1 + m.v / 100; }
      else if (m.kind === 'gain') gain += m.v;
      else if (m.kind === 'speed') speed *= 1 + m.v / 100;
    }
  }
  return more * (1 + gain / 100) * (ailment ? 1 : speed);
}

/**
 * The strongest set of `count` supports for a skill. Greedy with swaps: good enough for five sockets.
 * @returns {{names: string[], multiplier: number}}
 */
export function bestSupports(skill, skills, { count = 5, lineage = false, ...opts } = {}) {
  const pool = Object.entries(skills).filter(([, s]) => s.sup?.mods?.length && (lineage || !s.sup.lineage) && fits(skill, s));
  const value = (set) => comboMultiplier(skill, set.map(([, s]) => s), opts);
  let chosen = [];
  const allowed = (entry, rest) => !rest.some(([n, s]) => family(n, s) === family(entry[0], entry[1]));
  while (chosen.length < count) {
    const next = pool.filter((e) => allowed(e, chosen)).map((e) => [value([...chosen, e]), e]).sort((a, b) => b[0] - a[0])[0];
    if (!next || next[0] <= value(chosen) * 1.0001) break;
    chosen.push(next[1]);
  }
  for (let improved = true; improved;) {
    improved = false;
    for (let i = 0; i < chosen.length; i++) {
      const rest = chosen.filter((_, n) => n !== i);
      const better = pool.filter((e) => allowed(e, rest)).find((e) => value([...rest, e]) > value(chosen) * 1.0001);
      if (better) { chosen = [...rest, better]; improved = true; break; }
    }
  }
  return { names: chosen.map(([n]) => n), multiplier: value(chosen) };
}
