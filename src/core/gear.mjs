// Gear advice rows and the game's item bases: which kind of item a row talks about, and which base fits a level.

// Words a player writes in the slot column (Lithuanian or English) -> item class in the game data.
const SLOT_WORDS = [
  [/spąst|trap/i, 'TrapTool'],
  [/durkl|dagger/i, 'Dagger'],
  [/kard|sword/i, 'Sword'],
  [/šalm|helmet/i, 'Helmet'],
  [/pirštin|glove/i, 'Gloves'],
  [/bat(ai|us|ų)|boots/i, 'Boots'],
  [/šarv|armour|armor/i, 'Body Armour'],
  [/žied|ring/i, 'Ring'],
  [/amulet/i, 'Amulet'],
  [/dirž|belt/i, 'Belt'],
];

/**
 * Item classes a gear row is about, in the order they are named. `row.item` ("Body Armour:str") wins;
 * otherwise the slot words are read. [] when the row is about something that is not an item (e.g. resistances).
 * @param {{slot?: string, want?: string, item?: string}} row
 * @returns {{cls: string, attr: string|null}[]}
 */
export function itemClassesOf(row) {
  if (row?.item) {
    return String(row.item).split(',').map((part) => {
      const [cls, attr] = part.trim().split(':');
      return { cls, attr: attr ?? null };
    });
  }
  const slot = String(row?.slot ?? '');
  const twoHand = /dvirank|two.?hand/i.test(`${slot} ${row?.want ?? ''}`);
  const found = [];
  for (const [re, cls] of SLOT_WORDS) {
    const at = slot.search(re);
    if (at < 0) continue;
    found.push({ at, cls: cls === 'Sword' ? (twoHand ? 'Two Hand Sword' : 'One Hand Sword') : cls });
  }
  return found.sort((a, b) => a.at - b.at).map(({ cls }) => ({ cls, attr: null }));
}

/**
 * The best base a character of `level` can find, and the next one worth swapping to.
 * @param {{name: string, level: number, attr?: string}[]} bases  weakest first
 * @param {number} level
 * @param {string|null} [attr]  keep only armour of this kind ("str", "dex_int", …)
 */
export function baseLadder(bases, level, attr = null) {
  const list = attr ? bases.filter((b) => b.attr === attr) : bases;
  let now = null;
  let next = null;
  for (const b of list) {
    if (b.level <= level) now = b;
    else { next = b; break; }
  }
  return { now, next };
}
