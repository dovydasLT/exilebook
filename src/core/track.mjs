// Who did what, read from the game log: levels, zones, and every passive point taken or refunded.
// The log names a character only when it levels up, so after each login we guess it is the same one as before
// and put things right at the next level-up if it was somebody else.

import { noteVisit } from './progress.mjs';

const KEPT_DEATHS = 40;

export const freshCharacter = (cls, level, buildId = null) => ({
  cls, level, buildId, taken: [], questPoints: 0, doneRewards: [], lootDone: [], gems: [], ascDone: 0, visited: [],
});

/** log key ("two_handed14") -> node id in our tree */
export const passiveKeys = (tree) => new Map(Object.values(tree.nodes).filter((n) => n.key).map((n) => [n.key, n.id]));

/**
 * @param {Record<string, any>} characters
 * @param {{who?: string|null, areaCode?: string|null}} [at]
 */
export function startTracking(characters = {}, { who = null, areaCode = null } = {}) {
  return { characters, who, areaCode, guess: { name: who, before: characters[who] ?? null, events: [] } };
}

/** The quest whose passive points were just handed over: the open one of this zone, or in town the only one it can be. */
function rewardFor(c, areaCode, ctx) {
  const open = ctx.campaign.rewards.filter((r) => r.kind === 'passive' && !c.doneRewards.includes(r.id));
  const here = open.filter((r) => r.areaCode === areaCode);
  if (here.length === 1) return here[0];
  const act = ctx.areas[areaCode]?.act;
  const possible = open.filter((r) => r.act === act && (c.visited ?? []).includes(r.areaCode));
  return possible.length === 1 ? possible[0] : null;
}

function applyTo(c, e, ctx) {
  if (e.type === 'area') return noteVisit(c, e.code, ctx.areas);
  if (e.type === 'points') {
    const r = rewardFor(c, e.areaCode, ctx);
    return { ...c, questPoints: (c.questPoints ?? 0) + e.points, doneRewards: r ? [...c.doneRewards, r.id] : c.doneRewards };
  }
  if (e.type === 'passive') {
    const id = ctx.keys.get(e.key);
    if (!id) return c;
    const taken = (c.taken ?? []).filter((x) => x !== id);
    if (e.taken) taken.push(id);
    const next = { ...c, taken };
    // Ascendancy points come two per trial.
    if (ctx.tree.nodes[id].asc) next.ascDone = Math.floor(taken.filter((x) => ctx.tree.nodes[x]?.asc).length / 2);
    return next;
  }
  return c;
}

/** Everything since the last login belongs to `name`, not to whoever we thought. */
export function reassign(s, name, ctx) {
  if (!s.characters[name]) return { ...s, who: name };
  if (!s.guess || s.guess.name === name) return { ...s, who: name, guess: s.guess && { ...s.guess, name } };
  const characters = { ...s.characters };
  if (s.guess.name && s.guess.before) characters[s.guess.name] = s.guess.before;
  const before = characters[name];
  characters[name] = s.guess.events.reduce((c, e) => applyTo(c, e, ctx), before);
  return { ...s, characters, who: name, guess: { ...s.guess, name, before } };
}

/**
 * @param {ReturnType<typeof startTracking>} s
 * @param {any} event from parseLogLine
 * @param {{keys: Map<string,string>, tree: any, areas: any, campaign: any}} ctx
 */
export function trackEvent(s, event, ctx) {
  if (event.type === 'login') return { ...s, guess: { name: s.who, before: s.characters[s.who] ?? null, events: [] } };

  if (event.type === 'level') {
    const prev = s.characters[event.name];
    // A lower level than before means the character was deleted and made again under the same name.
    const again = !prev || prev.cls !== event.cls || event.level < prev.level;
    const now = again ? freshCharacter(event.cls, event.level, prev?.cls === event.cls ? prev.buildId : null) : { ...prev, level: event.level };
    const next = reassign({ ...s, characters: { ...s.characters, [event.name]: now } }, event.name, ctx);
    return { ...next, guess: null }; // from here until the next login we know who it is
  }

  if (event.type === 'death') {
    // A death names the character, which also settles who is being played.
    const next = s.characters[event.name] ? reassign(s, event.name, ctx) : s;
    const c = next.characters[event.name];
    if (!c) return s;
    const deaths = [...(c.deaths ?? []), { at: event.time, zone: s.areaCode, level: c.level }].slice(-KEPT_DEATHS);
    return { ...next, guess: null, characters: { ...next.characters, [event.name]: { ...c, deaths } } };
  }

  if (event.type !== 'area' && event.type !== 'passive' && event.type !== 'points') return s;
  const areaCode = event.type === 'area' ? event.code : s.areaCode;
  const e = { ...event, areaCode };
  const guess = s.guess && { ...s.guess, events: [...s.guess.events, e] };
  const c = s.characters[s.who];
  if (!c) return { ...s, areaCode, guess };
  const next = applyTo(c, e, ctx);
  return { ...s, areaCode, guess, characters: next === c ? s.characters : { ...s.characters, [s.who]: next } };
}

/**
 * First start with this log, or "read it all again": what the log knows wins for levels and points,
 * what only the player knows (build, gems, ticks) is kept.
 */
export function mergeFromLog(saved, fresh) {
  if (!saved || saved.cls !== fresh.cls) return fresh;
  const union = (a, b) => [...new Set([...(a ?? []), ...(b ?? [])])];
  const { passiveIndex, ...mine } = saved; // the old counter; the list of points replaces it
  return {
    ...fresh, ...mine, level: fresh.level, taken: fresh.taken, questPoints: fresh.questPoints,
    ascDone: Math.max(saved.ascDone ?? 0, fresh.ascDone), doneRewards: union(saved.doneRewards, fresh.doneRewards), visited: union(saved.visited, fresh.visited), deaths: fresh.deaths ?? saved.deaths,
  };
}
