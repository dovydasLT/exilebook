// Items as the game itself describes them: the text it puts on the clipboard when the player presses Ctrl+C
// (or Ctrl+Alt+C) over an item. Parsing that text is the only way this app ever sees gear.

import { stageForLevel } from './build.mjs';
import { baseLadder, itemClassesOf } from './gear.mjs';

// Item class as printed on an item -> where it is worn.
const SLOT = {
  Helmets: 'helmet', 'Body Armours': 'body', Gloves: 'gloves', Boots: 'boots', Belts: 'belt', Amulets: 'amulet', Rings: 'ring',
  'Life Flasks': 'lifeFlask', 'Mana Flasks': 'manaFlask', Charms: 'charm',
  Quivers: 'offhand', Foci: 'offhand', 'Tower Shields': 'offhand', Targes: 'offhand', Bucklers: 'offhand', 'Crest Shields': 'offhand',
};
const WEAPONS = ['One Hand Swords', 'Two Hand Swords', 'One Hand Axes', 'Two Hand Axes', 'One Hand Maces', 'Two Hand Maces', 'Daggers', 'Claws', 'Spears', 'Flails',
  'Quarterstaves', 'Bows', 'Crossbows', 'Wands', 'Staves', 'Sceptres', 'Talismans', 'Traps'];
for (const w of WEAPONS) SLOT[w] = 'weapon';

// The same classes as our data files name them.
const DATA_CLASS = {
  'One Hand Sword': 'One Hand Swords', 'Two Hand Sword': 'Two Hand Swords', 'One Hand Axe': 'One Hand Axes', 'Two Hand Axe': 'Two Hand Axes', 'One Hand Mace': 'One Hand Maces',
  'Two Hand Mace': 'Two Hand Maces', Dagger: 'Daggers', Claw: 'Claws', Spear: 'Spears', Flail: 'Flails', Warstaff: 'Quarterstaves', Bow: 'Bows', Crossbow: 'Crossbows', Wand: 'Wands',
  Staff: 'Staves', Sceptre: 'Sceptres', Talisman: 'Talismans', TrapTool: 'Traps', 'Body Armour': 'Body Armours', Helmet: 'Helmets', Gloves: 'Gloves', Boots: 'Boots', Buckler: 'Bucklers',
  Targe: 'Targes', CrestShield: 'Crest Shields', TowerShield: 'Tower Shields', Focus: 'Foci', Quiver: 'Quivers', Ring: 'Rings', Amulet: 'Amulets', Belt: 'Belts',
};
export const printedClass = (dataClass) => DATA_CLASS[dataClass] ?? dataClass;
const dataClassOf = (printed) => Object.keys(DATA_CLASS).find((k) => DATA_CLASS[k] === printed) ?? null;

export const SLOTS = ['weapon', 'offhand', 'weapon2', 'offhand2', 'weapon3', 'offhand3', 'helmet', 'body', 'gloves', 'boots', 'belt', 'amulet', 'ring1', 'ring2',
  'lifeFlask', 'charm1', 'charm2', 'charm3', 'manaFlask'];
// Kinds worn more than once, and the places they go.
const MANY = { ring: ['ring1', 'ring2'], charm: ['charm1', 'charm2', 'charm3'] };

// Weapon sets. The game lets a character carry several and swaps them per skill; set 1 keeps the plain slot names.
export const WEAPON_SETS = [1, 2, 3];
export const setSlot = (kind, set = 1) => (set > 1 ? `${kind}${set}` : kind);
/** { kind: 'weapon', set: 2 } for "weapon2"; null for a slot that does not belong to a weapon set. */
export const setOfSlot = (slot) => { const m = /^(weapon|offhand)([23])?$/.exec(slot ?? ''); return m ? { kind: m[1], set: Number(m[2] ?? 1) } : null; };
// Classes that fill both hands. A bow does too, but it still takes a quiver.
const BOTH_HANDS = new Set(['Two Hand Swords', 'Two Hand Axes', 'Two Hand Maces', 'Quarterstaves', 'Crossbows', 'Staves', 'Talismans']);

