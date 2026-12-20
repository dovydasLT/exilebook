// Words for gear: what a copied item is worth next to the worn one, and what is wrong with the loadout.
// Shared by the main window and the overlay, so both say the same thing.

import { html, cx } from './lib.mjs';
import { t } from '../core/i18n.mjs';
import { compareItem, parseItem } from '../core/items.mjs';

export const slotName = (slot) => (/^(weapon|offhand)[23]$/.test(slot) ? `${slotName(slot.slice(0, -1))}, Set ${slot.at(-1)}` : /^charm\d?$/.test(slot) ? `Charm ${slot.slice(5)}`.trim() : null) ?? ({
  weapon: t('Ginklas'), offhand: t('Antra ranka'), helmet: t('Šalmas'), body: t('Šarvai'), gloves: t('Pirštinės'), boots: t('Batai'),
  belt: t('Diržas'), amulet: t('Amuletas'), lifeFlask: 'Life flask', manaFlask: 'Mana flask', ring: t('Žiedas'), ring1: t('Žiedas 1'), ring2: t('Žiedas 2'),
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
    lowRes: () => [t('Trūksta atsparumų: {0}', issue.low.map((r) => CHANGE[r]()).join(', ')), t('Dabar turi Fire {0}%, Cold {1}%, Lightning {2}% (zonos jau atima {4}%). Verta turėti bent {3}%: su 50% gauni dvigubai daugiau žalos nei su 75%.', total.fire, total.cold, total.lightning, issue.goal, issue.penalty)],
    emptySockets: () => [t('Tušti lizdai: {0}', slotList(issue.slots)), t('Įdėk runą: ginkle ji duoda žalos, šarvuose – atsparumų.')],
    noQuality: () => [t('Ginklas be quality'), t('Panaudok Blacksmith\'s Whetstone – tai pigi žala.')],
    oldFlask: () => [t('Pasenęs life flask\'as'), t('Nešioji {0}, o tavo lygiui jau yra {1} Life Flask. Pirk pas prekeivį: naujas pradeda tuščias, tad keisk mieste.', issue.have, issue.better)],
    noLife: () => [t('Be Life: {0}', slotList(issue.slots)), t('Kiekvienas šarvo gabalas turėtų duoti Life.')],
  })[issue.key]?.() ?? [issue.key, ''];
}

/** Why the game refused a currency item, and what to do instead. Keys are the game's own messages. */
export function failText(reason) {
  return ({
    'Target is not Normal Rarity': () => t('Šitas orb\'as veikia tik baltą (normal) daiktą. Tavo daiktas jau mėlynas ar geltonas – jam reikia kito orb\'o.'),
    'Target is not Magic': () => t('Šitas orb\'as veikia tik mėlyną (magic) daiktą. Baltą pirma paversk mėlynu su Orb of Transmutation.'),
    'Target is not Rare': () => t('Šitas orb\'as veikia tik geltoną (rare) daiktą. Mėlyną pirma paversk geltonu su Regal Orb.'),
    'Target is not Normal or Magic': () => t('Šitas daiktas veikia tik baltą arba mėlyną daiktą, o tavo jau geltonas.'),
    'Item cannot increase in Rarity': () => t('Daiktas jau aukščiausio galimo retumo. Geltonam naujas savybes prideda Exalted Orb.'),
    'Item has no space for more Mods': () => t('Daiktas pilnas: mėlynas turi 2 savybes, geltonas 6. Mėlyną paversk geltonu su Regal Orb, tada dėk Exalted Orb.'),
    'Target has no mods to modify': () => t('Daiktas neturi savybių, kurias būtų galima keisti. Pirma suteik jam savybių.'),
    'Target is already identified': () => t('Daiktas jau identifikuotas.'),
    'Item cannot be identified': () => t('Šito daikto identifikuoti nereikia.'),
    'Item has no Sockets': () => t('Runai reikia lizdo. Lizdą prideda Artificer\'s Orb.'),
    'Item is not a Martial Weapon': () => t('Tai tik ginklams, kuriais mušama (kardai, lankai ir pan.). Šarvų quality kelia Armourer\'s Scrap.'),
    'Item is not a Wand, Staff or Sceptre': () => t('Tai tik wand, staff ir sceptre. Kardo ar lanko quality kelia Blacksmith\'s Whetstone.'),
    'Item cannot apply to the target item': () => t('Šitų dviejų daiktų negalima naudoti kartu.'),
  })[reason]?.() ?? null;
}

/** The usual way from a white item to a good one. */
export const craftSteps = () => [
  t('Rask baltą daiktą ant geros bazės (ginklui – naujausia tavo lygio bazė).'),
  t('Orb of Transmutation: baltas tampa mėlynu su 1 savybe.'),
  t('Orb of Augmentation: mėlynam prideda antrą savybę.'),
  t('Regal Orb: mėlynas tampa geltonu (rare) ir gauna dar vieną savybę.'),
  t('Exalted Orb: geltonam prideda po savybę, kol jų yra 6.'),
  t('Lizdui – Artificer\'s Orb, į lizdą – runa. Quality: Blacksmith\'s Whetstone ginklui, Armourer\'s Scrap šarvams.'),
];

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
