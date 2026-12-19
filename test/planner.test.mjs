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
