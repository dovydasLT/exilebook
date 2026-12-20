import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { bestSupports, comboMultiplier, fits, matches } from '../src/core/combo.mjs';

const skills = JSON.parse(readFileSync(new URL('../data/skills.json', import.meta.url), 'utf8'));
const x = (skill, names, opts) => Math.round(comboMultiplier(skills[skill], names.map((n) => skills[n]), opts) * 1000) / 1000;

test('type conditions are read in postfix order', () => {
  const t = new Set(['Attack', 'Melee']);
  assert.equal(matches(['Attack', 'Hit', 'AND'], t), false);
  assert.equal(matches(['Attack', 'Hit', 'OR'], t), true);
  assert.equal(matches(['Cooldown', 'Melee', 'NOT', 'AND', 'Attack'], t), true);
  assert.equal(matches([], t), false);
});

test('a support fits only the skills the game lets it support', () => {
  assert.equal(fits(skills.Perforate, skills['Brutality II']), true);
  assert.equal(fits(skills.Perforate, skills['Considered Casting']), false, 'spells only');
  assert.equal(fits(skills.Fireball, skills['Close Combat II']), false, 'attacks only');
});

test('"more" multiplies, "gain as extra" adds up first', () => {
  assert.equal(x('Fireball', ['Considered Casting']), 1.148); // 35% more damage, 15% less speed
  assert.equal(x('Perforate', ['Brutality II']), 1.3);
  assert.equal(x('Perforate', ['Momentum'], { conditional: false }), 1);
  assert.equal(x('Perforate', ['Momentum']), 1.4);
});

test('element penalties only hit skills of that element', () => {
  assert.equal(x('Freezing Trap', ['Cold Attunement']), 1.25);
  assert.equal(x('Fireball', ['Cold Attunement']), 0.625);
});

test('the best set never holds two tiers of one support, and beats a worse set', () => {
  const best = bestSupports(skills.Perforate, skills, { conditional: false });
  const family = best.names.map((n) => n.replace(/ [IVX]+$/, ''));
  assert.equal(new Set(family).size, family.length);
  assert.ok(best.multiplier >= x('Perforate', ['Brutality II', 'Heft'], { conditional: false }));
});

test('minion skills take supports for what their minions do; a support is found even when a skill shares its name', () => {
  assert.equal(fits(skills['Ravenous Swarm'], skills['Brutality II']), true);
  assert.equal(fits(skills['Ravenous Swarm'], skills['Considered Casting']), false);
  assert.equal(fits(skills.Fireball, skills.Unleash), true);
});
