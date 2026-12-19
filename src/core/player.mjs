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
 * @returns {{player: ReturnType<typeof emptyPlayer>, seen: Record<string, {cls: string, level: number}>}}
 */
export function replay(events) {
  let player = emptyPlayer();
  const seen = {};
  for (const e of events) {
    player = applyEvent(player, e);
    if (e.type === 'level') seen[e.name] = { cls: e.cls, level: e.level };
  }
  return { player, seen };
}

/**
 * Saved progress of one character after seeing it at `now.level`.
 * The passive pointer moves forward by the levels gained since last time and never backwards,
 * so reading the same log lines again changes nothing.
 */
export function updateCharacter(saved, now) {
  if (!saved || saved.cls !== now.cls) {
    return { cls: now.cls, level: now.level, buildId: null, passiveIndex: Math.max(0, now.level - 1), doneRewards: [] };
  }
  if (now.level <= saved.level) return saved;
  return { ...saved, level: now.level, passiveIndex: saved.passiveIndex + (now.level - saved.level) };
}

/** The build this character should use: its own choice if still valid, else the first of its class. */
export function pickBuildId(character, builds) {
  if (!character) return null;
  const sameClass = builds.filter((b) => b.class === character.cls);
  if (sameClass.some((b) => b.id === character.buildId)) return character.buildId;
  return sameClass[0]?.id ?? null;
}

/**
 * Mark a campaign reward done / not done for a character.
 * A reward that grants passive points moves the passive pointer with it.
 */
export function toggleReward(character, reward) {
  const done = character.doneRewards.includes(reward.id);
  const points = reward.kind === 'passive' ? reward.points ?? 0 : 0;
  return {
    ...character,
    doneRewards: done ? character.doneRewards.filter((id) => id !== reward.id) : [...character.doneRewards, reward.id],
    passiveIndex: Math.max(0, character.passiveIndex + (done ? -points : points)),
  };
}