/**
 * The weapon sets a stage asks for, in the order its gear rows name the weapons: every different weapon class is a set of
 * its own, and an off-hand class joins the first set that has a free hand (a quiver joins the bow).
 * @returns {{weapons: string[], offhands: string[]}[]}  printed item classes, at most three sets
 */
export function weaponSets(stage) {
  const classes = [...new Set((stage?.gear ?? []).flatMap((row) => itemClassesOf(row)).map((r) => printedClass(r.cls)))];
  const sets = classes.filter((c) => SLOT[c] === 'weapon').slice(0, WEAPON_SETS.length).map((c) => ({ weapons: [c], offhands: [] }));
  for (const c of classes.filter((x) => SLOT[x] === 'offhand')) {
    const home = sets.find((set) => (c === 'Quivers' ? set.weapons[0] === 'Bows' : set.weapons[0] !== 'Bows' && !BOTH_HANDS.has(set.weapons[0])));
    if (home) home.offhands.push(c);
  }
  return sets;
}

/** Which weapon set (1–3) an item belongs to for this build. An item the build names nowhere goes to set 1. */
export function weaponSetFor(item, sets = []) {
  const kind = slotOf(item);
  const at = sets.findIndex((set) => (kind === 'weapon' ? set.weapons : set.offhands).includes(item.cls));
  return at < 0 ? 1 : at + 1;
}
export const slotOf = (item) => SLOT[item?.cls] ?? null;
export const isItemText = (text) => typeof text === 'string' && /^Item Class: \S/.test(text.trimStart()) && text.includes('--------');

const num = (s) => Number(s);
const avg = ([a, b]) => (a + b) / 2;

// What a line of text adds to an item's numbers: [pattern, (stats, ...captures) => void]
const MODS = [
  [/^\+(\d+) to maximum Life$/, (s, n) => { s.life += num(n); }],
  [/^\+(\d+) to maximum Mana$/, (s, n) => { s.mana += num(n); }],
  [/^\+(\d+)% to (Fire|Cold|Lightning|Chaos) Resistance$/, (s, n, kind) => { s[kind.toLowerCase()] += num(n); }],
  [/^\+(\d+)% to all Elemental Resistances$/, (s, n) => { s.fire += num(n); s.cold += num(n); s.lightning += num(n); }],
  [/^(\d+)% increased Movement Speed$/, (s, n) => { s.move += num(n); }],
  [/^\+(\d+) to (Strength|Dexterity|Intelligence)$/, (s, n, a) => { s[a.slice(0, 3).toLowerCase()] += num(n); }],
  [/^\+(\d+) to all Attributes$/, (s, n) => { s.str += num(n); s.dex += num(n); s.int += num(n); }],
  [/^\+(\d+) to Spirit$/, (s, n) => { s.spirit += num(n); }],
  [/^\+(\d+) to Level of all (\w+) Skills$/, (s, n, kind) => { s.levels[kind] = (s.levels[kind] ?? 0) + num(n); }],
  [/^(\d+)% increased Spell Damage$/, (s, n) => { s.spellPct += num(n); }],
  [/^(\d+)% increased (?:Fire|Cold|Lightning|Chaos|Elemental) Damage$/, (s, n) => { s.spellPct += num(n) * 0.7; }],
  [/^Gain (\d+)% of Damage as Extra \w+ Damage$/, (s, n) => { s.extra += num(n); }],
  [/^(\d+)% increased Cast Speed$/, (s, n) => { s.cast += num(n); }],
  [/^(\d+)% increased Attack Speed$/, (s, n) => { s.attackSpeed += num(n); }],
  [/^Minions deal (\d+)% increased Damage$/, (s, n) => { s.minionPct += num(n); }],
  [/^(\d+)% increased Rarity of Items found$/, (s, n) => { s.rarity += num(n); }],
];
const emptyStats = () => ({ life: 0, mana: 0, fire: 0, cold: 0, lightning: 0, chaos: 0, move: 0, str: 0, dex: 0, int: 0, spirit: 0, levels: {}, spellPct: 0, extra: 0, cast: 0, attackSpeed: 0, minionPct: 0, rarity: 0 });

