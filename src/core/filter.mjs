// A loot filter for the campaign, written for one build: its weapon and armour stand out, the rest of the white and
// blue clutter is hidden, and nothing that can matter (currency, gems, runes, rares, uniques, jewellery) is ever hidden.
// Syntax and class names follow the game's own filter format as used by 1.0 community filters.

import { itemClassesOf } from './gear.mjs';
import { printedClass } from './items.mjs';

// Equipment classes the 1.0 filter format accepts by these names.
export const GEAR_CLASSES = ['Amulets', 'Belts', 'Body Armours', 'Boots', 'Bows', 'Bucklers', 'Crest Shields', 'Crossbows', 'Daggers', 'Foci', 'Gloves', 'Helmets', 'One Hand Maces',
  'One Hand Swords', 'Quarterstaves', 'Quivers', 'Rings', 'Sceptres', 'Spears', 'Staves', 'Talismans', 'Targes', 'Tower Shields', 'Traps', 'Two Hand Maces', 'Two Hand Swords', 'Wands'];
const ARMOUR = ['Body Armours', 'Helmets', 'Gloves', 'Boots'];
const CAMPAIGN_END = 65;
// How long an old weapon base stays highlighted after a better one starts dropping.
const KEEP_LEVELS = 3;

const ascii = (s) => String(s).replace(/[\u2013\u2014]/g, '-').replace(/[^\x20-\x7E]/g, '');
const q = (names) => names.map((n) => `"${n}"`).join(' ');
const C = { gilt: '222 181 102', verd: '98 208 181', white: '255 255 255', rare: '255 235 120', unique: '230 120 50', grey: '170 170 170', quest: '90 230 90', dark: '14 21 24' };

/** One filter block. `lines` are conditions; `look` is {size, text, border, bg, sound, beam, icon}. */
function block(show, comment, lines, look = {}) {
  const out = [`${show ? 'Show' : 'Hide'} # ${comment}`, ...lines.map((l) => `\t${l}`)];
  if (look.size) out.push(`\tSetFontSize ${look.size}`);
  if (look.text) out.push(`\tSetTextColor ${look.text} 255`);
  if (look.border) out.push(`\tSetBorderColor ${look.border} 255`);
  if (look.bg) out.push(`\tSetBackgroundColor ${look.bg} ${look.alpha ?? 240}`);
  if (look.sound) out.push(`\tPlayAlertSound ${look.sound} 300`);
  if (look.beam) out.push(`\tPlayEffect ${look.beam}`);
  if (look.icon) out.push(`\tMinimapIcon ${look.icon}`);
  return out.join('\n');
}

const DEFENCE = {
  str: ['BaseArmour > 0', 'BaseEvasion 0', 'BaseEnergyShield 0'], dex: ['BaseArmour 0', 'BaseEvasion > 0', 'BaseEnergyShield 0'], int: ['BaseArmour 0', 'BaseEvasion 0', 'BaseEnergyShield > 0'],
  str_dex: ['BaseArmour > 0', 'BaseEvasion > 0', 'BaseEnergyShield 0'], str_int: ['BaseArmour > 0', 'BaseEvasion 0', 'BaseEnergyShield > 0'], dex_int: ['BaseArmour 0', 'BaseEvasion > 0', 'BaseEnergyShield > 0'],
};

/** Weapon classes and armour kind the build asks for anywhere in the campaign. */
export function wantsOf(build) {
  const rows = build.stages.filter((s) => s.fromLevel <= CAMPAIGN_END).flatMap((s) => s.gear ?? []).flatMap((row) => itemClassesOf(row));
  const weapons = [...new Set(rows.map((r) => r.cls).filter((c) => !['Body Armour', 'Helmet', 'Gloves', 'Boots', 'Ring', 'Amulet', 'Belt'].includes(c)))].filter((c) => GEAR_CLASSES.includes(printedClass(c)));
  return { weapons, defence: rows.find((r) => DEFENCE[r.attr])?.attr ?? null };
}

/**
 * @param {object} p
 * @param {any} p.build  localised build
 * @param {{items: Record<string, {name: string, level: number}[]>}} p.art
 * @param {string} [p.date]
 * @returns {string} the text of a .filter file
 */
