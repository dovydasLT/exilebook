// Passive tree as a graph: who touches whom, and how to walk from what is allocated to a target.

/**
 * @param {{nodes: Record<string, {out: string[], asc?: string}>}} tree
 * @returns {{neighbors(id: string): string[], has(id: string): boolean}}
 */
export function makeGraph(tree) {
  const adj = new Map();
  const link = (a, b) => {
    if (!adj.has(a)) adj.set(a, []);
    if (!adj.get(a).includes(b)) adj.get(a).push(b);
  };
  for (const node of Object.values(tree.nodes)) {
    if (!adj.has(node.id)) adj.set(node.id, []);
    for (const to of node.out) {
      const other = tree.nodes[to];
      // The main tree and each ascendancy are separate islands.
      if (!other || (node.asc ?? null) !== (other.asc ?? null)) continue;
      // Options of a "choose one" notable are picked inside that notable, never walked through.
      if (node.option || other.option) continue;
      link(node.id, to);
      link(to, node.id);
    }
  }
  return { neighbors: (id) => adj.get(id) ?? [], has: (id) => adj.has(id) };
}

/**
 * Nodes that must be added to reach `toId` from anything in `fromSet`,
 * ordered from the one touching the allocation to the target. [] if unreachable or already there.
 * @param {ReturnType<typeof makeGraph>} graph
 * @param {Set<string>} fromSet
 * @param {string} toId
 * @returns {string[]}
 */
export function shortestPath(graph, fromSet, toId) {
  if (fromSet.has(toId) || !graph.has(toId)) return [];
  const prev = new Map([[toId, null]]);
  const queue = [toId];
  for (let i = 0; i < queue.length; i++) {
    const cur = queue[i];
    for (const next of graph.neighbors(cur)) {
      if (prev.has(next)) continue;
      prev.set(next, cur);
      if (fromSet.has(next)) {
        const path = [];
        for (let at = cur; at !== null; at = prev.get(at)) path.push(at);
        return path;
      }
      queue.push(next);
    }
  }
  return [];
}

/**
 * Is `ids` a legal order of allocation starting from `startNode`?
 * @returns {{ok: boolean, firstBad: string|null}}
 */
export function checkAllocation(graph, startNode, ids) {
  const have = new Set([startNode]);
  for (const id of ids) {
    if (!graph.has(id) || !graph.neighbors(id).some((n) => have.has(n))) return { ok: false, firstBad: id };
    have.add(id);
  }
  return { ok: true, firstBad: null };
}

/** The node as this class sees it: start-area nodes differ per class. */
export function resolveNode(tree, className, id) {
  const node = tree.nodes[id];
  if (!node) return null;
  const cls = tree.classes.find((c) => c.name === className);
  const override = cls && tree.overrides?.[cls.overrides?.[id]];
  return override ? { ...node, ...override } : node;
}

/** Start node of an ascendancy (by display name) for a class, or null. */
export function ascendancyStart(tree, className, ascendancyName) {
  const cls = tree.classes.find((c) => c.name === className);
  const asc = cls?.ascendancies.find((a) => a.name === ascendancyName);
  if (!asc) return null;
  const start = Object.values(tree.nodes).find((n) => n.asc === asc.id && n.kind === 'ascStart');
  return start ? { id: asc.id, startNode: start.id } : null;
}