/**
 * @param {string} text  what the game copied
 * @param {Record<string, {name: string, level: number}[]>} [bases]  data.art.items, to tell the base apart from a magic item's name
 * @returns {null | {cls: string, rarity: string, name: string, base: string, baseLevel: number|null, ilvl: number|null, quality: number, sockets: number, runes: number,
 *   req: {level: number, str: number, dex: number, int: number}, phys: number[]|null, ele: number[][], aps: number|null, crit: number|null,
 *   armour: number, evasion: number, es: number, mods: string[], stats: ReturnType<typeof emptyStats>, unidentified: boolean, corrupted: boolean, text: string}}
 */
export function parseItem(text, bases = null) {
  if (!isItemText(text)) return null;
  const lines = text.replace(/\r/g, '').trim().split('\n').map((l) => l.trim());
  const cut = lines.indexOf('--------');
  const head = lines.slice(0, cut);
  const cls = head[0].slice('Item Class: '.length);
  const rarity = (head.find((l) => l.startsWith('Rarity: ')) ?? 'Rarity: Normal').slice(8);
  const names = head.filter((l) => !/^(Item Class|Rarity): /.test(l));
  const item = {
    cls, rarity, name: names[0] ?? '', base: names.at(-1) ?? '', baseLevel: null, ilvl: null, quality: 0, sockets: 0, runes: 0,
    req: { level: 0, str: 0, dex: 0, int: 0 }, phys: null, ele: [], aps: null, crit: null, armour: 0, evasion: 0, es: 0,
    mods: [], stats: emptyStats(), unidentified: false, corrupted: false, text: text.trim(),
  };
  const known = bases?.[dataClassOf(cls)] ?? [];
  // "Crackling Temple Maul of the Brute": the base is the longest known name inside it.
  const base = known.filter((b) => item.base.includes(b.name)).sort((a, b) => b.name.length - a.name.length)[0];
  if (base) { item.base = base.name; item.baseLevel = base.level; }

  for (const raw of lines.slice(cut)) {
    if (!raw || raw === '--------' || raw.startsWith('{') || raw.startsWith('Note:')) continue;
    let m;
    if ((m = /^Quality: \+(\d+)%/.exec(raw))) item.quality = num(m[1]);
    else if ((m = /^Physical Damage: (\d+)-(\d+)/.exec(raw))) item.phys = [num(m[1]), num(m[2])];
    else if (/^(Elemental|Fire|Cold|Lightning|Chaos) Damage: /.test(raw)) item.ele.push(...[...raw.matchAll(/(\d+)-(\d+)/g)].map((x) => [num(x[1]), num(x[2])]));
    else if ((m = /^Critical Hit Chance: ([\d.]+)%/.exec(raw))) item.crit = num(m[1]);
    else if ((m = /^Attacks per Second: ([\d.]+)/.exec(raw))) item.aps = num(m[1]);
    else if ((m = /^Armour: (\d+)/.exec(raw))) item.armour = num(m[1]);
    else if ((m = /^Evasion Rating: (\d+)/.exec(raw))) item.evasion = num(m[1]);
    else if ((m = /^Energy Shield: (\d+)/.exec(raw))) item.es = num(m[1]);
    else if ((m = /^Item Level: (\d+)/.exec(raw))) item.ilvl = num(m[1]);
    else if ((m = /^Sockets: (.+)/.exec(raw))) item.sockets = (m[1].match(/S/g) ?? []).length;
    else if (raw === 'Unidentified') item.unidentified = true;
    else if (raw === 'Corrupted') item.corrupted = true;
    else if (/^(Requires|Requirements):?/.test(raw) || /^(Level|Str|Dex|Int): \d+/.test(raw)) {
      const clean = raw.replace(/\((unmet|augmented)\)/g, '');
      if ((m = /Level:? (\d+)/.exec(clean))) item.req.level = num(m[1]);
      for (const [key, re] of [['str', /(\d+)\s+Str|Str: (\d+)/], ['dex', /(\d+)\s+Dex|Dex: (\d+)/], ['int', /(\d+)\s+Int|Int: (\d+)/]]) {
        if ((m = re.exec(clean))) item.req[key] = num(m[1] ?? m[2]);
      }
    } else if (/^[A-Z][A-Za-z ]+: /.test(raw) && !/^Adds /.test(raw)) {
      // another property line (Block chance, Reload Time, Grants Skill…): not something we weigh
    } else {
      // Ctrl+Alt+C adds the roll range after each number: "+8(5-8) to Strength"
      const line = raw.replace(/(-?\d+(?:\.\d+)?)\(-?[\d.]+--?[\d.]+\)/g, '$1').replace(/ \((rune|implicit|enchant|desecrated|fractured|crafted)\)$/, (tag, kind) => { if (kind === 'rune') item.runes += 1; return ''; });
      item.mods.push(line);
      for (const [re, add] of MODS) { const hit = re.exec(line); if (hit) { add(item.stats, ...hit.slice(1)); break; } }
    }
  }
  return item;
}

