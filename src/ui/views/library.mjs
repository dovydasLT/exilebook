// Builds: pick a class, compare its builds by playstyle, follow one, or make your own.

import { html, useEffect, useState, cx } from '../lib.mjs';
import { t } from '../../core/i18n.mjs';
import { routeState } from '../../core/player.mjs';
import { ClassArt, GemIcon } from '../art.mjs';
import { hover } from '../hover.mjs';

export const styleName = (s) => ({ boss: t('Bosų žudikas'), clear: t('Greitas valymas'), safe: t('Saugus'), allround: t('Universalus') })[s] ?? null;
const ratingNames = () => [['boss', t('Bosai')], ['clear', t('Būriai')], ['safety', t('Saugumas')], ['ease', t('Paprastumas')], ['budget', t('Pigumas')]];
const ascIdOf = (data, b) => data.tree.classes.find((c) => c.name === b.class)?.ascendancies.find((a) => a.name === b.ascendancy)?.id ?? null;

/** Five marks; the number is also read out. */
export const Scores = ({ ratings }) => html`<div class="scores">${ratingNames().map(([k, label]) => html`
  <div class="score" key=${k}><span>${label}</span><span class="score-bar" role="img" aria-label=${`${label}: ${ratings[k]} / 5`}>${[1, 2, 3, 4, 5].map((i) => html`<i class=${cx(i <= ratings[k] && 'is-on')} />`)}</span></div>`)}</div>`;

export function LibraryView({ data, builds, errors, problemsOf, character, followedId, onOpen, onFollow, onNew, onImport, onImportFiles }) {
  const classes = data.tree.classes.map((c) => c.name);
  const [cls, setCls] = useState(character && classes.includes(character.cls) ? character.cls : classes[0]);
  useEffect(() => { if (character && classes.includes(character.cls)) setCls(character.cls); }, [character?.cls]);
  const list = builds.filter((b) => b.class === cls).sort((a, b) => (b.ratings?.boss ?? 0) - (a.ratings?.boss ?? 0));
  const mine = character?.cls === cls ? character : null;
  const taken = (mine?.taken ?? []).filter((id) => data.tree.nodes[id] && !data.tree.nodes[id].asc);

  return html`
    <div class="main-scroll">
      <header class="page-head"><h1>${t('Build\'ai')}</h1>
        <div class="page-acts"><button class="btn" title=${t('Path of Building kodas iš Mobalytics, Maxroll ar poe.ninja, arba Exilebook kodas')} onClick=${onImport}>${t('Įklijuoti build\'o kodą')}</button><button class="btn" title=${t('Žaidimo Build Planner failai (.build) arba jų zip iš gidų svetainės')} onClick=${onImportFiles}>${t('Įkelti iš failų')}</button><button class="btn" onClick=${() => onNew(cls)}>${t('Naujas {0} build\'as', cls)}</button></div></header>
      <div class="classes" role="group" aria-label=${t('Klasė')}>
        ${classes.map((c) => html`
          <button key=${c} class=${cx(c === cls && 'is-on')} aria-pressed=${c === cls} onClick=${() => setCls(c)}>
            <${ClassArt} art=${data.art} cls=${c} size=${64} /><span>${c}</span></button>`)}
      </div>
      ${errors.map((e) => html`<p class="problems" key=${e.file}>${t('Failo {0} perskaityti nepavyko', e.file)}</p>`)}
      <div class="lib">
        ${list.map((b) => {
          const followed = b.id === followedId;
          const fit = taken.length ? routeState(b.passives, taken).done.length : null;
          const bad = problemsOf.get(b.id)?.length ?? 0;
          return html`
            <article class=${cx('lib-row', followed && 'is-mine')} key=${b.id}>
              <button class="lib-main" onClick=${() => onOpen(b.id)}>
                <${ClassArt} art=${data.art} cls=${b.class} ascId=${ascIdOf(data, b)} size=${88} />
                <span class="lib-text">
                  <span class="lib-name">${b.name}</span>
                  <span class="lib-meta">${[b.ascendancy, styleName(b.style)].filter(Boolean).join(', ')}
                    ${b.bugNote && html`<span class="tag tag-warn">${t('Remiasi bug\'u')}</span>`}${bad > 0 && html`<span class="tag tag-warn">${t('bėdų: {0}', bad)}</span>`}</span>
                  <span class="lib-sum">${b.summary || t('Aprašymo dar nėra.')}</span>
                </span>
              </button>
              <div class="lib-gems">${(b.stages.at(-1)?.skills ?? []).slice(0, 6).map((s) => html`<span key=${s.gem} tabindex="0" ...${hover('gem', { name: s.gem })}><${GemIcon} art=${data.art} gem=${data.gems.find((g) => g.name === s.gem)} name=${s.gem} size=${34} /></span>`)}</div>
              ${b.ratings ? html`<${Scores} ratings=${b.ratings} />` : html`<span />`}
              <div class="lib-do">
                ${mine && (followed ? html`<span class="lib-followed">${t('{0} seka šį build\'ą', mine.name)}</span>` : html`<button class="btn btn-do" onClick=${() => onFollow(b.id)}>${t('Sekti šį build\'ą')}</button>`)}
                ${fit !== null && html`<span class="muted">${t('Tinka {0} iš {1} paimtų taškų', fit, taken.length)}</span>`}
              </div>
            </article>`;
        })}
        ${list.length === 0 && html`<p class="muted">${t('{0} build\'o nėra', cls)}</p>`}
      </div>
      <p class="muted lib-note">${t('Balai – šaltinių palyginimas tarpusavyje, ne matavimas žaidime.')}</p>
    </div>`;
}