export function makeFilter({ build, art, date = '' }) {
  const { weapons, defence } = wantsOf(build);
  const blocks = [];
  const add = (...args) => blocks.push(block(...args));

  add(true, 'quest items', ['Class == "Instance Local Items" "Quest Items"'], { size: 40, text: C.quest, border: C.quest, bg: C.dark });
  add(true, 'gold', ['BaseType == "Gold"'], { size: 32, text: C.white, bg: '20 20 0', alpha: 180 });
  add(true, 'uncut gems: every new skill and support starts here', ['BaseType "Uncut Skill Gem" "Uncut Spirit Gem" "Uncut Support Gem"'], { size: 45, text: C.verd, border: C.verd, bg: C.dark, sound: 2, beam: 'Cyan', icon: '1 Cyan Triangle' });
  add(true, 'runes, soul cores and idols for sockets', ['Class == "Augment"'], { size: 40, text: C.verd, border: C.verd, bg: C.dark, beam: 'Cyan', icon: '2 Cyan Triangle' });
  add(true, 'all currency', ['Class == "Stackable Currency"'], { size: 40, text: C.gilt, border: C.gilt, bg: C.dark, sound: 2, beam: 'Yellow', icon: '1 Yellow Circle' });
  add(true, 'jewels, charms and keys', ['Class == "Jewels" "Charms" "Vault Keys" "Pinnacle Keys" "Waystones" "Tablet" "Omen" "Expedition Logbook" "Map Fragments"'], { size: 40, text: C.gilt, border: C.gilt, bg: C.dark, beam: 'Yellow', icon: '2 Yellow Diamond' });
  add(true, 'uniques', ['Rarity Unique'], { size: 45, text: C.unique, border: C.unique, bg: C.dark, sound: 3, beam: 'Brown', icon: '0 Brown Star' });

  const mine = weapons.map(printedClass);
  if (mine.length) {
    add(true, `rare ${build.class} weapons for this build`, [`Class == ${q(mine)}`, 'Rarity Rare'], { size: 45, text: C.rare, border: C.gilt, bg: '60 45 10', sound: 1, beam: 'Yellow', icon: '1 Yellow Kite' });
    // White and blue weapons of the build: only the bases worth picking up at this point of the campaign.
    for (const cls of weapons) {
      const bases = (art.items[cls] ?? []).filter((b) => b.level <= CAMPAIGN_END);
      bases.forEach((b, i) => {
        const until = bases[i + 1] ? bases[i + 1].level + KEEP_LEVELS : 100;
        add(true, `${b.name}: the ${printedClass(cls)} base from level ${b.level}`, [`Class == "${printedClass(cls)}"`, `BaseType == "${b.name}"`, 'Rarity Normal Magic', `AreaLevel <= ${until}`],
          { size: 40, text: C.white, border: C.gilt, bg: '40 32 12', beam: 'White', icon: '2 White Kite' });
      });
    }
  }
  add(true, 'other rares: wear them or disenchant them', ['Rarity Rare'], { size: 38, text: C.rare, border: C.rare, bg: C.dark, icon: '2 Yellow Circle' });
  add(true, 'rings, amulets and belts: early resistances and life', ['Class == "Rings" "Amulets" "Belts"', 'Rarity Normal Magic'], { size: 36, text: C.white, border: C.grey, bg: C.dark });
  add(true, 'anything with sockets: wear it or salvage it for Artificer shards', ['Sockets > 0', 'Rarity Normal Magic'], { size: 34, text: C.white, border: C.verd, bg: C.dark });
  add(true, 'anything with quality: salvage it for quality currency', ['Quality > 0', 'Rarity Normal Magic'], { size: 32, text: C.white, border: C.grey, bg: C.dark });
  add(true, 'flasks', ['Class == "Life Flasks" "Mana Flasks"'], { size: 34, text: C.white, bg: C.dark, alpha: 200 });
  if (DEFENCE[defence]) add(true, 'magic armour of the kind this build wears', [`Class == ${q(ARMOUR)}`, 'Rarity Magic', ...DEFENCE[defence]], { size: 32, text: '136 136 255', bg: C.dark, alpha: 200 });
  add(true, 'the first zones: everything, while any item is an upgrade', ['AreaLevel <= 4', `Class == ${q(GEAR_CLASSES)}`], { size: 32 });
  add(false, 'the rest of the white and blue gear', ['Rarity Normal Magic', `Class == ${q(GEAR_CLASSES)}`], { size: 18 });

  return [
    '#===============================================================',
    `# Exilebook campaign filter for: ${ascii(build.name)}`,
    `# ${build.class}${build.ascendancy ? `, ${build.ascendancy}` : ''}${date ? `. Made ${date}` : ''}. For the campaign, up to about level ${CAMPAIGN_END}.`,
    '# Rules are read top to bottom; the first one that matches an item wins.',
    '# In the game: Options, Game, Item Filter, then pick this file.',
    '#===============================================================',
    '', blocks.join('\n\n'), '',
  ].join('\n');
}
