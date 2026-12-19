// The build file: its shape, an empty one, and the checks that keep it honest against game data.

import { t } from './i18n.mjs';
import { makeGraph, checkAllocation, ascendancyStart } from './treegraph.mjs';

export const GAME_VERSION = '1.0.0';

/** @param {string} cls class name, e.g. "Duelist" */
export function newBuild(cls) {
  return {
    id: `${String(cls).toLowerCase()}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    name: t('Naujas {0} build\'as', cls),
    class: cls,
    ascendancy: '',
    gameVersion: GAME_VERSION,
    tested: false,
    summary: '',
    playstyle: [],
    weakPoints: [],
    passives: [],
    ascendancyPassives: [],
    stages: [{ fromLevel: 1, toLevel: 100, title: t('Visas žaidimas'), skills: [], gear: [], notes: '' }],
    areaNotes: {},
    rewardChoices: {},
  };
}

const graphCache = new WeakMap();
function graphOf(tree) {
  if (!graphCache.has(tree)) graphCache.set(tree, makeGraph(tree));
  return graphCache.get(tree);
}

/**
 * Everything wrong with a build, as sentences for the person editing it. [] means fine.
 * @param {any} build
 * @param {{tree: any, gems: any[], areas: Record<string, any>}} data
 * @returns {string[]}
 */
export function validateBuild(build, data) {
  if (!build || typeof build !== 'object') return [t('Build\'o failas tuščias arba sugadintas.')];
  const problems = [];
  const { tree, gems, areas } = data;
  const cls = tree.classes.find((c) => c.name === build.class);
  if (!cls) {
    problems.push(t('Klasės „{0}" nėra žaidimo duomenyse.', build.class ?? '?'));
    return problems;
  }
  const graph = graphOf(tree);

  const passives = Array.isArray(build.passives) ? build.passives : [];
  const unknown = passives.filter((id) => !tree.nodes[id] || tree.nodes[id].asc);
  for (const id of unknown) problems.push(t('Pasyvų taško „{0}" nėra medyje.', id));
  if (!unknown.length) {
    const check = checkAllocation(graph, cls.startNode, passives);
    if (!check.ok) {
      const n = tree.nodes[check.firstBad];
      problems.push(t('Pasyvų eilė nutrūksta ties „{0}" ({1}): jis nesijungia su anksčiau paimtais taškais.', n?.name ?? check.firstBad, check.firstBad));
    }
    if (new Set(passives).size !== passives.length) problems.push(t('Tas pats pasyvų taškas paimtas du kartus.'));
  }

  const ascPassives = Array.isArray(build.ascendancyPassives) ? build.ascendancyPassives : [];
  if (build.ascendancy) {
    const asc = ascendancyStart(tree, build.class, build.ascendancy);
    if (!asc) problems.push(t('Ascendancy „{0}" nepriklauso klasei {1}.', build.ascendancy, build.class));
    else {
      const wrong = ascPassives.filter((id) => tree.nodes[id]?.asc !== asc.id);
      for (const id of wrong) problems.push(t('Ascendancy taškas „{0}" nepriklauso {1}.', id, build.ascendancy));
      if (!wrong.length) {
        const check = checkAllocation(graph, asc.startNode, ascPassives);
        if (!check.ok) problems.push(t('Ascendancy eilė nutrūksta ties „{0}".', tree.nodes[check.firstBad]?.name ?? check.firstBad));
      }
    }
  } else if (ascPassives.length) problems.push(t('Parinkti ascendancy taškai, bet nepasirinkta ascendancy.'));

  const gemByName = new Map(gems.map((g) => [g.name, g]));
  const stages = Array.isArray(build.stages) ? build.stages : [];
  if (!stages.length) problems.push(t('Build\'as neturi nė vieno etapo.'));
  let prevTo = 0;
  for (const stage of stages) {
    const label = stage.title || `${stage.fromLevel}–${stage.toLevel}`;
    if (!(stage.fromLevel >= 1) || !(stage.toLevel >= stage.fromLevel)) problems.push(t('Etapo „{0}" lygių ribos neteisingos.', label));
    if (stage.fromLevel <= prevTo) problems.push(t('Etapas „{0}" persidengia su ankstesniu.', label));
    prevTo = stage.toLevel;
    for (const skill of stage.skills ?? []) {
      const gem = gemByName.get(skill.gem);
      if (!gem) problems.push(t('Etape „{0}": skill\'o „{1}" nėra žaidimo duomenyse.', label, skill.gem));
      else if (gem.kind === 'support') problems.push(t('Etape „{0}": „{1}" yra support gem\'as, ne skill\'as.', label, skill.gem));
      for (const s of skill.supports ?? []) {
        const sup = gemByName.get(s);
        if (!sup) problems.push(t('Etape „{0}": support\'o „{1}" nėra žaidimo duomenyse.', label, s));
        else if (sup.kind !== 'support') problems.push(t('Etape „{0}": „{1}" nėra support gem\'as.', label, s));
      }
    }
  }

  for (const code of Object.keys(build.areaNotes ?? {})) {
    if (!areas[code]) problems.push(t('Pastaba parašyta zonai „{0}", kurios nėra žaidimo duomenyse.', code));
  }
  return problems;
}

/**
 * The stage that covers `level`; if none does, the last stage that starts at or below it,
 * else the first one. null when the build has no stages.
 */
export function stageForLevel(build, level) {
  const stages = build?.stages ?? [];
  if (!stages.length) return null;
  const exact = stages.find((s) => level >= s.fromLevel && level <= s.toLevel);
  if (exact) return exact;
  const below = stages.filter((s) => s.fromLevel <= level);
  return below.length ? below[below.length - 1] : stages[0];
}

/** Names of every gem (skills and supports) used in a stage. */
export function gemsOfStage(stage) {
  const names = [];
  for (const skill of stage?.skills ?? []) {
    if (!names.includes(skill.gem)) names.push(skill.gem);
    for (const s of skill.supports ?? []) if (!names.includes(s)) names.push(s);
  }
  return names;
}

const list = (v) => (Array.isArray(v) ? v : []);
const dict = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});

/**
 * A build as the views expect it: every list is a list, every stage has skills and gear.
 * Used on files read from disk and on pasted share codes, which may be half-written or hand-edited.
 */
export function normaliseBuild(b) {
  const src = dict(b);
  const base = newBuild(String(src.class ?? '?'));
  const stages = list(src.stages).filter((s) => s && typeof s === 'object').map((s) => ({
    fromLevel: 1, toLevel: 100, title: '', notes: '', ...s,
    skills: list(s.skills).filter((k) => k && typeof k.gem === 'string').map((k) => ({ note: '', ...k, supports: list(k.supports).map(String) })),
    gear: list(s.gear).filter((g) => g && typeof g === 'object').map((g) => ({ slot: '', want: '', note: '', ...g })),
  }));
  return {
    ...base, ...src,
    name: String(src.name ?? base.name),
    passives: list(src.passives).map(String),
    ascendancyPassives: list(src.ascendancyPassives).map(String),
    playstyle: list(src.playstyle).map(String),
    weakPoints: list(src.weakPoints).map(String),
    credits: list(src.credits).filter((c) => c && typeof c === 'object'),
    ascendancySteps: list(src.ascendancySteps).filter((s) => s && typeof s === 'object'),
    stages: stages.length ? stages : base.stages,
    areaNotes: dict(src.areaNotes),
    rewardChoices: dict(src.rewardChoices),
  };
}