export const physDps = (item) => (item?.phys && item.aps ? avg(item.phys) * item.aps : 0);
export const eleDps = (item) => (item?.aps ? item.ele.reduce((n, r) => n + avg(r), 0) * item.aps : 0);

/**
 * What this build needs from gear at this level.
 * @returns {{kind: 'attack'|'spell'|'minion', physOnly: boolean, weapons: string[], defence: string|null, skillKind: string}}
 */
export function profileFor(build, level, data) {
  const stage = stageForLevel(build, level);
  const main = stage?.skills[0];
  const types = new Set([...(data.skills?.[main?.gem]?.parts ?? []).flat(), ...(data.skills?.[main?.gem]?.minion ?? [])]);
  const kind = types.has('CreatesMinion') ? 'minion' : types.has('Attack') ? 'attack' : types.has('Spell') ? 'spell' : 'attack';
  const rows = (stage?.gear ?? []).flatMap((row) => itemClassesOf(row));
  const weapons = [...new Set(rows.map((r) => printedClass(r.cls)).filter((c) => SLOT[c] === 'weapon'))];
  const defence = rows.find((r) => r.attr)?.attr ?? null;
  const skillKind = kind === 'minion' ? 'Minion' : kind === 'spell' ? 'Spell' : types.has('Projectile') && !types.has('Melee') ? 'Projectile' : 'Melee';
  return { kind, physOnly: (main?.supports ?? []).some((s) => /Brutality/.test(s)), weapons, defence, skillKind, sets: weaponSets(stage) };
}

const RES = ['fire', 'cold', 'lightning'];
const levelsFor = (item, profile) => (item.stats.levels[profile.skillKind] ?? 0) + (profile.kind === 'attack' ? item.stats.levels.Attack ?? 0 : 0);

/**
 * One number for "how good is this for the build". Only for comparing two items of the same slot.
 * @param {any} item
 * @param {ReturnType<typeof profileFor>} profile
 * @param {{fire: number, cold: number, lightning: number}} [resFromRest]  resistances from every other slot; decides how much more is worth
 */
export function scoreItem(item, profile, resFromRest = null) {
  if (slotOf(item) === 'weapon') {
    const levels = levelsFor(item, profile);
    if (profile.kind === 'attack') return (physDps(item) + eleDps(item) * (profile.physOnly ? 0.15 : 0.8)) * (1 + 0.07 * levels) + item.stats.life * 0.1;
    if (profile.kind === 'minion') return 20 + levels * 18 + item.stats.minionPct * 0.6 + item.stats.spirit * 0.5;
    return 20 + levels * 14 + item.stats.spellPct + item.stats.extra * 1.2 + item.stats.cast * 1.5 + item.stats.mana * 0.1;
  }
  const s = item.stats;
  const defence = { str: item.armour, dex: item.evasion, int: item.es * 3 }[profile.defence?.split('_')[0]] ?? item.armour + item.evasion + item.es * 3;
  let score = s.life + s.mana * 0.2 + s.move * 6 + s.spirit * 1.5 + (s.str + s.dex + s.int) * 0.3 + levelsFor(item, profile) * 45 + defence * 0.05 + s.chaos * 0.6 + s.rarity * 0.3
    + s.attackSpeed * (profile.kind === 'attack' ? 2 : 0) + s.cast * (profile.kind === 'spell' ? 2 : 0);
  // A resistance is worth a lot until it reaches the cap, and almost nothing after.
  for (const r of RES) {
    const have = resFromRest ? resFromRest[r] : 0;
    const useful = Math.max(0, Math.min(s[r], 75 - have));
    score += useful * 1.4 + (s[r] - useful) * 0.15;
  }
  return score;
}

