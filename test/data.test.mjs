import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const load = (name) => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url), 'utf8'));

test('tree has Duelist and Shadow with their named ascendancies', () => {
  const tree = load('tree');
  assert.equal(tree.version, '1.0.0');
  const byName = Object.fromEntries(tree.classes.map((c) => [c.name, c]));
  assert.deepEqual(byName.Duelist.ascendancies.map((a) => a.name), ['Master at Arms', 'Knight']);
  assert.deepEqual(byName.Shadow.ascendancies.map((a) => a.name), ['Assassin', 'Infiltrator']);
  assert.equal(tree.nodes[byName.Duelist.startNode].kind, 'start');
  assert.equal(tree.nodes[byName.Shadow.startNode].kind, 'start');
});

test('every tree edge points at an existing node and no markup is left in stats', () => {
  const tree = load('tree');
  for (const node of Object.values(tree.nodes)) {
    for (const to of node.out) assert.ok(tree.nodes[to], `${node.id} -> ${to} missing`);
    for (const s of node.stats) assert.ok(!/[\[\]|]/.test(s), `markup left in "${s}"`);
  }
});

test('class start overrides replace the shared start nodes for Duelist', () => {
  const tree = load('tree');
  const duelist = tree.classes.find((c) => c.name === 'Duelist');
  const overrideId = duelist.overrides['59915'];
  assert.equal(tree.overrides[overrideId].name, 'Attack Damage');
});

test('gems include sword and dagger skills with a level requirement, and supports', () => {
  const gems = load('gems');
  assert.ok(gems.length >= 1000);
  const names = new Set(gems.map((g) => g.name));
  assert.equal(names.size, gems.length, 'gem names are unique');
  assert.ok(gems.some((g) => g.kind === 'skill' && /Sword/.test(g.weapon ?? '') && g.reqLevel >= 1));
  assert.ok(gems.some((g) => g.kind === 'skill' && /Dagger/.test(g.weapon ?? '')));
  assert.ok(gems.filter((g) => g.kind === 'support').length > 300);
  const leap = gems.find((g) => g.name === 'Leap Slam');
  assert.equal(leap.reqLevel, 22);
  assert.match(leap.description, /\w/);
});

test('areas map the code from the log to the zone name', () => {
  const areas = load('areas');
  assert.deepEqual(areas.G1_14, { name: 'The Manor Ramparts', act: 1, level: 14 });
  assert.ok(areas.G6_1, 'act 6 exists in 1.0');
});

test('campaign rewards point at real zones and add up to 24 passive points', () => {
  const campaign = load('campaign');
  const areas = load('areas');
  const ids = campaign.rewards.map((r) => r.id);
  assert.equal(new Set(ids).size, ids.length, 'reward ids are unique');
  for (const r of campaign.rewards) {
    assert.ok(areas[r.areaCode], `${r.id}: zone ${r.areaCode} missing`);
    assert.equal(areas[r.areaCode].name, r.area, `${r.id}: zone name`);
    assert.equal(areas[r.areaCode].act, r.act, `${r.id}: act`);
  }
  const points = campaign.rewards.filter((r) => r.kind === 'passive').reduce((n, r) => n + r.points, 0);
  assert.equal(points, 24);
  assert.deepEqual(campaign.acts.map((a) => a.act), [1, 2, 3, 4, 5, 6]);
});

test('tree nodes carry an index into the shared icon list', () => {
  const tree = load('tree');
  assert.ok(Array.isArray(tree.icons) && tree.icons.length > 400);
  const notable = Object.values(tree.nodes).find((n) => n.kind === 'notable' && !n.asc);
  assert.ok(Number.isInteger(notable.icon) && tree.icons[notable.icon].startsWith('Art/2DArt/SkillIcons/'));
  for (const n of Object.values(tree.nodes)) if (n.icon !== undefined) assert.ok(tree.icons[n.icon], `icon of ${n.id}`);
  const duelist = tree.classes.find((c) => c.name === 'Duelist');
  assert.ok(Number.isInteger(tree.overrides[duelist.overrides['59915']].icon));
});
