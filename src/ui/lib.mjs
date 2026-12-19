// One place that knows where Preact lives, plus small helpers shared by both windows.
export {
  h, html, render, useState, useEffect, useLayoutEffect, useRef, useMemo, useCallback,
} from '../../node_modules/htm/preact/standalone.module.js';

/** Join class names, skipping falsy ones. */
export const cx = (...names) => names.filter(Boolean).join(' ');

/** "str" | "dex" | "int" | "mix" | "none" – which colour a gem is, from its attribute list. */
export function gemColour(gem) {
  const attr = gem?.attr ?? [];
  if (attr.length === 1) return attr[0];
  return attr.length ? 'mix' : 'none';
}

export const KIND_LT = {
  small: 'mažas', attribute: 'attribute', notable: 'notable', keystone: 'keystone', jewel: 'jewel lizdas', start: 'pradžia', ascStart: 'pradžia',
};

/** Campaign zones only (no hideouts, maps or test areas), in the order they are played. */
export function campaignAreas(areas) {
  return Object.entries(areas)
    .filter(([code, a]) => /^G\d+_/.test(code) && a.name && a.act >= 1 && a.act <= 6)
    .map(([code, a]) => ({ code, ...a }))
    .sort((a, b) => a.act - b.act || a.level - b.level || a.name.localeCompare(b.name));
}
