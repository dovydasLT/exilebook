// What matters most right now. Everything the app knows is ranked into one list of moves: the first is shown big,
// the rest small. Beside it, what is coming at the next levels, and what was forgotten.

import { resolveNode } from './treegraph.mjs';

// Character level at which each ascendancy trial is normally within reach.
export const TRIAL_LEVELS = [22, 38, 65, 78];

/**
 * @param {object} p
 * @param {any} p.progress  from progressFor (with a build)
 * @param {any} p.go        from whereToGo
 * @param {any} p.character
 * @returns {{type: 'passive'|'here'|'gem'|'trial'|'travel', [k: string]: any}[]}
 */
export function movesFor({ progress, go, character }) {
  const moves = [];
  const { passives, gems, ascendancy } = progress;
  // A point in the pocket is power for free, and takes two seconds.
  if (passives.free > 0 && passives.next[0]) moves.push({ type: 'passive', node: passives.next[0], free: passives.free });
  const here = go.inZone.filter((s) => s.good >= 2);
  // In town everybody has something for you, mostly later; out in a zone it is here or never.
  const now = go.inTown ? [] : here.filter((s) => s.once);
  for (const spot of now) moves.push({ type: 'here', spot });
  for (const item of gems.items.filter((g) => !g.support && g.isNew && g.usable && !g.have)) moves.push({ type: 'gem', item });
  const due = TRIAL_LEVELS.filter((l) => character.level >= l).length;
  if (ascendancy.total && ascendancy.done < Math.min(due, ascendancy.total)) moves.push({ type: 'trial', index: ascendancy.done, step: ascendancy.steps[ascendancy.done] });
  if (go.target) moves.push({ type: 'travel', ...go.target });
  // Vendors and farm spots never run out, so they must not block the top of the list.
  for (const spot of here.filter((s) => !now.includes(s))) moves.push({ type: 'here', spot });
  for (const t of go.more) moves.push({ type: 'travel', ...t });
  return moves;
}

/**
 * What the next levels bring, one entry per level.
 * @returns {{level: number, items: {kind: 'passive'|'gem'|'weapon', name: string, node?: any, gem?: string, item?: any}[]}[]}
 */
export function aheadFor({ build, character, progress, weapon, data, count = 6 }) {
  const byLevel = new Map();
  const add = (level, item) => { if (level > character.level && level <= 100) byLevel.set(level, [...(byLevel.get(level) ?? []), item]); };
  const have = new Set(character.taken ?? []);
  const free = Math.max(0, progress.passives.free);
  // One point per level. Small points are named only for the very next level; after that only what is worth waiting for.
  build.passives.filter((id) => !have.has(id)).slice(free).forEach((id, i) => {
    const node = resolveNode(data.tree, build.class, id);
    if (i === 0 || node.kind === 'notable' || node.kind === 'keystone') add(character.level + 1 + i, { kind: 'passive', name: String(node.name).trim(), node });
  });
  const need = new Map(data.gems.map((g) => [g.name, g.reqLevel ?? 1]));
  const seen = new Set();
  for (const stage of build.stages.slice(progress.stageIndex)) {
    for (const s of stage.skills) {
      const level = Math.max(stage.fromLevel, s.fromLevel ?? need.get(s.gem) ?? 1);
      if (!seen.has(s.gem)) { seen.add(s.gem); add(level, { kind: 'gem', name: s.gem, gem: s.gem }); }
    }
  }
  if (weapon?.next) add(weapon.next.level, { kind: 'weapon', name: weapon.next.name, item: weapon.next });
  const rank = { gem: 0, weapon: 1, passive: 2 };
  return [...byLevel].sort((a, b) => a[0] - b[0]).slice(0, count).map(([level, items]) => ({ level, items: items.sort((a, b) => rank[a.kind] - rank[b.kind]) }));
}

/** Things that quietly cost power: permanent rewards left behind, points spent outside the build. */
export function forgottenFor({ progress, go }) {
  const left = [go.target, ...go.more].filter((t) => t?.spot.reward);
  return {
    rewards: progress.rewards.missed,
    nearest: left[0] ?? null,
    extraPoints: progress.passives.extra.length,
  };
}
