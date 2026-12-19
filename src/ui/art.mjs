// The game's own pictures: where each one sits in its sprite sheet, and small components that show them.
// Both windows and the tree canvas use this, so a passive looks the same everywhere.

import { t } from '../core/i18n.mjs';
import { html, cx, gemColour } from './lib.mjs';

export const ASSETS = '../../assets/';

/** Frame sprite for a node of `kind` in `state` ('done' | 'next' | 'todo'). */
const FRAME = {
  small: ['PSSkillFrameActive', 'PSSkillFrameHighlighted', 'PSSkillFrame'],
  notable: ['NotableFrameAllocated', 'NotableFrameCanAllocate', 'NotableFrameUnallocated'],
  keystone: ['KeystoneFrameAllocated', 'KeystoneFrameCanAllocate', 'KeystoneFrameUnallocated'],
  jewel: ['JewelFrameAllocated', 'JewelFrameCanAllocate', 'JewelFrameUnallocated'],
  ascSmall: ['AscendancyFrameNormalAllocated', 'AscendancyFrameNormalCanAllocate', 'AscendancyFrameNormalUnallocated'],
  ascNotable: ['AscendancyFrameNotableAllocated', 'AscendancyFrameNotableCanAllocate', 'AscendancyFrameNotableUnallocated'],
  ascStart: ['AscendancyStartNode', 'AscendancyStartNode', 'AscendancyStartNode'],
};
const STATE_INDEX = { done: 0, next: 1, todo: 2 };
const ICON_KIND = { small: 'normal', attribute: 'normal', notable: 'notable', keystone: 'keystone' };

/**
 * Sprite positions for one node, in sheet pixels.
 * @param {any} art  data.art.tree
 * @param {{kind: string, icon?: number, asc?: string}} node
 * @param {'done'|'next'|'todo'} state
 * @returns {{frame: number[]|null, icon: {x: number, y: number, w: number, h: number}|null}}
 */
export function nodeSprites(art, node, state) {
  if (!art) return { frame: null, icon: null };
  const big = node.kind === 'notable' || node.kind === 'keystone';
  const frameKind = node.kind === 'ascStart' ? 'ascStart'
    : node.asc ? (big ? 'ascNotable' : 'ascSmall')
    : node.kind === 'attribute' ? 'small' : node.kind;
  const frame = art.frames[FRAME[frameKind]?.[STATE_INDEX[state]]] ?? null;
  let icon = null;
  if (node.icon !== undefined && node.kind !== 'jewel' && node.kind !== 'ascStart') {
    // An icon is drawn at the size made for the node's kind; if the sheet lacks it there, borrow another size.
    const want = ICON_KIND[node.kind] ?? 'normal';
    for (const kind of [want, 'notable', 'normal', 'keystone']) {
      const at = art.icons[kind]?.[node.icon];
      if (at) { icon = { x: at[0], y: at[1], w: art.iconSize[kind][0], h: art.iconSize[kind][1], fit: art.iconSize[want][0] }; break; }
    }
  }
  return { frame, icon };
}

const sheetStyle = (file, size, r, scale) => ({
  width: `${r[2] * scale}px`, height: `${r[3] * scale}px`,
  backgroundImage: `url(${ASSETS}${file})`,
  backgroundPosition: `${-r[0] * scale}px ${-r[1] * scale}px`,
  backgroundSize: `${size[0] * scale}px ${size[1] * scale}px`,
});

/**
 * A passive as the game draws it: icon inside its frame. Gold frame = taken, bright = next, dark = still to come.
 * @param {object} p
 * @param {any} p.art  data.art
 * @param {{kind: string, icon?: number, asc?: string}} p.node
 * @param {'done'|'next'|'todo'} [p.state]
 * @param {number} [p.size] width in pixels
 */