/** The loadout as parsed items: { weapon: item, ring1: item, … } from the texts saved for a character. */
export const readLoadout = (saved, bases) => Object.fromEntries(Object.entries(saved ?? {}).map(([slot, text]) => [slot, parseItem(text, bases)]).filter(([, item]) => item));

const sumRes = (loadout, except = null) => {
  const total = { fire: 0, cold: 0, lightning: 0, chaos: 0, life: 0 };
  for (const [slot, item] of Object.entries(loadout)) if (slot !== except && (setOfSlot(slot)?.set ?? 1) === 1) for (const k of Object.keys(total)) total[k] += item.stats[k];
  return total;
};
export const totalsOf = (loadout) => sumRes(loadout);

/** Which saved slot a copied item competes with: a weapon goes to its set, a ring or charm to a free place or the weakest worn. */
export function rivalSlot(item, loadout, profile) {
  const slot = slotOf(item);
  if (slot === 'weapon' || slot === 'offhand') return setSlot(slot, weaponSetFor(item, profile?.sets));
  if (!MANY[slot]) return slot;
  const free = MANY[slot].find((place) => !loadout[place]);
  if (free) return free;
  const worth = (place) => scoreItem(loadout[place], profile, sumRes(loadout, place));
  return MANY[slot].reduce((worst, place) => (worth(place) < worth(worst) ? place : worst));
}

/** The weapon that does the build's damage: the best one in any set. */
export function mainWeapon(loadout, profile) {
  const held = WEAPON_SETS.map((n) => setSlot('weapon', n)).filter((slot) => loadout[slot]);
  if (!held.length) return null;
  const slot = held.reduce((best, s) => (scoreItem(loadout[s], profile) > scoreItem(loadout[best], profile) ? s : best));
  return { slot, item: loadout[slot] };
}

/**
 * Is the copied item better than what is worn?
 * @returns {{slot: string|null, verdict: 'better'|'worse'|'same'|'first'|'wrong'|'later'|'unknown', pct: number, changes: {key: string, from?: number, to?: number, diff?: number}[], worn: any|null, needsLevel?: number, wants?: string[]}}
 */
export function compareItem(item, loadout, profile, level) {
  const slot = item && slotOf(item) ? rivalSlot(item, loadout, profile) : null;
  const none = { slot, pct: 0, changes: [], worn: null };
  if (!slot) return { ...none, verdict: 'unknown' };
  if (item.unidentified) return { ...none, verdict: 'unknown', unidentified: true };
  const isWeapon = setOfSlot(slot)?.kind === 'weapon';
  if (isWeapon && profile.weapons.length && !profile.weapons.includes(item.cls)) return { ...none, verdict: 'wrong', wants: profile.weapons };
  const worn = loadout[slot] ?? null;
  const rest = sumRes(loadout, slot);
  const changes = [];
  const change = (key, from, to, min = 1) => { if (Math.abs(to - from) >= min) changes.push({ key, from: Math.round(from), to: Math.round(to), diff: Math.round(to - from) }); };
  const old = worn ?? { stats: emptyStats(), phys: null, ele: [], aps: null, sockets: 0, armour: 0, evasion: 0, es: 0 };
  if (isWeapon) { change('pdps', physDps(old), physDps(item)); change('edps', eleDps(old), eleDps(item)); }
  for (const key of ['life', 'fire', 'cold', 'lightning', 'chaos', 'move', 'spirit']) change(key, old.stats[key], item.stats[key]);
  change('sockets', old.sockets, item.sockets);
  const needsLevel = item.req.level > level ? item.req.level : undefined;
  if (!worn) return { slot, verdict: needsLevel ? 'later' : 'first', pct: 0, changes, worn, needsLevel };
  const [mine, theirs] = [scoreItem(worn, profile, rest), scoreItem(item, profile, rest)];
  const pct = Math.round(((theirs - mine) / Math.max(mine, 1)) * 100);
  const verdict = pct >= 8 ? (needsLevel ? 'later' : 'better') : pct <= -5 ? 'worse' : 'same';
  return { slot, verdict, pct, changes, worn, needsLevel };
}

