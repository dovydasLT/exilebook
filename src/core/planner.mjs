// Turns "I want these notables, in this order" into a legal point-by-point allocation.

import { makeGraph, shortestPath, resolveNode } from './treegraph.mjs';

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
