// Builds the shipped build files from the authoring files in builds/src.
// An authoring file lists the notables wanted, in order; the point-by-point path is computed here,
// so a build can never name a passive that is not in the game data or an order that cannot be taken.
//
//   node tools/make-build.mjs        writes builds/<id>.json for every builds/src/*.mjs

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { planPassives } from '../src/core/planner.mjs';
import { ascendancyStart, resolveNode } from '../src/core/treegraph.mjs';
import { validateBuild, GAME_VERSION } from '../src/core/build.mjs';
import { localise } from '../src/core/i18n.mjs';

const at = (rel) => new URL(rel, import.meta.url);
const json = (rel) => JSON.parse(readFileSync(at(rel), 'utf8'));
const data = { tree: json('../data/tree.json'), gems: json('../data/gems.json'), areas: json('../data/areas.json') };

let failed = false;
for (const file of readdirSync(at('../builds/src/')).filter((f) => f.endsWith('.mjs'))) {
  const { default: src } = await import(at(`../builds/src/${file}`));
  const { targets, ascendancyTargets, ...rest } = src;
  const cls = data.tree.classes.find((c) => c.name === src.class);
  const main = planPassives(data.tree, src.class, cls.startNode, targets);
  const asc = ascendancyStart(data.tree, src.class, src.ascendancy);
  const ascPlan = planPassives(data.tree, src.class, asc.startNode, ascendancyTargets);

  const build = {
    ...rest,
    gameVersion: GAME_VERSION,
    tested: false,
    revision: src.revision ?? 1, // raise it in the authoring file to update copies the player has not edited
    passives: main.ids,
    ascendancyPassives: ascPlan.ids,
    passiveMilestones: milestones(src.class, main.ids, targets),
    rewardChoices: src.rewardChoices ?? {},
    areaNotes: src.areaNotes ?? {},
  };
  const problems = [
    ...main.missing.map((t) => `medyje nėra „${t}"`),
    ...ascPlan.missing.map((t) => `ascendancy neturi „${t}"`),
    ...validateBuild(localise(build, 'lt'), data),
  ];
  if (problems.length) {
    failed = true;
    console.error(`✖ ${file}\n  ${problems.join('\n  ')}`);
    continue;
  }
  writeFileSync(at(`../builds/${build.id}.json`), JSON.stringify(build, null, 2));
  console.log(`✔ ${build.id}: ${build.passives.length} pasyvų, ${build.ascendancyPassives.length} ascendancy, ${build.stages.length} etapai`);
}
process.exit(failed ? 1 : 0);

/** After how many points each wanted notable is reached – shown in the app next to the tree. */
function milestones(className, ids, targets) {
  const out = [];
  ids.forEach((id, i) => {
    const node = resolveNode(data.tree, className, id);
    if (targets.some((t) => String(t).trim() === node.name.trim() || t === id)) out.push({ points: i + 1, id, name: node.name.trim() });
  });
  return out;
}
