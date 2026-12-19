// Numbers behind the hover cards.

// Character level needed for a skill gem of each level (index = gem level).
const NEEDS = [1, 1, 3, 6, 10, 14, 18, 22, 26, 31, 36, 41, 46, 52, 58, 64, 66, 72, 78, 84, 90];

/** The highest skill gem level a character of `level` can use (1–20). */
export function gemLevelFor(level) {
  let best = 1;
  for (let i = 1; i < NEEDS.length; i++) if (NEEDS[i] <= level) best = i;
  return best;
}

/**
 * What a gem does at one gem level.
 * @param {any} info  one entry of data/skills.json
 * @param {number} gemLevel
 */
export function gemAt(info, gemLevel) {
  if (!info) return null;
  const pick = (list) => (list ? list[Math.min(gemLevel, list.length) - 1] : null);
  return {
    cost: info.cost ? { kind: info.cost.kind, amount: pick(info.cost.at) } : null,
    costMult: info.costMult ?? null, spirit: info.spirit ?? null, cast: info.cast ?? null, cooldown: info.cooldown ?? null, uses: info.uses ?? null,
    sets: (info.sets ?? []).map((s) => ({ label: s.label ?? null, dmg: pick(s.dmg), lines: [...(pick(s.at) ?? []), ...(s.fixed ?? [])] })),
    quality: info.quality ?? [],
  };
}