// The game takes elemental resistance away as areas get harder (area level -> penalty). Guides agree on the early
// steps; the last two are from one source reading 1.0 game data.
const PENALTY = [[65, 60], [60, 50], [54, 40], [45, 30], [33, 20], [16, 10]];
export const resistPenalty = (level) => PENALTY.find(([from]) => level >= from)?.[1] ?? 0;
/** At least this much, after the penalty: 30% through the campaign, the 75% cap for maps. */
export const resistGoal = (level) => (level < 16 ? 0 : level < 62 ? 30 : 75);

/** Resistances the character really has: gear, plus permanent campaign rewards, minus the penalty of its level. */
export function resistNow(loadout, level, bonus = {}) {
  const gear = sumRes(loadout);
  const penalty = resistPenalty(level);
  return Object.fromEntries(RES.map((r) => [r, Math.min(75, gear[r] + (bonus[r] ?? 0) - penalty)]));
}

/** "+10% to Cold Resistance" rewards already collected, per element. */
export function rewardRes(character, campaign) {
  const done = new Set(character?.doneRewards ?? []);
  const bonus = { fire: 0, cold: 0, lightning: 0 };
  for (const r of campaign.rewards) {
    const m = r.kind === 'resist' && done.has(r.id) && /\+(\d+)% to (Fire|Cold|Lightning) Resistance/.exec(typeof r.reward === 'string' ? r.reward : r.reward?.en ?? '');
    if (m) bonus[m[2].toLowerCase()] += Number(m[1]);
  }
  return bonus;
}

// Life flask bases by the level they need.
export const FLASKS = [[1, 'Lesser'], [4, 'Medium'], [10, 'Greater'], [16, 'Grand'], [23, 'Giant'], [30, 'Colossal'], [40, 'Gargantuan'], [50, 'Transcendent'], [60, 'Ultimate']];
export const flaskFor = (level) => { const i = FLASKS.findLastIndex(([from]) => level >= from); return { now: FLASKS[i], next: FLASKS[i + 1] ?? null, index: i }; };

/**
 * What is wrong with what the character wears, worst first.
 * @returns {{key: string, weight: number, slot?: string, [k: string]: any}[]}
 */
