// The card that appears when the pointer (or keyboard focus) rests on a skill, a weapon or a passive.
// One layer per window; anything can ask it to show something with hover(kind, payload).

import { html, useEffect, useLayoutEffect, useRef, useState, kindName } from './lib.mjs';
import { t } from '../core/i18n.mjs';
import { gemAt, gemLevelFor } from '../core/skillinfo.mjs';
import { GemIcon, ItemIcon, NodeBadge, baseDps } from './art.mjs';

let show = () => {};
const open = (kind, payload) => (e) => show({ kind, payload, rect: e.currentTarget.getBoundingClientRect() });
const close = () => show(null);

/** Spread onto any element: `<span ...${hover('gem', { name })}>`. */
export const hover = (kind, payload) => ({ onMouseEnter: open(kind, payload), onMouseLeave: close, onFocus: open(kind, payload), onBlur: close });

export function HoverLayer({ data, level = 1 }) {
  const [at, setAt] = useState(null);
  const [pos, setPos] = useState(null);
  const ref = useRef(null);
  useEffect(() => {
    show = setAt;
    const hide = () => setAt(null);
    window.addEventListener('scroll', hide, true);
    window.addEventListener('pointerdown', hide, true);
    return () => { show = () => {}; window.removeEventListener('scroll', hide, true); window.removeEventListener('pointerdown', hide, true); };
  }, []);
  // Beside the thing pointed at; on the other side when there is no room, and never off the window.
  useLayoutEffect(() => {
    if (!at || !ref.current) { setPos(null); return; }
    const { width, height } = ref.current.getBoundingClientRect();
    const r = at.rect;
    const right = r.right + 14;
    const x = right + width < window.innerWidth - 8 ? right : Math.max(8, r.left - width - 14);
    const y = Math.max(8, Math.min(r.top - 8, window.innerHeight - height - 8));
    setPos({ x, y });
  }, [at]);
  if (!at) return null;
  const Body = { gem: GemCard, item: ItemCard, node: NodeCard }[at.kind];
  return html`<div class="hc" role="tooltip" ref=${ref} style=${{ left: `${pos?.x ?? 0}px`, top: `${pos?.y ?? 0}px`, visibility: pos ? 'visible' : 'hidden' }}>
    <${Body} ...${at.payload} data=${data} level=${at.payload.level ?? level} /></div>`;
}

const Fact = ({ k, v }) => html`<div class="hc-fact"><dt>${k}</dt><dd>${v}</dd></div>`;

function GemCard({ name, data, level }) {
  const gem = data.gems.find((g) => g.name === name);
  if (!gem) return html`<p>${name}</p>`;
  const support = gem.kind === 'support';
  const early = !support && gem.reqLevel > level;
  const gemLevel = gemLevelFor(Math.max(level, gem.reqLevel ?? 1));
  const now = gemAt(data.skills?.[name], gemLevel);
  return html`
    <div class="hc-head">
      <${GemIcon} art=${data.art} gem=${gem} name=${name} size=${60} />
      <div><div class="hc-name">${name}</div>
        <div class="hc-kind">${support ? t('Support gem\'as') : t('Skill\'as, {0} lygio gem\'as', gemLevel)}</div>
        <div class="hc-kind">${gem.tags.join(', ')}</div></div>
    </div>
    ${early && html`<p class="hc-warn">${t('Galėsi naudoti nuo {0} lygio. Skaičiai – tam lygiui.', gem.reqLevel)}</p>`}
    <dl class="hc-facts">
      ${now?.cost?.amount && html`<${Fact} k=${t('Kaina')} v=${`${now.cost.amount} ${now.cost.kind}`} />`}
      ${now?.spirit && html`<${Fact} k=${t('Užima')} v=${`${now.spirit} Spirit`} />`}
      ${now?.costMult && html`<${Fact} k=${t('Skill\'o kaina')} v=${`× ${now.costMult}%`} />`}
      ${now?.cast && html`<${Fact} k=${t('Trukmė')} v=${`${now.cast} s`} />`}
      ${now?.cooldown && html`<${Fact} k="Cooldown" v=${`${now.cooldown} s${now.uses ? ` (${now.uses}×)` : ''}`} />`}
      ${gem.weapon && html`<${Fact} k=${t('Ginklas')} v=${gem.weapon} />`}
    </dl>
    ${gem.description && html`<p class="hc-desc">${gem.description}</p>`}
    ${(now?.sets ?? []).slice(0, 3).map((s) => html`
      <div class="hc-set">
        ${(s.label || s.dmg) && html`<div class="hc-set-head"><b>${s.label ?? ''}</b>${s.dmg && html`<span>${t('{0}% ginklo žalos', s.dmg)}</span>`}</div>`}
        ${s.lines.slice(0, 4).map((l) => html`<div class="hc-line">${l}</div>`)}
      </div>`)}
    ${now?.quality.length > 0 && html`<div class="hc-set"><div class="hc-set-head"><b>${t('Su 20% kokybe')}</b></div>${now.quality.map((l) => html`<div class="hc-line">${l}</div>`)}</div>`}`;
}

