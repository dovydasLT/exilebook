// Variants tab: every build of the class side by side, so the player picks by playstyle.

import { html, cx } from '../lib.mjs';
import { t } from '../../core/i18n.mjs';
import { routeState } from '../../core/player.mjs';
import { ClassArt, GemIcon } from '../art.mjs';
import { hover } from '../hover.mjs';

const styleName = (s) => ({ boss: t('Bosų žudikas'), clear: t('Greitas valymas'), safe: t('Saugus'), allround: t('Universalus') })[s] ?? null;
const ratingNames = () => [['boss', t('Bosai')], ['clear', t('Būriai')], ['safety', t('Saugumas')], ['ease', t('Paprastumas')], ['budget', t('Pigumas')]];

/** Five marks; the number is also read out. */
const Score = ({ label, value }) => html`
  <div class="score"><span>${label}</span><span class="score-bar" role="img" aria-label=${`${label}: ${value} / 5`}>${[1, 2, 3, 4, 5].map((i) => html`<i class=${cx(i <= value && 'is-on')} />`)}</span></div>`;

export function VariantsTab({ build, builds, data, tracker, onOpen, onFollow }) {
  const list = builds.filter((b) => b.class === build.class).sort((a, b) => (b.ratings?.boss ?? 0) - (a.ratings?.boss ?? 0));
  const mainTaken = (tracker?.taken ?? []).filter((id) => data.tree.nodes[id] && !data.tree.nodes[id].asc);
  return html`
    <p class="lede" style=${{ marginTop: '26px' }}>${t('Tos pačios klasės build\'ai skirtingam žaidimo stiliui. Stipriausias prieš bosus – pirmas.')}</p>
    <p class="muted">${t('Balai – šaltinių palyginimas tarpusavyje, ne matavimas žaidime.')}</p>
    <div class="variants">
      ${list.map((b) => {
        const ascId = data.tree.classes.find((c) => c.name === b.class)?.ascendancies.find((a) => a.name === b.ascendancy)?.id ?? null;
        const main = b.stages.at(-1)?.skills ?? [];
        const mine = tracker?.buildId === b.id;
        const fit = mainTaken.length ? routeState(b.passives, mainTaken).done.length : null;
        return html`
          <section class=${cx('variant', mine && 'is-mine')} key=${b.id}>
            <div class="variant-head"><${ClassArt} art=${data.art} cls=${b.class} ascId=${ascId} size=${64} />
              <div><h2>${b.name}</h2><p class="muted">${[b.ascendancy, styleName(b.style)].filter(Boolean).join(', ')}</p></div></div>
            <div class="variant-gems">${main.slice(0, 6).map((s) => html`<span tabindex="0" ...${hover('gem', { name: s.gem })}><${GemIcon} art=${data.art} gem=${data.gems.find((g) => g.name === s.gem)} name=${s.gem} size=${36} /></span>`)}</div>
            <p>${b.summary}</p>
            ${b.ratings && html`<div class="scores">${ratingNames().map(([k, label]) => html`<${Score} label=${label} value=${b.ratings[k]} />`)}</div>`}
            ${b.bossNote && html`<div class="variant-boss"><b>${t('Prieš bosus')}</b><p>${b.bossNote}</p></div>`}
            ${b.bugNote && html`<div class="bug"><b>${t('Remiasi bug\'u')}</b><p>${b.bugNote}</p></div>`}
            ${fit !== null && html`<p class="variant-fit">${t('Tinka {1} iš {2} taškų, kuriuos {0} jau paėmė.', tracker.name, fit, mainTaken.length)}${fit < mainTaken.length ? ` ${t('Kitus ({0}) tektų grąžinti už auksą.', mainTaken.length - fit)}` : ''}</p>`}
            <div class="variant-acts">
              ${tracker && (mine
                ? html`<span class="tag tag-done">${t('{0} seka šį build\'ą', tracker.name)}</span>`
                : html`<button class="btn btn-do" onClick=${() => onFollow(b.id)}>${t('Sekti šį build\'ą')}</button>`)}
              ${b.id !== build.id && html`<button class="btn" onClick=${() => onOpen(b.id)}>${t('Peržiūrėti')}</button>`}
            </div>
          </section>`;
      })}
    </div>`;
}
