// Words for gear: what a copied item is worth next to the worn one, and what is wrong with the loadout.
// Shared by the main window and the overlay, so both say the same thing.

import { html, cx } from './lib.mjs';
import { t } from '../core/i18n.mjs';
import { compareItem, parseItem } from '../core/items.mjs';

export const slotName = (slot) => ({
  weapon: t('Ginklas'), offhand: t('Antra ranka'), helmet: t('Šalmas'), body: t('Šarvai'), gloves: t('Pirštinės'), boots: t('Batai'),
  belt: t('Diržas'), amulet: t('Amuletas'), ring: t('Žiedas'), ring1: t('Žiedas 1'), ring2: t('Žiedas 2'),
})[slot] ?? slot;
const slotList = (slots) => slots.map(slotName).join(', ');
const CHANGE = { pdps: () => t('fizinis DPS'), edps: () => t('elementinis DPS'), life: () => 'Life', fire: () => 'Fire Resistance', cold: () => 'Cold Resistance', lightning: () => 'Lightning Resistance',
  chaos: () => 'Chaos Resistance', move: () => 'Movement Speed', spirit: () => 'Spirit', sockets: () => t('lizdai') };
const PERCENT = new Set(['fire', 'cold', 'lightning', 'chaos', 'move']);

/** A loadout problem as a title and a reason. */
export function issueText(issue) {
  const { total } = issue;
  return ({
    empty: () => [t('Parodyk programai savo daiktus'), t('Žaidime užvesk pelę ant užsidėto daikto ir spausk Ctrl+C. Pradėk nuo ginklo.')],
    unscanned: () => [t('Dar nemačiau: {0}', slotList(issue.slots)), t('Žaidime užvesk pelę ant daikto ir spausk Ctrl+C.')],
    wrongWeapon: () => [t('Ne tas ginklas'), t('Nešioji {0}, o šiam build\'ui reikia: {1}.', issue.have, issue.wants.join(', '))],
    weakWeapon: () => [t('Keisk ginklą'), t('Tavo ginklas duoda {0} DPS. Net paprasta balta {1} duoda {2}.', issue.dps, issue.base, issue.white)],
    oldBase: () => [t('Ieškok naujos ginklo bazės: {0}', issue.better), t('Nešioji {0}. Nuo {1} lygio krenta stipresnė bazė.', issue.have, issue.level)],
    slowBoots: () => [t('Batai be Movement Speed'), t('Greitis yra ir saugumas, ir tempas. Ieškok batų bent su 10%.')],
    lowRes: () => [t('Trūksta atsparumų: {0}', issue.low.map((r) => CHANGE[r]()).join(', ')), t('Iš daiktų turi Fire {0}%, Cold {1}%, Lightning {2}%. Tavo lygiui verta turėti bent {3}%.', total.fire, total.cold, total.lightning, issue.goal)],
    emptySockets: () => [t('Tušti lizdai: {0}', slotList(issue.slots)), t('Įdėk runą: ginkle ji duoda žalos, šarvuose – atsparumų.')],
    noQuality: () => [t('Ginklas be quality'), t('Panaudok Blacksmith\'s Whetstone – tai pigi žala.')],
    noLife: () => [t('Be Life: {0}', slotList(issue.slots)), t('Kiekvienas šarvo gabalas turėtų duoti Life.')],
  })[issue.key]?.() ?? [issue.key, ''];
}

/** The verdict on the item copied last. */
export function verdictOf(copied, { loadout, profile, level, bases }) {
  const item = parseItem(copied.text, bases);
  const r = compareItem(item, loadout, profile, level);
  const title = copied.worn ? t('Įrašyta: dabar nešioji šitą')
    : ({
      better: () => t('Geresnis – užsidėk'), later: () => t('Geresnis, bet reikės {0} lygio', r.needsLevel), worse: () => t('Blogesnis už tavo'), same: () => t('Maždaug toks pat'),
      first: () => t('Pirmas šitos vietos daiktas'), wrong: () => t('Šiam build\'ui netinka'), unknown: () => (r.unidentified ? t('Pirma identifikuok') : t('Ne ekipuotė')),
    })[r.verdict]();
  const tone = copied.worn ? 'good' : { better: 'good', later: 'good', first: 'good', worse: 'bad', wrong: 'bad' }[r.verdict] ?? 'plain';
  const note = r.verdict === 'wrong' ? t('Build\'ui reikia: {0}', r.wants.join(', ')) : r.worn ? t('Palyginta su: {0}', r.worn.name) : r.slot && !r.unidentified ? t('Šitos vietos daikto dar nemačiau.') : '';
  return { item, ...r, title, tone, note };
}

export function Verdict({ copied, ctx, wearKey = null, onWear = null, onClose = null }) {
  const v = verdictOf(copied, ctx);
  const sign = (c) => `${c.diff > 0 ? '+' : ''}${c.diff}${PERCENT.has(c.key) ? '%' : ''} ${CHANGE[c.key]()}`;
  return html`
    <div class=${cx('vd', `is-${v.tone}`)} role="status">
      <div class="vd-name">${v.item.name}${v.slot ? `, ${slotName(v.slot)}` : ''}</div>
      <div class="vd-title">${v.title}${v.worn && !copied.worn && v.pct !== 0 ? html`<span>${v.pct > 0 ? '+' : ''}${v.pct}%</span>` : ''}</div>
      ${v.changes.length > 0 && html`<div class="vd-changes">${v.changes.slice(0, 5).map((c) => html`<span key=${c.key} class=${c.diff > 0 ? 'up' : 'down'}>${sign(c)}</span>`)}</div>`}
      ${v.note && html`<div class="vd-note">${v.note}</div>`}
      ${!copied.worn && v.slot && !v.unidentified && v.verdict !== 'wrong' && html`<div class="vd-acts">
        ${onWear && html`<button class="btn btn-s btn-do" onClick=${() => onWear(v.slot)}>${t('Užsidėjau šitą')}</button>`}
        ${wearKey && html`<span>${t('{0} – užsidėjau šitą', wearKey)}</span>`}
        ${onClose && html`<button class="btn btn-s" onClick=${onClose}>${t('Uždaryti')}</button>`}
      </div>`}
    </div>`;
}
