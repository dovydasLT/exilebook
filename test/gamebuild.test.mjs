import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import {
  pointsAt, levelForPoints, toGameBuilds, parseGameBuild, isGameBuildText, isPobCode, decodePob, variantFromPob, assembleBuild, exportedFile,
} from '../src/core/gamebuild.mjs';
import { validateBuild, normaliseBuild } from '../src/core/build.mjs';
import { localise } from '../src/core/i18n.mjs';

const json = (f) => JSON.parse(readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'));
const data = { tree: json('data/tree.json'), gems: json('data/gems.json'), areas: json('data/areas.json'), campaign: json('data/campaign.json'), art: json('data/art.json') };
const builds = readdirSync(new URL('../builds/', import.meta.url)).filter((f) => f.endsWith('.json')).map((f) => normaliseBuild(localise(json(`builds/${f}`), 'en')));
const ranger = builds.find((b) => b.id === 'ranger-blade-vortex');
const keyOf = (id) => data.tree.nodes[id].key;

test('passive points grow by one a level, plus what the campaign hands out by then', () => {
  assert.equal(pointsAt(1, data), 0);
  assert.equal(pointsAt(2, data), 1);
  assert.equal(pointsAt(100, data), 99 + 24);
  for (let l = 2; l <= 100; l++) assert.ok(pointsAt(l, data) > pointsAt(l - 1, data));
  assert.equal(levelForPoints(0, data), 1);
  assert.equal(levelForPoints(pointsAt(40, data), data), 40);
  assert.equal(levelForPoints(999, data), 100);
});

test('every build becomes game planner files: one per stage, only ids the game knows', () => {
  const gemIds = new Set(data.gems.map((g) => g.id));
  const keys = new Set(Object.values(data.tree.nodes).map((n) => n.key).filter(Boolean));
  const ascIds = new Set(data.tree.classes.flatMap((c) => c.ascendancies.map((a) => a.id)));
  const SLOTS = ['Weapon1', 'Offhand1', 'Helm1', 'BodyArmour1', 'Gloves1', 'Boots1', 'Amulet1', 'Ring1', 'Ring2', 'Belt1'];
  for (const build of builds) {
    const files = toGameBuilds(build, data);
    assert.equal(files.length, build.stages.length, build.id);
    assert.equal(new Set(files.map((f) => f.fileName)).size, files.length, `${build.id}: file names differ`);
    let before = 0;
    files.forEach((f, i) => {
      assert.match(f.fileName, /^[A-Za-z0-9 ._-]+\.build$/, f.fileName);
      assert.ok(exportedFile(build.id).test(f.fileName), f.fileName);
      const b = f.content;
      assert.deepEqual(Object.keys(b).sort(), ['ascendancy', 'author', 'inventory_slots', 'link', 'name', 'passives', 'skills'].filter((k) => k !== 'ascendancy' || build.ascendancy).sort());
      assert.ok(b.name.length > 0 && b.name.length <= 40, `${build.id}: name "${b.name}"`);
      assert.doesNotMatch(JSON.stringify(b), /[^\x20-\x7E]/, `${build.id}: plain ASCII only`);
      if (build.ascendancy) assert.ok(ascIds.has(b.ascendancy), `${build.id}: ${b.ascendancy}`);
      for (const p of b.passives) assert.ok(keys.has(p.id), `${build.id}: passive ${p.id}`);
      assert.equal(new Set(b.passives.map((p) => p.id)).size, b.passives.length, `${build.id}: no passive twice`);
      assert.ok(b.passives.length >= before, `${build.id}: later stages never have fewer passives`);
      before = b.passives.length;
      assert.ok(b.skills.length > 0, `${build.id} stage ${i}: has skills`);
      for (const s of b.skills) {
        assert.ok(gemIds.has(s.id), `${build.id}: skill ${s.id}`);
        for (const sup of s.support_skills ?? []) assert.ok(gemIds.has(sup.id), `${build.id}: support ${sup.id}`);
        if (s.level_interval) assert.ok(s.level_interval[0] >= 1 && s.level_interval[1] === 100);
      }
      for (const slot of b.inventory_slots) {
        assert.ok(SLOTS.includes(slot.inventory_id), `${build.id}: slot ${slot.inventory_id}`);
        assert.ok(slot.additional_text.length > 0);
        assert.deepEqual([slot.slot_x, slot.slot_y], [0, 0]);
      }
      assert.equal(new Set(b.inventory_slots.map((s) => s.inventory_id)).size, b.inventory_slots.length, `${build.id}: one entry per slot`);
    });
    const last = files.at(-1).content;
    const all = [...build.passives, ...build.ascendancyPassives].map(keyOf).filter(Boolean);
    assert.deepEqual(last.passives.map((p) => p.id), all, `${build.id}: the last stage holds the whole tree, in order`);
  }
});

test('an early stage only shows the passives a character of that level can have', () => {
  const files = toGameBuilds(ranger, data);
  const first = files[0].content;
  const mainTree = first.passives.filter((p) => !p.id.startsWith('Ascendancy'));
  assert.equal(mainTree.length, Math.min(ranger.passives.length, pointsAt(ranger.stages[0].toLevel, data)));
  assert.deepEqual(mainTree.map((p) => p.id), ranger.passives.slice(0, mainTree.length).map(keyOf));
  assert.equal(first.author, 'Exilebook');
  assert.match(first.link, /^https:\/\//);
});

test('a skill that starts later in its stage says from which level', () => {
  const stage = ranger.stages.find((s) => s.skills.some((k) => k.fromLevel));
  const file = toGameBuilds(ranger, data)[ranger.stages.indexOf(stage)].content;
  const late = stage.skills.find((k) => k.fromLevel);
  const id = data.gems.find((g) => g.name === late.gem).id;
  assert.deepEqual(file.skills.find((s) => s.id === id).level_interval, [late.fromLevel, 100]);
});

// A planner file the way guide sites write them, built from our own data so the test owns every id.
const planner = (o = {}) => JSON.stringify({
  author: 'Ky', link: 'https://example.com/guide', ascendancy: 'Ranger3', name: 'Act 1 {1} - Poison Vortex',
  inventory_slots: [
    { additional_text: 'Crone Knife\n1. 40% increased Physical Damage', inventory_id: 'Weapon1', level_interval: [5, 100], slot_x: 0, slot_y: 0 },
    { additional_text: 'Mail Sabatons\n1. 15% increased Movement Speed', inventory_id: 'Boots1', slot_x: 0, slot_y: 0 },
    { additional_text: 'Greater Life Flask', inventory_id: 'Flask1', slot_x: 0, slot_y: 0 },
    { additional_text: '1. +30 to Spirit', unique_name: 'Some Unique', inventory_id: 'Amulet1', slot_x: 0, slot_y: 0 },
  ],
  passives: ranger.passives.slice(0, 20).map((id) => ({ id: keyOf(id) })),
  skills: [
    { id: 'Metadata/Items/Gems/SkillGemViperStrike', support_skills: [{ id: 'Metadata/Items/Gems/SupportGemComorbidity' }, { id: 'Metadata/Items/Gems/NoSuchGem' }] },
    { id: 'Metadata/Items/Gems/SkillGemShroud', level_interval: [6, 100], support_skills: [] },
  ],
  ...o,
});

test('a planner file is recognised and read', () => {
  assert.ok(isGameBuildText(planner()));
  assert.ok(!isGameBuildText('EXB1:abc'));
  assert.ok(!isGameBuildText('{"hello":1}'));
  const v = parseGameBuild(planner(), data);
  assert.equal(v.className, 'Ranger');
  assert.equal(v.ascendancy, 'Pathfinder');
  assert.equal(v.author, 'Ky');
  assert.deepEqual(v.nodes, ranger.passives.slice(0, 20));
  assert.deepEqual(v.skills[0], { gem: 'Viper Strike', supports: ['Escalating Poison'], extra: [], fromLevel: null });
  assert.equal(v.skills[1].fromLevel, 6);
  assert.deepEqual(v.unknown.gems, ['Metadata/Items/Gems/NoSuchGem']);
  assert.deepEqual(v.gear.map((g) => g.slot), ['weapon', 'boots', 'amulet']);
  assert.equal(v.gear[0].base, 'Crone Knife');
  assert.deepEqual(v.gear[0].mods, ['40% increased Physical Damage']);
  assert.equal(v.gear[2].base, 'Some Unique');
  assert.throws(() => parseGameBuild('{"hello":1}', data));
  assert.throws(() => parseGameBuild('not json', data));
});

test('planner files of one guide become one build with a stage per file', () => {
  const act1 = parseGameBuild(planner(), data);
  const end = parseGameBuild(planner({
    name: 'Endgame - Poison Vortex',
    // Written backwards on purpose: the order must come out legal anyway.
    passives: [...ranger.passives.slice(0, 90)].reverse().map((id) => ({ id: keyOf(id) })).concat(ranger.ascendancyPassives.map((id) => ({ id: keyOf(id) })), [{ id: 'QuestFlagRewardPassiveTattoo2' }]),
    skills: [{ id: 'Metadata/Items/Gems/SkillGemBlasphemy', support_skills: [{ id: 'Metadata/Items/Gems/SkillGemShroud' }, { id: 'Metadata/Items/Gems/SupportGemComorbidity' }] }],
  }), data);
  const { build, notes } = assembleBuild([end, act1], data);
  assert.deepEqual(validateBuild(build, data), []);
  assert.equal(build.class, 'Ranger');
  assert.equal(build.ascendancy, 'Pathfinder');
  assert.equal(build.name, 'Poison Vortex');
  assert.equal(build.tested, false);
  assert.equal(build.stages.length, 2);
  assert.equal(build.stages[0].fromLevel, 1);
  assert.equal(build.stages[1].toLevel, 100);
  assert.equal(build.stages[1].fromLevel, build.stages[0].toLevel + 1);
  assert.equal(build.stages[0].title, 'Act 1 {1}');
  assert.deepEqual(new Set(build.passives), new Set(ranger.passives.slice(0, 90)));
  assert.deepEqual(build.passives.slice(0, 20), ranger.passives.slice(0, 20), 'the early file sets the early order');
  assert.deepEqual(new Set(build.ascendancyPassives), new Set(ranger.ascendancyPassives));
  assert.deepEqual(build.stages[1].skills[0].supports, ['Escalating Poison']);
  assert.match(localise(build, 'en').stages[1].skills[0].note, /Shroud/, 'a skill socketed as a support is kept as a note');
  const knife = build.stages[0].gear.find((g) => g.want === 'Crone Knife');
  assert.equal(knife.item, 'Dagger');
  assert.match(knife.note, /40% increased Physical Damage/);
  assert.equal(build.credits[0].who, 'Ky');
  assert.equal(build.credits[0].url, 'https://example.com/guide');
  assert.ok(notes.length >= 1, 'says what it could not read');
});

test('our own export reads back as the same build', () => {
  const files = toGameBuilds(ranger, data);
  const { build } = assembleBuild(files.map((f) => parseGameBuild(JSON.stringify(f.content), data)), data);
  assert.deepEqual(validateBuild(build, data), []);
  assert.deepEqual(build.passives, ranger.passives);
  assert.deepEqual(build.ascendancyPassives, ranger.ascendancyPassives);
  assert.equal(build.stages.length, ranger.stages.length);
  build.stages.forEach((s, i) => assert.deepEqual(s.skills.map((k) => [k.gem, k.supports]), ranger.stages[i].skills.map((k) => [k.gem, k.supports]), `stage ${i}`));
});

const pobXml = (level, nodes) => `<PathOfBuilding2>
	<Build level="${level}" className="Ranger" ascendClassName="Pathfinder" targetVersion="0_1"/>
	<Tree activeSpec="2">
		<Spec treeVersion="0_5" nodes="1,2,3"><Sockets/></Spec>
		<Spec treeVersion="0_5" classInternalId="2" nodes="${nodes.join(',')},999999999" masteryEffects=""><Sockets/></Spec>
	</Tree>
	<Items activeItemSet="1">
		<Item id="1">
			Rarity: RARE
Doom Fang
Crone Knife
Unique ID: abc
Item Level: 20
Quality: 0
Sockets: S
Implicits: 1
{tags:physical}5% increased Attack Speed
{crafted}{range:0.5}40% increased Physical Damage
Adds 3 to 7 Physical Damage
		</Item>
		<Item id="2">
			Rarity: UNIQUE
Treefingers
Stocky Mitts
Implicits: 0
Ignore Strength Requirement of Main Hand Weapon
		</Item>
		<ItemSet id="1" title="Default">
			<Slot itemPbURL="" name="Weapon 1" itemId="1" active="false"/>
			<Slot name="Gloves" itemId="2"/>
			<Slot name="Helmet" itemId="0"/>
		</ItemSet>
	</Items>
	<Skills activeSkillSet="1">
		<SkillSet id="1">
			<Skill enabled="true" mainActiveSkill="1">
				<Gem enabled="true" gemId="Metadata/Items/Gems/SkillGemViperStrike" level="20" skillId="ViperStrikePlayer" nameSpec="Viper Strike">
					<StatSetIndex grantedEffect="ViperStrikePlayer" index="1"/>
				</Gem>
				<Gem enabled="true" gemId="Metadata/Items/Gems/SupportGemComorbidity" level="1" nameSpec="An Older Name"/>
				<Gem enabled="false" level="1" nameSpec="Impale"/>
			</Skill>
			<Skill enabled="true" source="Player">
				<Gem enabled="true" level="1" skillId="DodgeRollPlayer" nameSpec="Dodge Roll"/>
			</Skill>
			<Skill enabled="false">
				<Gem enabled="true" level="1" nameSpec="Shroud"/>
			</Skill>
		</SkillSet>
	</Skills>
</PathOfBuilding2>`;
const pobCode = (xml) => deflateSync(Buffer.from(xml)).toString('base64').replace(/\+/g, '-').replace(/\//g, '_');

test('a Path of Building code is recognised, unpacked and read', async () => {
  const nodes = [...ranger.passives.slice(0, 40), ...ranger.ascendancyPassives.slice(0, 2)];
  const code = pobCode(pobXml(31, nodes));
  assert.ok(isPobCode(code));
  assert.ok(!isPobCode('EXB1:abc'));
  assert.ok(!isPobCode('hello there'));
  const xml = await decodePob(code);
  assert.match(xml, /^<PathOfBuilding2>/);
  await assert.rejects(decodePob('AAAA'));
  const v = variantFromPob(xml, data);
  assert.equal(v.className, 'Ranger');
  assert.equal(v.ascendancy, 'Pathfinder');
  assert.equal(v.level, 31);
  assert.deepEqual(new Set(v.nodes), new Set(ranger.passives.slice(0, 40)));
  assert.deepEqual(new Set(v.asc), new Set(ranger.ascendancyPassives.slice(0, 2)));
  assert.equal(v.unknown.passives, 1);
  assert.deepEqual(v.skills, [{ gem: 'Viper Strike', supports: ['Escalating Poison'], extra: [], fromLevel: null }]);
  assert.deepEqual(v.gear.map((g) => [g.slot, g.base, g.unique]), [['weapon', 'Crone Knife', null], ['gloves', 'Stocky Mitts', 'Treefingers']]);
  assert.deepEqual(v.gear[0].mods, ['5% increased Attack Speed', '40% increased Physical Damage', 'Adds 3 to 7 Physical Damage']);

  const { build } = assembleBuild([v], data);
  assert.deepEqual(validateBuild(build, data), []);
  assert.deepEqual(new Set(build.passives), new Set(ranger.passives.slice(0, 40)));
  assert.equal(build.stages.length, 1);
  assert.deepEqual([build.stages[0].fromLevel, build.stages[0].toLevel], [1, 100]);
  assert.equal(build.stages[0].gear.find((g) => /Treefingers/.test(g.want)).item, 'Gloves');
});

test('several codes pasted together become stages in level order', async () => {
  const early = variantFromPob(pobXml(12, ranger.passives.slice(0, 12)), data);
  const late = variantFromPob(pobXml(60, ranger.passives.slice(0, 70)), data);
  const { build } = assembleBuild([late, early], data);
  assert.deepEqual(validateBuild(build, data), []);
  assert.deepEqual(build.stages.map((s) => [s.fromLevel, s.toLevel]), [[1, 12], [13, 100]]);
  assert.deepEqual(build.passives.slice(0, 12), ranger.passives.slice(0, 12));
});

test('files of two different classes are refused together', () => {
  const a = parseGameBuild(planner(), data);
  const b = { ...a, className: 'Witch', ascendancy: null };
  assert.throws(() => assembleBuild([a, b], data));
  assert.throws(() => assembleBuild([], data));
});
