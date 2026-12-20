// Who is playing and where, pieced together from log events; plus the per-character progress we keep.

export function emptyPlayer() {
  return { name: null, cls: null, level: null, areaCode: null, areaLevel: null, areaName: null };
}

/** @returns a new player object with the event applied */
export function applyEvent(player, event) {
  switch (event?.type) {
    case 'level':
      return { ...player, name: event.name, cls: event.cls, level: event.level };
    case 'area':
      return { ...player, areaCode: event.code, areaLevel: event.areaLevel, areaName: null };
    case 'scene':
      return { ...player, areaName: event.name };
    default:
      return player;
  }
}

/**
 * Run a list of events (e.g. the tail of the log at start-up).
 * @returns {ReturnType<typeof emptyPlayer>}
 */
export const replay = (events) => events.reduce(applyEvent, emptyPlayer());

/** The build this character should use: its own choice if still valid, else the easiest of its class. */
export function pickBuildId(character, builds) {
  if (!character) return null;
  const sameClass = builds.filter((b) => b.class === character.cls);
  if (sameClass.some((b) => b.id === character.buildId)) return character.buildId;
  // Nobody has chosen yet: start with the one that is simplest and cheapest to play.
  const easy = (b) => (b.ratings?.ease ?? 0) + (b.ratings?.budget ?? 0);
  return [...sameClass].sort((a, b) => easy(b) - easy(a))[0]?.id ?? null;
}

/** Mark a campaign reward done / not done for a character. */
export function toggleReward(character, reward) {
  const have = character.doneRewards ?? [];
  return { ...character, doneRewards: have.includes(reward.id) ? have.filter((id) => id !== reward.id) : [...have, reward.id] };
}

/** Where a character stands on a build's route, from the points it really has. */
export function routeState(route, taken = []) {
  const have = new Set(taken);
  return { done: route.filter((id) => have.has(id)), next: route.filter((id) => !have.has(id)) };
}

/** Mark one point taken, or not taken. Any point, in any order: the player may have spent it differently from the build. */
export function toggleTaken(character, id) {
  const taken = character.taken ?? [];
  return taken.includes(id) ? taken.filter((x) => x !== id) : [...taken, id];
}

/** One step along the route: +1 takes the next point of the build, -1 gives the furthest one back. */
export function stepTaken(character, route, delta) {
  const taken = character.taken ?? [];
  const { done, next } = routeState(route, taken);
  if (delta > 0) return next.length ? [...taken, next[0]] : taken;
  return done.length ? taken.filter((x) => x !== done.at(-1)) : taken;
}

/** Passive points a character has to spend: one per level after the first, plus what quests gave. */
export function pointBudget(character, campaign) {
  const ticked = new Set(character.doneRewards ?? []);
  const fromTicks = campaign.rewards.filter((r) => r.kind === 'passive' && ticked.has(r.id)).reduce((n, r) => n + (r.points ?? 0), 0);
  return Math.max(0, character.level - 1) + Math.max(character.questPoints ?? 0, fromTicks);
}