export function checkLoadout(loadout, { profile, level, build, data, bonus = {} }) {
  const issues = [];
  const worn = SLOTS.filter((s) => loadout[s]);
  const main = mainWeapon(loadout, profile);
  const missing = ['weapon', 'helmet', 'body', 'gloves', 'boots'].filter((s) => (s === 'weapon' ? !main : !loadout[s]));
  if (!worn.length) return [{ key: 'empty', weight: 3 }];
  if (missing.length) issues.push({ key: 'unscanned', weight: 1, slots: missing });
  const { boots } = loadout;
  const weapon = main?.item;
  if (weapon && profile.kind === 'attack') {
    const cls = dataClassOf(weapon.cls);
    const stage = stageForLevel(build, level);
    const row = (stage?.gear ?? []).flatMap((r) => itemClassesOf(r)).find((r) => r.cls === cls);
    const ladder = baseLadder(data.art?.items?.[cls] ?? [], level, row?.attr ?? null);
    if (profile.weapons.length && !profile.weapons.includes(weapon.cls)) issues.push({ key: 'wrongWeapon', weight: 3, slot: main.slot, have: weapon.cls, wants: profile.weapons });
    else if (ladder.now) {
      const white = ((ladder.now.dmg[0] + ladder.now.dmg[1]) / 2) * ladder.now.aps;
      if (physDps(weapon) + eleDps(weapon) * 0.8 < white * 1.15) issues.push({ key: 'weakWeapon', weight: 3, slot: main.slot, dps: Math.round(physDps(weapon)), white: Math.round(white), base: ladder.now.name });
      else if (weapon.baseLevel !== null && weapon.baseLevel < ladder.now.level) issues.push({ key: 'oldBase', weight: 2, slot: main.slot, have: weapon.base, better: ladder.now.name, level: ladder.now.level });
    }
    if (level >= 20 && weapon.quality === 0 && !weapon.corrupted) issues.push({ key: 'noQuality', weight: 1, slot: main.slot });
  }
  if (boots && boots.stats.move === 0 && level >= 10) issues.push({ key: 'slowBoots', weight: 2, slot: 'boots' });
  const total = resistNow(loadout, level, bonus);
  const goal = resistGoal(level);
  const low = RES.filter((r) => total[r] < goal).sort((a, b) => total[a] - total[b]);
  if (low.length && missing.length <= 2) issues.push({ key: 'lowRes', weight: total[low[0]] < 0 || level >= 45 ? 3 : 2, low, total, goal, penalty: resistPenalty(level) });
  const flask = loadout.lifeFlask;
  if (flask) {
    const have = FLASKS.findIndex(([, name]) => flask.name.includes(`${name} Life Flask`) || flask.base.includes(`${name} Life Flask`));
    const best = flaskFor(level);
    if (have >= 0 && have < best.index) issues.push({ key: 'oldFlask', weight: best.index - have >= 2 ? 3 : 2, slot: 'lifeFlask', have: FLASKS[have][1], better: best.now[1] });
  }
  const empty = worn.filter((s) => loadout[s].sockets > loadout[s].runes);
  if (empty.length) issues.push({ key: 'emptySockets', weight: 2, slots: empty });
  const noLifeAt = level >= 20 ? ['helmet', 'body', 'gloves', 'boots', 'belt'].filter((s) => loadout[s] && loadout[s].stats.life === 0) : [];
  if (noLifeAt.length >= 2) issues.push({ key: 'noLife', weight: 1, slots: noLifeAt });
  return issues.sort((a, b) => b.weight - a.weight);
}

/**
 * Save a copied item as worn. A weapon goes to the set the build keeps it in (`sets`), or to `slot` when one is given.
 * Rings and charms fill an empty place first, then replace the given one.
 */
export function wearItem(saved, item, slot = null, sets = []) {
  const kind = slotOf(item);
  if (!kind) return saved ?? {};
  const next = { ...(saved ?? {}) };
  if (kind === 'weapon' || kind === 'offhand') {
    const target = setOfSlot(slot)?.kind === kind ? slot : setSlot(kind, weaponSetFor(item, sets));
    for (const n of WEAPON_SETS) if (next[setSlot(kind, n)] === item.text) delete next[setSlot(kind, n)]; // moved, not copied
    next[target] = item.text;
    return next;
  }
  const places = MANY[kind];
  if (!places) { next[kind] = item.text; return next; }
  if (places.some((place) => next[place] === item.text)) return next;
  const free = places.find((place) => !next[place]);
  const target = (places.includes(slot) ? slot : null) ?? free ?? places[0];
  if (!slot && !free) for (let i = places.length - 1; i > 0; i--) next[places[i]] = next[places[i - 1]]; // one more scanned: the oldest goes
  next[target] = item.text;
  return next;
}

/** Move a worn weapon or off-hand to another set; what was there swaps back. */
export function moveToSet(saved, slot, set) {
  const from = setOfSlot(slot);
  if (!from || !saved?.[slot] || from.set === set) return saved ?? {};
  const to = setSlot(from.kind, set);
  const { [slot]: moving, [to]: there, ...rest } = saved;
  return { ...rest, [to]: moving, ...(there ? { [slot]: there } : {}) };
}
