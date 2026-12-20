// My gear: what the character wears (as far as the app has been shown), what to change first,
// what to look for in each slot at this level, and the loot filter made for the build.

import { html, useState, cx } from '../lib.mjs';
import { t } from '../../core/i18n.mjs';
import { stageForLevel } from '../../core/build.mjs';
import { baseLadder, itemClassesOf } from '../../core/gear.mjs';
import { SLOTS, physDps, eleDps, printedClass, resistGoal, resistNow, resistPenalty, slotOf } from '../../core/items.mjs';
import { ItemIcon, Meter, baseStats } from '../art.mjs';
import { hover } from '../hover.mjs';
import { Verdict, craftSteps, failText, issueText, slotName } from '../verdict.mjs';

const api = window.api;

/** What the build says to look for in a slot, and the base that fits the level. */
function wantFor(slot, stage, level, art) {
  const kind = slot.replace(/\d$/, '');
  for (const row of stage?.gear ?? []) {
    const hit = itemClassesOf(row).find((c) => slotOf({ cls: printedClass(c.cls) }) === kind);
    if (hit) return { row, cls: hit.cls, ...baseLadder(art.items[hit.cls] ?? [], level, hit.attr) };
  }
  return null;
}

const numbers = (item) => [
  item.phys && `${Math.round(physDps(item) + eleDps(item))} DPS`, item.stats.life && `+${item.stats.life} Life`,
  ...['fire', 'cold', 'lightning'].map((r) => item.stats[r] && `+${item.stats[r]}% ${r[0].toUpperCase()}${r.slice(1)}`),
  item.stats.move && `${item.stats.move}% Movement Speed`, item.sockets && t('lizdai: {0}', `${item.runes}/${item.sockets}`),
].filter(Boolean).join(', ');

