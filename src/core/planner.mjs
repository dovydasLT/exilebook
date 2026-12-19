// Turns "I want these notables, in this order" into a legal point-by-point allocation.

import { t } from './i18n.mjs';
import { makeGraph, shortestPath, checkAllocation, resolveNode } from './treegraph.mjs';

const graphs = new WeakMap();
const graphOf = (tree) => {
  if (!graphs.has(tree)) graphs.set(tree, makeGraph(tree));
  return graphs.get(tree);
};

/**
 * @param {any} tree
 * @param {string} className whose view of the tree to use (start-area nodes are renamed per class)
 * @param {string} startNode class start, or an ascendancy start to plan inside that ascendancy
 * @param {string[]} targets node names or ids, in the order they should be reached
 * @returns {{ids: string[], missing: string[]}} ids = every node to allocate, in order
 */
export function planPassives(tree, className, startNode, targets) {
  const graph = graphOf(tree);
  const island = tree.nodes[startNode]?.asc ?? null;
  const have = new Set([startNode]);
  const ids = [];
  const missing = [];

  const candidatesFor = (target) => {
    const wanted = String(target).trim();
    const byId = tree.nodes[wanted];
    const list = byId ? [byId] : Object.values(tree.nodes).filter((n) => resolveNode(tree, className, n.id).name.trim() === wanted);
    return list.filter((n) => (n.asc ?? null) === island && !n.option);
  };

  for (const target of targets) {
    const candidates = candidatesFor(target);
    if (candidates.some((n) => have.has(n.id))) continue;
    let best = null;
    for (const n of candidates) {
      const path = shortestPath(graph, have, n.id);
      if (path.length && (!best || path.length < best.length)) best = path;
    }
    if (!best) {
      missing.push(target);
      continue;
    }
    for (const id of best) {
      have.add(id);
      ids.push(id);
    }
  }
  return { ids, missing };
}

/**
 * A click on a tree point in the editor: take it (with everything on the way) or give it back.
 * Never returns an illegal allocation; when nothing can change, `message` says why.
 * @param {ReturnType<typeof makeGraph>} graph
 * @param {string} startNode
 * @param {string[]} ids current allocation, in order
 * @param {string} id the point clicked
 * @param {number} [limit] most points allowed (ascendancy: 8)
 * @returns {{ids: string[], message: string|null}}
 */
export function togglePoint(graph, startNode, ids, id, limit = Infinity) {
  if (ids.includes(id)) {
    const rest = ids.filter((x) => x !== id);
    if (checkAllocation(graph, startNode, rest).ok) return { ids: rest, message: null };
    return { ids, message: t('Per šį tašką eina kelias į vėlesnius. Pirma nuimk juos.') };
  }
  const path = shortestPath(graph, new Set([startNode, ...ids]), id);
  if (!path.length) return { ids, message: t('Šio taško iš dabartinio kelio pasiekti negalima.') };
  if (ids.length + path.length > limit) {
    return { ids, message: t('Iki šio taško reikia {0} tšk., o iš viso galima tik {1}.', path.length, limit) };
  }
  return { ids: [...ids, ...path], message: null };
}

/**
 * The build as this character should follow it. Somebody who got to a notable by another road does not need
 * the build's own connecting Attribute points: those that nothing hangs on any more are left out.
 * @returns {any} the same build, or a copy with a shorter `passives`
 */
export function fitToCharacter(build, character, tree) {
  if (!build || !character || character.cls !== build.class || !character.taken?.length) return build;
  const graph = graphOf(tree);
  const start = tree.classes.find((c) => c.name === build.class)?.startNode;
  const taken = new Set(character.taken);
  let route = build.passives;
  const reaches = (wanted) => {
    const allowed = new Set([...wanted, ...taken]);
    const seen = new Set([start]);
    const queue = [start];
    for (let i = 0; i < queue.length; i++) for (const n of graph.neighbors(queue[i])) if (allowed.has(n) && !seen.has(n)) { seen.add(n); queue.push(n); }
    return wanted.every((id) => seen.has(id));
  };
  if (!reaches(route)) return build;
  for (const id of build.passives) {
    if (taken.has(id) || tree.nodes[id]?.kind !== 'attribute') continue;
    const without = route.filter((x) => x !== id);
    if (reaches(without)) route = without;
  }
  if (route.length === build.passives.length) return build;
  // Points left out may have been the way to the next one, so put the rest back in an order that can be taken.
  const have = new Set([start, ...taken]);
  const left = route.filter((id) => !taken.has(id));
  const order = route.filter((id) => taken.has(id));
  while (left.length) {
    const i = left.findIndex((id) => graph.neighbors(id).some((n) => have.has(n)));
    const [id] = left.splice(Math.max(0, i), 1);
    have.add(id);
    order.push(id);
  }
  return { ...build, passives: order };
}
