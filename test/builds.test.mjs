import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { validateBuild } from '../src/core/build.mjs';

const json = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const data = { tree: json('../data/tree.json'), gems: json('../data/gems.json'), areas: json('../data/areas.json'), campaign: json('../data/campaign.json') };
const dir = new URL('../builds/', import.meta.url);
const builds = readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => json(`../builds/${f}`));

test('a Duelist build and a Shadow build ship with the app', () => {
  assert.deepEqual(builds.map((b) => b.class).sort(), ['Duelist', 'Shadow']);
});

for (const build of builds) {
  test(`${build.id}: every gem and passive exists in 1.0 data and the tree order is legal`, () => {
    assert.deepEqual(validateBuild(build, data), []);
  });

  test(`${build.id}: has a full tree, all 8 ascendancy points and stages for levels 1-100 with no gap`, () => {
    assert.ok(build.passives.length >= 90, `${build.passives.length} passives`);
    assert.equal(build.ascendancyPassives.length, 8);
    assert.equal(build.stages[0].fromLevel, 1);
    assert.equal(build.stages.at(-1).toLevel, 100);
    for (let i = 1; i < build.stages.length; i++) assert.equal(build.stages[i].fromLevel, build.stages[i - 1].toLevel + 1);
    for (const stage of build.stages) assert.ok(stage.skills.length >= 3, `${stage.title} has skills`);
  });

  test(`${build.id}: is honest about not being tested in game and says where its ideas came from`, () => {
    assert.equal(build.tested, false);
    assert.equal(build.gameVersion, '1.0.0');
    assert.ok(build.credits.length > 0);
    assert.match(build.checkedOn, /^\d{4}-\d\d-\d\d$/);
  });

  test(`${build.id}: no skill is recommended before the level its gem can be obtained`, () => {
    const gem = new Map(data.gems.map((g) => [g.name, g]));
    for (const stage of build.stages) {
      for (const skill of stage.skills) {
        const req = skill.fromLevel ?? gem.get(skill.gem).reqLevel ?? 1;
        assert.ok(req <= stage.toLevel, `${skill.gem} needs level ${req}, stage "${stage.title}" ends at ${stage.toLevel}`);
        assert.ok(gem.get(skill.gem).reqLevel <= Math.max(req, stage.fromLevel), `${skill.gem} is listed from level ${Math.max(req, stage.fromLevel)} but needs ${gem.get(skill.gem).reqLevel}`);
      }
    }
  });
}
