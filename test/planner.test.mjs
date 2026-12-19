import { test } from 'node:test';
import assert from 'node:assert/strict';
import { planPassives } from '../src/core/planner.mjs';

// S - a - b - T1("Twin")          S - x - y - z - T2("Twin")
//      \- c - N("Near ") - d - F("Far")
const node = (id, out, extra = {}) => ({ id, name: `small ${id}`, x: 0, y: 0, kind: 'small', stats: [], out, ...extra });
const tree = {
  classes: [{ name: 'Duelist', startNode: 'S', overrides: { c: 'ov' }, ascendancies: [{ id: 'A', name: 'Knight' }] }],
  overrides: { ov: { name: 'Guts', kind: 'notable', stats: [] } },
  nodes: {
    S: node('S', ['a', 'x', 'AS'], { kind: 'start' }),
    a: node('a', ['b', 'c']),
    b: node('b', ['T1']),
    T1: node('T1', [], { kind: 'notable', name: 'Twin' }),
    c: node('c', ['N']),
    N: node('N', ['d'], { kind: 'notable', name: 'Near ' }),
    d: node('d', ['F']),
    F: node('F', [], { kind: 'notable', name: 'Far' }),
    x: node('x', ['y']),
    y: node('y', ['z']),
    z: node('z', ['T2']),
    T2: node('T2', [], { kind: 'notable', name: 'Twin' }),
    AS: node('AS', ['A1', 'A2'], { kind: 'ascStart', asc: 'A' }),
    A1: node('A1', ['AN'], { asc: 'A' }),
    AN: node('AN', [], { kind: 'notable', asc: 'A', name: 'Oathsworn' }),
    A2: node('A2', ['AC'], { asc: 'A' }),
    AC: node('AC', [], { kind: 'notable', asc: 'A', name: 'Choice' }),
    AO: node('AO', ['AC'], { asc: 'A', option: true, name: 'Option One' }),
  },
};

test('targets are reached in the given order, each by the shortest route from what is already taken', () => {
  const plan = planPassives(tree, 'Duelist', 'S', ['Far', 'Twin']);
  assert.deepEqual(plan.ids, ['a', 'c', 'N', 'd', 'F', 'b', 'T1']);
  assert.deepEqual(plan.missing, []);
});

test('when two nodes share a name the nearer one is taken', () => {
  assert.deepEqual(planPassives(tree, 'Duelist', 'S', ['Twin']).ids, ['a', 'b', 'T1']);
});

test('a target can be a node id, a name with stray spaces, or the class-specific name of a start node', () => {
  assert.deepEqual(planPassives(tree, 'Duelist', 'S', ['T2']).ids, ['x', 'y', 'z', 'T2']);
  assert.deepEqual(planPassives(tree, 'Duelist', 'S', ['Near']).ids, ['a', 'c', 'N']);
  assert.deepEqual(planPassives(tree, 'Duelist', 'S', ['Guts']).ids, ['a', 'c']);
});

test('unknown names are reported, not guessed, and the rest of the plan still works', () => {
  const plan = planPassives(tree, 'Duelist', 'S', ['Nonsense', 'Near']);
  assert.deepEqual(plan.missing, ['Nonsense']);
  assert.deepEqual(plan.ids, ['a', 'c', 'N']);
});

test('a target already taken adds nothing', () => {
  assert.deepEqual(planPassives(tree, 'Duelist', 'S', ['Near', 'Near', 'c']).ids, ['a', 'c', 'N']);
});

test('ascendancy plans stay inside the ascendancy and never path through a choice option', () => {
  const plan = planPassives(tree, 'Duelist', 'AS', ['Oathsworn', 'Choice']);
  assert.deepEqual(plan.ids, ['A1', 'AN', 'A2', 'AC']);
  assert.deepEqual(planPassives(tree, 'Duelist', 'AS', ['Far']).missing, ['Far']);
  assert.deepEqual(planPassives(tree, 'Duelist', 'AS', ['Option One']).missing, ['Option One']);
});

// ── clicking a point in the editor ──
import { togglePoint } from '../src/core/planner.mjs';
import { makeGraph as graphFor } from '../src/core/treegraph.mjs';

const line = { nodes: {
  s: { id: 's', out: ['a'] }, a: { id: 'a', out: ['b'] }, b: { id: 'b', out: ['c'] }, c: { id: 'c', out: [] },
  lone: { id: 'lone', out: [] },
} };

test('clicking a far point takes every point on the way to it, in order', () => {
  assert.deepEqual(togglePoint(graphFor(line), 's', [], 'c'), { ids: ['a', 'b', 'c'], message: null });
});

test('clicking the end of the route removes it; a point others depend on stays, with a reason', () => {
  const g = graphFor(line);
  assert.deepEqual(togglePoint(g, 's', ['a', 'b', 'c'], 'c').ids, ['a', 'b']);
  const kept = togglePoint(g, 's', ['a', 'b', 'c'], 'a');
  assert.deepEqual(kept.ids, ['a', 'b', 'c']);
  assert.match(kept.message, /nuimk/);
});

test('a point that cannot be reached, or would go over the limit, changes nothing and says why', () => {
  const g = graphFor(line);
  assert.deepEqual(togglePoint(g, 's', ['a'], 'lone').ids, ['a']);
  assert.ok(togglePoint(g, 's', ['a'], 'lone').message);
  const over = togglePoint(g, 's', ['a'], 'c', 2);
  assert.deepEqual(over.ids, ['a']);
  assert.match(over.message, /2/);
});

import { fitToCharacter } from '../src/core/planner.mjs';

test('connecting points are dropped for a character that got there by another road, in an order that can be taken', () => {
  const node = (id, kind, out) => ({ id, name: id, kind, stats: [], out });
  const forked = {
    classes: [{ name: 'Duelist', startNode: 's', overrides: {}, ascendancies: [] }], overrides: {},
    nodes: Object.fromEntries([node('s', 'start', ['p', 'q']), node('p', 'attribute', ['big']), node('q', 'small', ['big']), node('big', 'notable', ['r']), node('r', 'attribute', ['end']), node('end', 'notable', [])].map((n) => [n.id, n])),
  };
  const b = { class: 'Duelist', passives: ['p', 'big', 'r', 'end'] };
  assert.equal(fitToCharacter(b, { cls: 'Duelist', taken: [] }, forked), b);
  assert.deepEqual(fitToCharacter(b, { cls: 'Duelist', taken: ['q', 'big'] }, forked).passives, ['big', 'r', 'end'], 'r is still the only way to end');
  assert.equal(fitToCharacter(b, { cls: 'Shadow', taken: ['q'] }, forked), b);
});
