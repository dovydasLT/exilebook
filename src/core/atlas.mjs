// Where to go for loot: the campaign's zones as a graph, the way from here to there, and which spot is worth it now.
// Only what the player could look up anyway: zones, their links and known rewards. Never the layout of a zone
// nobody has walked yet – those are random, and showing one would be cheating.

const CONFIDENCE = { confirmed: 3, single: 1, old: -4 };
const SEEN = 8;
const ENDGAME_LEVEL = 65;
const LEVELS_AHEAD = 2; // how far above the character a zone may be

/** Some zones exist twice under different codes (The Halani Gates, Arastas…); the map shows one of them. */
export const placeOf = (world, code) => world.alias?.[code] ?? (world.zones[code] ? code : null);

/** Map places really entered: a second code of a zone counts only when it is the same place, waypoint and all. */
export const reached = (world, visited = []) => new Set(visited.filter((v) => world.zones[v] || world.sameWaypoint?.includes(v)).map((v) => placeOf(world, v)));

/**
 * Shortest way to a zone, or null while the story keeps it shut. A waypoint already touched can be used from anywhere and costs one step.
 * @param {{zones: Record<string, {links: string[], wp?: boolean, town?: boolean}>, alias?: Record<string,string>}} world
 * @param {string|null} from
 * @param {string} to
 * @param {string[]} visited
 * @returns {{waypoint: string|null, walk: string[]}|null} walk = zones to enter, the last one being `to`
 */
export function wayTo(world, from, to, visited = []) {
  const start = placeOf(world, from);
  const goal = placeOf(world, to);
  if (!goal) return null;
  if (start === goal) return { waypoint: null, walk: [] };
  const seen = new Map(); // zone -> {prev, waypoint}
  const queue = [];
  const add = (zone, prev, waypoint, cost) => { if (!seen.has(zone)) { seen.set(zone, { prev, waypoint }); queue.push([zone, cost]); } };
  if (start) add(start, null, null, 0);
  const been = reached(world, visited);
  const ways = [...been].filter((v) => world.zones[v].wp);
  const open = (n) => been.has(n) || !world.zones[n].needs || been.has(world.zones[n].needs);
  let opened = false;
  for (let i = 0; i < queue.length || !opened; i++) {
    // After everything one step away has been queued, the waypoints join in: walking wins a tie.
    if (!opened && (i >= queue.length || queue[i][1] >= 1)) {
      opened = true;
      for (const w of ways) add(w, null, w, 1);
      if (i >= queue.length) break;
    }
    const [zone, cost] = queue[i];
    if (zone === goal) break;
    for (const n of world.zones[zone].links) if (open(n) || world.zones[n].needs === zone) add(n, zone, null, cost + 1);
  }
  if (!seen.has(goal)) return null;
  const walk = [];
  let at = goal;
  while (at) {
    const { prev, waypoint } = seen.get(at);
    if (waypoint) return { waypoint, walk };
    if (!prev) break;
    walk.unshift(at);
    at = prev;
  }
  return { waypoint: null, walk };
}

/** Campaign rewards and loot spots in one list; `done` says whether this character has it. */
export function spotsOf(data, character) {
  const rewards = new Set(character?.doneRewards ?? []);
  const looted = new Set(character?.lootDone ?? []);
  const fromRewards = data.campaign.rewards.map((r) => ({
    id: r.id, zone: r.areaCode, from: data.areas[r.areaCode]?.level ?? 1, to: 100, kind: 'reward', once: true,
    what: r.options ? `${r.reward} ${r.options.join(' / ')}` : r.reward, how: r.what, good: 3, confidence: r.verified === false ? 'single' : 'confirmed', sources: [], reward: r, done: rewards.has(r.id),
  }));
  return [...fromRewards, ...data.loot.loot.map((l) => ({ ...l, done: l.once && looted.has(l.id) }))];
}

/**
 * What to go for right now.
 * @param {{world: any, loot: any, campaign: any, areas: any}} data
 * @param {{level: number, visited?: string[], doneRewards?: string[], lootDone?: string[]}} character
 * @param {string|null} areaCode
 */
export function whereToGo(data, character, areaCode) {
  const { world } = data;
  const here = placeOf(world, areaCode);
  const visited = character.visited ?? [];
  const act = Math.max(1, ...[...visited, areaCode].map((c) => world.zones[placeOf(world, c)]?.act ?? 0));
  const spots = spotsOf(data, character).filter((s) => !s.done);
  const fits = (s) => character.level >= s.from - LEVELS_AHEAD && character.level <= s.to;
  const at = (s) => (areaCode && s.zone === areaCode) || (here && placeOf(world, s.zone) === here);

  const inZone = spots.filter((s) => s.zone && at(s) && fits(s)).sort((a, b) => b.good - a.good);
  const elsewhere = [];
  for (const s of spots) {
    if (!s.zone || at(s) || !fits(s)) continue;
    const zone = world.zones[placeOf(world, s.zone)];
    if (!zone || zone.town || zone.act > act || zone.level > character.level + LEVELS_AHEAD) continue;
    const way = wayTo(world, areaCode, s.zone, visited);
    if (!way) continue;
    const been = s.once && !s.reward && visited.includes(s.zone); // walked through already: most likely picked up, only not ticked
    const steps = way.walk.length + (way.waypoint ? 1 : 0);
    const score = s.good * 10 + (CONFIDENCE[s.confidence] ?? 0) + (s.once ? 3 : 0) - (been ? SEEN : 0) - steps * 2 - Math.max(0, character.level - zone.level) * 0.4;
    elsewhere.push({ spot: s, way, steps, score, been: s.once && visited.includes(s.zone) });
  }
  elsewhere.sort((a, b) => b.score - a.score || a.spot.id.localeCompare(b.spot.id));
  const farm = elsewhere.filter((e) => !e.spot.once);
  // Places that are not on the campaign map: league battles, maps, bosses, and things tied to no zone at all.
  const worth = (s) => s.good * 10 + (CONFIDENCE[s.confidence] ?? 0) + (s.once ? 3 : 0) + (character.level >= s.from ? 2 : 0);
  const offMap = spots.filter((s) => !at(s) && !(s.zone && placeOf(world, s.zone)) && fits(s)).sort((a, b) => worth(b) - worth(a) || a.from - b.from);
  if (character.level >= ENDGAME_LEVEL && offMap.length) elsewhere.unshift({ spot: offMap[0], way: null, steps: 0, score: Infinity });
  return {
    act, here, inZone, inTown: Boolean(here && world.zones[here].town),
    target: elsewhere[0] ?? null,
    more: elsewhere.slice(1, 5),
    farm: farm[0] ?? null,
    offMap,
    hint: data.loot.hints[areaCode] ?? data.loot.hints[here] ?? null,
    advice: data.loot.advice.filter((a) => character.level >= a.from && character.level <= a.to),
  };
}