export function GearView({ data, build, character, sit, state }) {
  const { art } = data;
  const { loadout, gear, profile } = sit;
  const [filter, setFilter] = useState(null);
  const stage = stageForLevel(build, character.level);
  const total = resistNow(loadout, character.level, sit.bonus);
  const penalty = resistPenalty(character.level);
  const goal = resistGoal(character.level);
  const remove = (slot) => { const { [slot]: _, ...rest } = character.loadout ?? {}; api.patchCharacter(character.name, { loadout: rest }); };
  const ctx = { loadout, profile, level: character.level, bases: art.items };
  const iconOf = (item) => (art.items[Object.keys(art.items).find((k) => printedClass(k) === item.cls)] ?? []).find((b) => b.name === item.base) ?? null;
  const write = async () => setFilter(await api.writeFilter(build.id));

  return html`
    <div class="main-scroll">
      <header class="page-head"><h1>${t('Mano daiktai')}</h1>
        <p class="muted">${t('Programa mato tik tuos daiktus, kuriuos jai parodai: žaidime užvesk pelę ant daikto ir spausk Ctrl+C.')}</p></header>

      <section class=${cx('scan', state.scanning && 'is-on')}>
        ${state.scanning
          ? html`<div><b>${t('Skaitau užsidėtus daiktus')}</b><p>${t('Žaidime atsidaryk inventorių ir spausk Ctrl+C ant kiekvieno užsidėto daikto. Kiekvienas iškart atsiras čia.')}</p></div>
              <button class="btn btn-main" onClick=${() => api.scanItems(false)}>${t('Baigiau')}</button>`
          : html`<div><b>${t('Kiekvienas nukopijuotas daiktas palyginamas su tavo')}</b><p>${t('Radai daiktą ar žiūri pas prekeivį? Ctrl+C ant jo, ir overlay pasakys, ar jis geresnis.')}</p></div>
              <button class="btn btn-main" onClick=${() => api.scanItems(true)}>${t('Nuskaityti užsidėtus daiktus')}</button>`}
      </section>

      ${state.item && html`<${Verdict} copied=${state.item} ctx=${ctx} wearKey=${state.hotkeys.wearItem} onWear=${(slot) => api.wearItem(slot)} onClose=${() => api.dismissItem()} />`}

      <div class="now-cols gear-cols">
        <section>
          <h2 class="atlas-h">${t('Ką keisti pirmiausia')}</h2>
          ${gear.length === 0 && html`<p class="muted">${t('Nieko skubaus: tai, ką parodei, tinka tavo lygiui.')}</p>`}
          <ul class="know">${gear.map((issue) => { const [title, why] = issueText(issue); return html`<li key=${issue.key} class=${cx(issue.weight >= 2 && 'is-lost')}><b>${title}</b>${why}</li>`; })}</ul>

          <h2 class="atlas-h" style=${{ marginTop: '30px' }}>${t('Tavo atsparumai dabar')}</h2>
          ${['fire', 'cold', 'lightning'].map((r) => html`
            <div class="res" key=${r}><span>${r[0].toUpperCase()}${r.slice(1)}</span><${Meter} done=${Math.max(0, total[r])} total=${75} tone=${total[r] >= goal ? 'verd' : 'gilt'} /><b>${total[r]}%</b></div>`)}
          <p class="muted" style=${{ fontSize: '13px', marginTop: '6px' }}>${penalty > 0 ? t('Tavo lygio zonos atima {0}%. Jau įskaičiuota: parodyti daiktai ir pažymėti kampanijos atlygiai. Tikslas – bent {1}%, riba 75%.', penalty, goal) : t('Iki 16 lygio zonos atsparumų neatima. Skaičiuojama iš parodytų daiktų ir pažymėtų kampanijos atlygių.')}</p>

          <h2 class="atlas-h" style=${{ marginTop: '30px' }}>${t('Kaip pasigerinti daiktą')}</h2>
          ${state.tip && failText(state.tip.reason) && html`<p class="way is-shut">${t('Ką tik nesuveikė')}: ${failText(state.tip.reason)}</p>`}
          <ol class="steps" style=${{ marginTop: '10px' }}>${craftSteps().map((s) => html`<li>${s}</li>`)}</ol>

          <h2 class="atlas-h" style=${{ marginTop: '30px' }}>${t('Loot filtras šiam build\'ui')}</h2>
          <p class="spot-how">${t('Paryškina tavo ginklo bazes, gem\'us, runas ir currency, o nereikalingus baltus ir mėlynus daiktus paslepia. Skirtas kampanijai, iki maždaug 65 lygio.')}</p>
          <p style=${{ marginTop: '10px' }}><button class="btn" onClick=${write}>${t('Įrašyti filtrą į žaidimą')}</button></p>
          ${filter && (filter.ok
            ? html`<p class="way">${t('Įrašyta. Žaidime: Options → Game → Item Filter → Exilebook. Jei žaidimas jau atidarytas, spausk ten „Reload".')}</p><p class="muted path">${filter.file}</p>`
            : html`<p class="way is-shut">${t('Neradau žaidimo nustatymų aplanko „My Games\\Path of Exile 2". Paleisk žaidimą bent kartą.')}</p>`)}
        </section>

        <section>
          <h2 class="atlas-h">${t('Ką nešioji ir ko ieškoti')}</h2>
          ${SLOTS.map((slot) => {
            const item = loadout[slot];
            const want = wantFor(slot, stage, character.level, art);
            if (!item && !want && (slot === 'offhand' || slot === 'ring2')) return null;
            return html`
              <div class="slot" key=${slot}>
                <span class="slot-pic" ...${item && iconOf(item) ? hover('item', { item: iconOf(item), cls: item.cls, next: null }) : {}}><${ItemIcon} item=${item ? iconOf(item) : want?.now ?? null} box=${52} /></span>
                <div>
                  <div class="slot-name">${slotName(slot)}</div>
                  ${item
                    ? html`<div class="slot-item">${item.name}${item.base !== item.name ? html`<small>${item.base}</small>` : ''}</div><div class="slot-nums">${numbers(item) || t('be svarbių savybių')}</div>`
                    : html`<div class="slot-item is-none">${t('dar neparodyta')}</div>`}
                  ${want && html`<div class="slot-want">${t('Ieškok')}: ${want.row.want}${want.now && baseStats(want.now) ? `. ${t('Bazė tavo lygiui: {0}', want.now.name)}` : ''}${want.next ? `, ${t('nuo {0} lygio – {1}', want.next.level, want.next.name)}` : ''}</div>`}
                </div>
                ${item && html`<button class="x" title=${t('Pašalinti')} onClick=${() => remove(slot)}>✕</button>`}
              </div>`;
          })}
        </section>
      </div>
    </div>`;
}
