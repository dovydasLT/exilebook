// The side menu: six places, and at the bottom who is being played.

import { html, cx } from './lib.mjs';
import { getLang, LANGS, t } from '../core/i18n.mjs';
import { ClassArt } from './art.mjs';

const api = window.api;

// Small line drawings in one weight, made for this menu.
const ICONS = {
  now: 'M10 2.5 12.2 7.8 17.5 10 12.2 12.2 10 17.5 7.8 12.2 2.5 10 7.8 7.8Z',
  atlas: 'M3 5.2 7.4 3l5.2 2.2L17 3v11.8L12.6 17l-5.2-2.2L3 17ZM7.4 3v11.8M12.6 5.2V17',
  tree: 'M10 17v-6M10 11 5 7.2M10 11l5-3.8M5 7.2a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM15 7.2a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM10 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  skills: 'M16.5 3.5 8 12M16.5 3.5h-3.2L6.4 10.4M16.5 3.5v3.2L9.6 13.6M4.6 9.8l5.6 5.6M6.4 13.6 3.5 16.5',
  campaign: 'M5 17.5V3M5 3.5h9.5l-2.2 3.2 2.2 3.3H5',
  gear: 'M10 2.8 16 5v4.6c0 3.6-2.4 6.2-6 7.6-3.6-1.4-6-4-6-7.6V5ZM10 6.5v7M7.2 9.6h5.6',
  library: 'M4 4.2c2.2-1 4.2-.8 6 .6 1.8-1.4 3.8-1.6 6-.6v11.3c-2.2-1-4.2-.8-6 .6-1.8-1.4-3.8-1.6-6-.6ZM10 4.8v11.3',
  settings: 'M3 6h8M15 6h2M3 14h2M9 14h8M13 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM7 16a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
};
const Icon = ({ name }) => html`<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d=${ICONS[name]} /></svg>`;

export function Nav({ data, state, character, ascId, page, setPage, marks }) {
  const places = [['now', t('Dabar')], ['atlas', t('Žemėlapis')], ['tree', t('Pasyvų medis')], ['skills', t('Skill\'ai ir daiktai')], ['gear', t('Mano daiktai')], ['campaign', t('Kampanija')], ['library', t('Build\'ai')]];
  const names = Object.keys(state.characters);
  const syncedAt = state.syncedAt ? new Date(state.syncedAt).toLocaleTimeString(getLang() === 'en' ? 'en-GB' : 'lt-LT', { hour: '2-digit', minute: '2-digit' }) : null;
  const on = page === 'overview' ? 'library' : page;
  return html`
    <aside class="side">
      <div class="word">Exilebook</div>
      <nav>
        ${places.map(([id, label]) => html`
          <button key=${id} class=${cx('place', on === id && 'is-on')} aria-current=${on === id ? 'page' : null} onClick=${() => setPage(id)}>
            <${Icon} name=${id} /><span>${label}</span>
            ${marks[id] > 0 && html`<span class=${cx('place-mark', id === 'campaign' && 'is-lost')} title=${id === 'campaign' ? t('Palikti atlygiai') : id === 'gear' ? t('Nukopijuotas daiktas') : t('Laisvi taškai')}>${marks[id]}</span>`}
          </button>`)}
      </nav>
      <div class="side-foot">
        ${character && html`
          <div class="who">
            <${ClassArt} art=${data.art} cls=${character.cls} ascId=${ascId} size=${44} />
            <div class="who-text"><b>${character.name}</b><span>${t('{0}, {1} lygis', character.cls, character.level)}</span></div>
            ${names.length > 1 && html`<select class="who-pick" value=${character.name} onChange=${(e) => api.activateCharacter(e.target.value)} aria-label=${t('Keisti veikėją')}>
              ${names.map((n) => html`<option value=${n}>${n} (${state.characters[n].cls}, ${state.characters[n].level})</option>`)}</select>`}
          </div>`}
        ${state.update?.status === 'found' && html`<button class="btn upd" onClick=${() => setPage('settings')}>${t('Nauja versija {0}', state.update.version)}</button>`}
        <p class=${cx('sync', !state.logFound && 'is-bad')} title=${t('Lygį, zoną ir pasyvus programa skaito iš žaidimo žurnalo Client.txt. Tas pats rodoma ir overlay.')}>
          <i class="dot" />${state.logFound ? `${t('Seka žaidimą')}${syncedAt ? `, ${syncedAt}` : ''}` : t('Žaidimo žurnalas nerastas')}</p>
        <div class="side-row">
          <button class=${cx('place place-s', page === 'settings' && 'is-on')} onClick=${() => setPage('settings')}><${Icon} name="settings" /><span>${t('Nustatymai')}</span></button>
          <div class="lang" role="group" aria-label=${t('Programos kalba')}>
            ${LANGS.map(([id, name]) => html`<button class=${cx(state.lang === id && 'is-on')} title=${name} aria-pressed=${state.lang === id} onClick=${() => api.patchSettings({ lang: id })}>${id.toUpperCase()}</button>`)}
          </div>
        </div>
      </div>
    </aside>`;
}