const signed = (n) => `${n > 0 ? '+' : ''}${n}%`;

function ItemCard({ item, cls, next, level }) {
  const dps = baseDps(item);
  const gain = next && dps ? Math.round((baseDps(next) / dps - 1) * 100) : null;
  return html`
    <div class="hc-item">
      <${ItemIcon} item=${item} box=${150} />
      <div>
        <div class="hc-name">${item.name}</div>
        <div class="hc-kind">${cls}</div>
        <dl class="hc-facts">
          ${item.dmg && html`<${Fact} k=${t('Fizinė žala')} v=${`${item.dmg[0]}–${item.dmg[1]}`} />`}
          ${item.aps && html`<${Fact} k=${t('Smūgiai per s')} v=${item.aps.toFixed(2)} />`}
          ${item.crit && html`<${Fact} k=${t('Crit tikimybė')} v=${`${item.crit}%`} />`}
          ${dps && html`<${Fact} k="DPS" v=${dps} />`}
          ${item.armour && html`<${Fact} k="Armour" v=${item.armour} />`}
          ${item.evasion && html`<${Fact} k="Evasion" v=${item.evasion} />`}
          ${item.es && html`<${Fact} k="Energy Shield" v=${item.es} />`}
          ${item.block && html`<${Fact} k="Block" v=${`${item.block}%`} />`}
          <${Fact} k=${t('Reikia')} v=${[t('{0} lygio', item.level), ...(item.req ?? []).map((n, i) => n > 0 && `${n} ${['Str', 'Dex', 'Int'][i]}`)].filter(Boolean).join(', ')} />
        </dl>
      </div>
    </div>
    ${item.implicit && html`<div class="hc-set">${item.implicit.map((l) => html`<div class="hc-line">${l}</div>`)}</div>`}
    ${next && html`<div class="hc-set"><div class="hc-set-head"><b>${t('Kita bazė')}: ${next.name}</b><span>${t('nuo {0} lygio', next.level)}</span></div>
      ${gain !== null && html`<div class="hc-line">${t('{0} bazinio DPS, palyginti su šia', signed(gain))}</div>`}</div>`}
    ${item.level > level && html`<p class="hc-warn">${t('Šiai bazei tavo lygis dar per žemas.')}</p>`}
    <p class="hc-foot">${t('Plikos bazės skaičiai, be papildomų savybių.')}</p>`;
}

function NodeCard({ node, state = 'todo', data }) {
  return html`
    <div class="hc-head"><${NodeBadge} art=${data.art} node=${node} state=${state} size=${52} />
      <div><div class="hc-name">${String(node.name).trim()}</div><div class="hc-kind">${kindName(node.kind)}</div></div></div>
    <div class="hc-set">${(node.stats ?? []).map((s) => html`<div class="hc-line">${s}</div>`)}</div>`;
}
