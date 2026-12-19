// What to tell the player right now: given the build and where they are, pick what matters.

import { stageForLevel, gemsOfStage } from './build.mjs';
import { resolveNode } from './treegraph.mjs';

export const NEXT_PASSIVES_SHOWN = 5;

/**
 * @param {any|null} build
 * @param {{cls: string, level: number, areaCode: string|null, passiveIndex: number, doneRewards: string[]}} state
 * @param {{tree: any, areas: Record<string, {act:number, level:number}>, campaign: {rewards: any[]}}} data
 */
export function adviceFor(build, state, data) {
  if (!build || build.class !== state.cls) return { noBuild: true };

  const stage = stageForLevel(build, state.level);
  const stages = build.stages ?? [];
  const prevStage = stages[stages.indexOf(stage) - 1] ?? null;
  const before = new Set(gemsOfStage(prevStage));
  const newGems = prevStage ? gemsOfStage(stage).filter((g) => !before.has(g)) : [];

  const from = Math.max(0, Math.min(state.passiveIndex ?? 0, build.passives.length));
  const nextPassives = build.passives.slice(from, from + NEXT_PASSIVES_SHOWN).map((id, i) => {
    const node = resolveNode(data.tree, build.class, id);
    return { n: from + i + 1, id, name: node?.name ?? id, kind: node?.kind ?? 'small', stats: node?.stats ?? [], icon: node?.icon };
  });

  const done = new Set(state.doneRewards ?? []);
  const here = data.areas[state.areaCode] ?? null;
  const open = data.campaign.rewards.filter((r) => !done.has(r.id));
  const rewardsHere = open.filter((r) => r.areaCode && r.areaCode === state.areaCode);
  const rewardsMissedSoFar = here
    ? open.filter((r) => {
        if (r.areaCode === state.areaCode) return false;
        if (r.act !== here.act) return r.act < here.act;
        const level = data.areas[r.areaCode]?.level;
        return level !== undefined && level < here.level;
      })
    : [];

  return {
    stage,
    newGems,
    nextPassives,
    passivesLeft: build.passives.length - from,
    rewardsHere,
    rewardsMissedSoFar,
    areaNote: build.areaNotes?.[state.areaCode] ?? null,
  };
}
