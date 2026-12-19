// How far a character is along a build: what is done, what is left, and what to do next.
// Levels, zones and passive points come from the game log; gems, rewards and trials are ticked by the player.

import { adviceFor } from './advice.mjs';
import { gemsOfStage } from './build.mjs';
import { resolveNode } from './treegraph.mjs';
import { routeState, pointBudget } from './player.mjs';

const NEXT_PASSIVES = 3;
const NEXT_GEMS = 4;
const isCampaignZone = (code, area) => /^G\d+_/.test(code) && Boolean(area?.name);

/** One tick per socket: a skill is its own name, a support is "Skill>Support". */
export const gemKey = (skill, support) => (support ? `${skill}>${support}` : skill);

/** Mark a gem as owned / not owned. */
export function toggleGem(character, key) {
  const have = character.gems ?? [];
  return { ...character, gems: have.includes(key) ? have.filter((k) => k !== key) : [...have, key] };
}

/** Remember that the character has been in a campaign zone. Returns the same object when nothing changes. */
export function noteVisit(character, areaCode, areas) {
  const seen = character.visited ?? [];
  if (!isCampaignZone(areaCode, areas[areaCode]) || seen.includes(areaCode)) return character;
  return { ...character, visited: [...seen, areaCode] };
}

/**
 * @param {any|null} build
 * @param {{cls: string, level: number, taken?: string[], questPoints?: number, doneRewards: string[], gems?: string[], ascDone?: number, visited?: string[]}} character
 * @param {{tree: any, gems: any[], areas: Record<string, any>, campaign: any}} data
 * @param {string|null} areaCode  where the character is now
 */
export function progressFor(build, character, data, areaCode) {
  if (!build || !character || build.class !== character.cls) return { noBuild: true };
  const advice = adviceFor(build, { cls: character.cls, level: character.level, areaCode, taken: character.taken, doneRewards: character.doneRewards }, data);
  const { stage } = advice;
  const stages = build.stages ?? [];
  const stageIndex = Math.max(0, stages.indexOf(stage));

  // passives: what the character really has against what the build asks for
  const route = new Set(build.passives);
  const taken = (character.taken ?? []).filter((id) => data.tree.nodes[id] && !data.tree.nodes[id].asc);
  const { done: doneIds } = routeState(build.passives, taken);
  const done = doneIds.length;
  const total = build.passives.length;
  const nextPassives = advice.nextPassives.slice(0, NEXT_PASSIVES).map((n) => ({ ...n, name: String(n.name).trim() }));
  const extra = taken.filter((id) => !route.has(id)).map((id) => {
    const node = resolveNode(data.tree, build.class, id);
    return { id, name: String(node.name).trim(), kind: node.kind, icon: node.icon, stats: node.stats ?? [] };
  });
  const budget = pointBudget(character, data.campaign);

  // gems of the current stage, one line per socket
  const gemByName = new Map(data.gems.map((g) => [g.name, g]));
  const owned = new Set(character.gems ?? []);
  const before = new Set(stageIndex > 0 ? gemsOfStage(stages[stageIndex - 1]) : []);
  const gemItems = [];
  for (const skill of stage?.skills ?? []) {
    const fromLevel = skill.fromLevel ?? gemByName.get(skill.gem)?.reqLevel ?? 1;
    const usable = fromLevel <= character.level;
    const line = (name, support) => ({
      key: gemKey(skill.gem, support), name, skill: skill.gem, support: Boolean(support),
      have: owned.has(gemKey(skill.gem, support)), isNew: stageIndex > 0 && !before.has(name), fromLevel, usable,
    });
    gemItems.push(line(skill.gem, null));
    for (const s of skill.supports ?? []) gemItems.push(line(s, s));
  }

  // campaign rewards
  const doneRewards = new Set(character.doneRewards ?? []);
  const rewards = data.campaign.rewards;
  const byAct = data.campaign.acts.map((a) => {
    const mine = rewards.filter((r) => r.act === a.act);
    return { act: a.act, title: a.title, done: mine.filter((r) => doneRewards.has(r.id)).length, total: mine.length, open: mine.filter((r) => !doneRewards.has(r.id)) };
  });

  // zones seen in the log
  const visited = new Set(character.visited ?? []);
  const acts = new Set(data.campaign.acts.map((a) => a.act));
  const zoneCodes = Object.entries(data.areas).filter(([code, a]) => isCampaignZone(code, a) && acts.has(a.act));
  const zonesByAct = data.campaign.acts.map((a) => {
    const codes = zoneCodes.filter(([, z]) => z.act === a.act).map(([code]) => code);
    return { act: a.act, visited: codes.filter((c) => visited.has(c)).length, total: codes.length };
  });

  // ascendancy: one step per trial
  const steps = build.ascendancySteps ?? [];
  const ascDone = Math.max(0, Math.min(character.ascDone ?? 0, steps.length));
  const ascSteps = steps.map((s, i) => ({ ...s, done: i < ascDone }));

  // what to do next, most pressing first
  const choice = (r) => (r.options && build.rewardChoices?.[r.id] !== undefined ? r.options[build.rewardChoices[r.id]] : null);
  const next = [];
  for (const r of advice.rewardsHere) next.push({ type: 'reward', reward: r, choice: choice(r) });
  if (nextPassives.length) next.push({ type: 'passive', nodes: nextPassives });
  const wanted = gemItems.filter((g) => !g.have && g.usable).sort((a, b) => Number(b.isNew) - Number(a.isNew));
  for (const g of wanted.slice(0, NEXT_GEMS)) next.push({ type: 'gem', item: g });
  if (wanted.length > NEXT_GEMS) next.push({ type: 'moreGems', count: wanted.length - NEXT_GEMS });
  if (advice.rewardsMissedSoFar.length) next.push({ type: 'missed', rewards: advice.rewardsMissedSoFar });
  if (ascDone < steps.length) next.push({ type: 'ascendancy', index: ascDone, step: steps[ascDone] });

  return {
    stage, stageIndex,
    areaNote: advice.areaNote,
    passives: { done, total, next: nextPassives, extra, taken: taken.length, budget, free: budget - taken.length },
    gems: { done: gemItems.filter((g) => g.have).length, total: gemItems.length, items: gemItems },
    rewards: { done: rewards.filter((r) => doneRewards.has(r.id)).length, total: rewards.length, byAct, here: advice.rewardsHere, missed: advice.rewardsMissedSoFar },
    zones: { byAct: zonesByAct },
    ascendancy: { done: ascDone, total: steps.length, steps: ascSteps },
    next,
  };
}
