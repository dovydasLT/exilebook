import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { clashes, fits } from '../src/core/combo.mjs';
import { localise } from '../src/core/i18n.mjs';
import { validateBuild } from '../src/core/build.mjs';

const json = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const data = { tree: json('../data/tree.json'), gems: json('../data/gems.json'), areas: json('../data/areas.json'), campaign: json('../data/campaign.json') };
const dir = new URL('../builds/', import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => json(`../builds/${f}`));
const builds = files.map((b) => localise(b, 'lt'));

test('every support can support the skill it is listed under', () => {
  const skills = json('../data/skills.json');
  const wrong = [];
  for (const b of builds) for (const st of b.stages) for (const k of st.skills) for (const s of k.supports) if (!fits(skills[k.gem], skills[s])) wrong.push(`${b.id}: ${k.gem} > ${s}`);
  assert.deepEqual([...new Set(wrong)], []);
});

test('no skill holds two supports of one family, which the game refuses', () => {
  const skills = json('../data/skills.json');
  const wrong = [];
  for (const b of builds) for (const st of b.stages) for (const k of st.skills) for (const [x, y] of clashes(k.supports, skills)) wrong.push(`${b.id} ${st.fromLevel}: ${k.gem} > ${x} + ${y}`);
  assert.deepEqual(wrong, []);
});

test('every build is fully bilingual and rated', () => {
  for (const b of files) {
    const en = JSON.stringify(localise(b, 'en'));
    assert.doesNotMatch(en, /[ąčęėįšųūž]/i, b.id);
    for (const k of ['boss', 'clear', 'safety', 'ease', 'budget']) assert.ok(b.ratings[k] >= 1 && b.ratings[k] <= 5, `${b.id} ${k}`);
    assert.ok(b.bossNote.lt && b.bossNote.en);
  }
});

test('each class ships with builds for different playstyles, one of them for bosses', () => {
  for (const { name: cls } of data.tree.classes) {
    const mine = builds.filter((b) => b.class === cls);
    assert.ok(mine.length >= 2, cls);
    assert.ok(mine.some((b) => b.style === 'boss'), cls);
  }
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