export function NodeBadge({ art, node, state = 'todo', size = 36 }) {
  const t = art?.tree;
  const { frame, icon } = nodeSprites(t, node, state);
  if (!frame) return html`<span class=${cx('node-dot', `is-${state}`)} style=${{ width: `${size * 0.5}px`, height: `${size * 0.5}px` }} />`;
  const scale = size / frame[2];
  const iconScale = icon ? (icon.fit / icon.w) * scale : 0;
  return html`
    <span class=${cx('node-badge', `is-${state}`)} style=${{ width: `${size}px`, height: `${frame[3] * scale}px` }}>
      ${icon && html`<span class="node-icon" style=${sheetStyle(state === 'todo' ? 'tree/skills-disabled.webp' : 'tree/skills.webp', t.sheets.skills, [icon.x, icon.y, icon.w, icon.h], iconScale)} />`}
      <span class="node-frame" style=${sheetStyle('tree/frame.webp', t.sheets.frame, frame, scale)} />
    </span>`;
}

/** The round painting of a class, or of one of its ascendancies. */
export function ClassArt({ art, cls, ascId = null, size = 96, className = '' }) {
  const entry = art?.tree?.classArt?.[cls];
  if (!entry) return html`<span class=${cx('class-art is-empty', className)} style=${{ width: `${size}px`, height: `${size}px` }} />`;
  const r = entry.asc[ascId] ?? entry.base;
  return html`<span class=${cx('class-art', className)} style=${sheetStyle(entry.file, entry.size, r, size / r[2])} role="img" aria-label=${cls} />`;
}

/** A gem's icon from the game; a coloured dot (red Strength, green Dexterity, blue Intelligence) when there is none. */
export function GemIcon({ art, gem, name, size = 28 }) {
  const file = art?.gems?.[name ?? gem?.name];
  if (file) return html`<img class=${cx('gem-icon', gem?.kind === 'support' && 'is-support')} src=${`${ASSETS}${file}`} width=${size} height=${size} alt="" loading="lazy" />`;
  const colour = gemColour(gem);
  const pair = colour === 'mix' ? (gem.attr.includes('str') ? (gem.attr.includes('dex') ? '' : 'si') : 'di') : '';
  return html`<span class=${`gem-dot gem-${colour} ${pair}`} style=${{ width: `${Math.round(size * 0.4)}px`, height: `${Math.round(size * 0.4)}px` }} />`;
}

/** An item base's picture, kept inside a box of `box` pixels whatever its shape (a sword is 2×4, a ring 1×1). */
export function ItemIcon({ item, box = 64 }) {
  if (!item?.icon) return html`<span class="item-icon is-empty" style=${{ width: `${box}px`, height: `${box}px` }} />`;
  const unit = box / Math.max(item.w ?? 1, item.h ?? 1, 2);
  // A tall item (a sword is 2×4) gets a tall box, so it is not a sliver inside a square.
  const wide = Math.max(box * 0.62, (item.w ?? 1) * unit + 16);
  return html`
    <span class="item-icon" style=${{ width: `${Math.min(box, wide)}px`, height: `${box}px` }}>
      <img src=${`${ASSETS}${item.icon}`} alt="" loading="lazy" style=${{ maxWidth: `${(item.w ?? 1) * unit}px`, maxHeight: `${(item.h ?? 1) * unit}px` }} />
    </span>`;
}

/** The numbers printed on a base item, as one short line. */
export function baseStats(item) {
  if (!item) return '';
  const parts = [];
  if (item.dmg) parts.push(t('{0}–{1} fizinė žala', item.dmg[0], item.dmg[1]), t('{0} smūgio per s', item.aps.toFixed(2)), `${item.crit}% crit`);
  if (item.armour) parts.push(`${item.armour} Armour`);
  if (item.evasion) parts.push(`${item.evasion} Evasion`);
  if (item.es) parts.push(`${item.es} Energy Shield`);
  if (item.block) parts.push(`${item.block}% Block`);
  return parts.join(', ');
}

/** Average physical damage per second of a weapon base, before any modifiers. */
export const baseDps = (item) => (item?.dmg ? Math.round(((item.dmg[0] + item.dmg[1]) / 2) * item.aps * 10) / 10 : null);

/** A thin bar: how much of something is done. */
export function Meter({ done, total, tone = 'gilt' }) {
  const pct = total > 0 ? Math.min(100, (done / total) * 100) : 0;
  return html`<span class=${cx('meter', `tone-${tone}`)} role="progressbar" aria-valuemin="0" aria-valuemax=${total} aria-valuenow=${done}><span style=${{ width: `${pct}%` }} /></span>`;
}
