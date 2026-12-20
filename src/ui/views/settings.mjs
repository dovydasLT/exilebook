// Settings: where the game log is, how the overlay looks, which keys drive it.

import { t, LANGS } from '../../core/i18n.mjs';
import { html, useState } from '../lib.mjs';

const KEYS = () => [
  ['toggleOverlay', t('Rodyti arba slėpti overlay')],
  ['nextPassive', t('Kitas pasyvų taškas (paėmiau)')],
  ['prevPassive', t('Ankstesnis pasyvų taškas')],
  ['toggleMouse', t('Leisti spaudyti overlay pele')],
  ['wearItem', t('Užsidėjau nukopijuotą daiktą')],
];
const CORNERS = () => [['top-right', t('Viršuje dešinėje')], ['top-left', t('Viršuje kairėje')], ['bottom-right', t('Apačioje dešinėje')], ['bottom-left', t('Apačioje kairėje')]];

function AddCharacter({ classes }) {
  const [name, setName] = useState('');
  const [cls, setCls] = useState(classes[0]);
  const add = async (e) => { e.preventDefault(); if (!name.trim()) return; await window.api.addCharacter(name, cls); setName(''); };
  return html`
    <form onSubmit=${add} class="row">
      <input type="text" style=${{ width: '230px' }} placeholder=${t('Veikėjo vardas, kaip žaidime')} value=${name} onInput=${(e) => setName(e.target.value)} aria-label=${t('Veikėjo vardas')} />
      <select style=${{ width: '140px' }} value=${cls} onChange=${(e) => setCls(e.target.value)} aria-label=${t('Klasė')}>${classes.map((c) => html`<option value=${c}>${c}</option>`)}</select>
      <button class="btn" type="submit">${t('Pridėti')}</button>
    </form>`;
}

/** What the updater is doing, in words. */
export function updateText(u) {
  return ({
    off: () => t('Atnaujinimų šaltinis dar nenustatytas, todėl programa pati atsinaujinti negali.'),
    idle: () => t('Dar netikrinta.'),
    checking: () => t('Tikrinu…'),
    none: () => t('Turi naujausią versiją.'),
    found: () => (u.canInstall ? t('Yra nauja versija {0}.', u.version)
      : u.portable ? t('Yra nauja versija {0}. Nešiojama programa pati atsinaujinti negali – parsisiųsk naują failą.', u.version)
      : t('Yra nauja versija {0}, bet jos failo negaliu patikrinti, todėl pats nediegsiu.', u.version)),
    downloading: () => t('Siunčiu versiją {0}: {1}%', u.version, u.pct),
    ready: () => t('Parsiųsta. Programa užsidarys ir įsidiegs nauja versija.'),
    error: () => (u.error === 'checksum' ? t('Parsiųstas failas nesutampa su kontroline suma. Jo nepaleidau.') : t('Nepavyko pasiekti atnaujinimų. Patikrink internetą ir bandyk dar kartą.')),
  })[u?.status ?? 'off']();
}

export function SettingsView({ state, data }) {
  const api = window.api;
  const [keys, setKeys] = useState(state.hotkeys);
  const overlay = state.overlay;
  const patchOverlay = (patch) => api.patchSettings({ overlay: patch });

  return html`
    <div class="main-scroll">
      <div class="settings">
        <header class="page-head"><h1>${t('Nustatymai')}</h1></header>

        <section class="sec">
          <h2>${t('Kalba')}</h2>
          <div class="field">
            <label for="lang">${t('Programos kalba')}</label>
            <select id="lang" style=${{ width: '240px' }} value=${state.lang} onChange=${(e) => api.patchSettings({ lang: e.target.value })}>
              ${LANGS.map(([id, name]) => html`<option value=${id}>${name}</option>`)}
            </select>
          </div>
        </section>

        <section class="sec">
          <h2>${t('Atnaujinimai')}</h2>
          <div class="field">
            <span>${t('Tavo versija')}</span>
            <div>
              <p><b class="num">${state.update?.current}</b></p>
              <p class=${state.update?.status === 'error' ? 'way is-shut' : 'muted'} role="status" style=${{ maxWidth: '70ch', marginTop: '4px' }}>${updateText(state.update)}</p>
              ${state.update?.status === 'downloading' && html`<progress max="100" value=${state.update.pct} style=${{ width: '260px', marginTop: '8px' }} />`}
              <div class="row" style=${{ marginTop: '8px' }}>
                ${state.update?.status === 'found' && state.update.canInstall && html`<button class="btn btn-main" onClick=${() => api.installUpdate()}>${t('Atnaujinti dabar')}</button>`}
                ${state.update?.status === 'found' && !state.update.canInstall && state.update.page && html`<button class="btn btn-main" onClick=${() => api.openLink(state.update.page)}>${t('Atidaryti atsisiuntimo puslapį')}</button>`}
                <button class="btn" disabled=${['off', 'checking', 'downloading', 'ready'].includes(state.update?.status ?? 'off')} onClick=${() => api.checkUpdate()}>${t('Tikrinti dabar')}</button>
              </div>
              ${state.update?.status === 'found' && state.update.notes && html`<p class="muted" style=${{ maxWidth: '70ch', marginTop: '10px', whiteSpace: 'pre-wrap' }}>${state.update.notes.slice(0, 320)}</p>`}
            </div>
          </div>
          <div class="field">
            <span>${t('Tikrinti paleidžiant')}</span>
            <div class="row"><input type="checkbox" checked=${state.autoUpdate} onChange=${(e) => api.patchSettings({ autoUpdate: e.target.checked })} aria-label=${t('Tikrinti paleidžiant')} /></div>
          </div>
          <p class="muted" style=${{ maxWidth: '70ch' }}>${t('Programa pati nieko nediegia: ji tik praneša, o atnaujini tu, vienu mygtuku. Tavo build\'ai ir veikėjai lieka.')}</p>
        </section>

        <section class="sec">
          <h2>${t('Žaidimo žurnalas')}</h2>
          <div class="field">
            <span>Client.txt</span>
            <div>
              <p class="path">${state.logFound ? state.logPath : t('Nerastas. Parink failą logs\\Client.txt žaidimo aplanke.')}</p>
              <div class="row" style=${{ marginTop: '8px' }}>
                <button class="btn" onClick=${() => api.chooseLog()}>${t('Parinkti failą')}</button>
                <button class="btn btn-quiet" onClick=${() => api.autoLog()}>${t('Ieškoti automatiškai')}</button>
              </div>
            </div>
          </div>
          <p class="muted" style=${{ maxWidth: '70ch' }}>${t('Programa šį failą tik skaito: iš jo sužino veikėjo lygį, zoną ir kiekvieną paimtą ar grąžintą pasyvą. Į patį žaidimą ji nesikiša.')}</p>
        </section>

        <section class="sec">
          <h2>${t('Veikėjai')}</h2>
          <p class="muted" style=${{ maxWidth: '70ch', marginBottom: '8px' }}>${t('Veikėjai atsiranda patys, kai žaidime pakelia lygį. Pridėk ranka tik jei žurnalo nėra.')}</p>
          <${AddCharacter} classes=${data.tree.classes.map((c) => c.name)} />
        </section>

        <section class="sec">
          <h2>${t('Daiktų tikrinimas')}</h2>
          <div class="field">
            <span>${t('Tikrinti nukopijuotus daiktus')}</span>
            <div class="row"><input type="checkbox" checked=${state.itemCheck} onChange=${(e) => window.api.patchSettings({ itemCheck: e.target.checked })} aria-label=${t('Tikrinti nukopijuotus daiktus')} /></div>
          </div>
          <p class="muted" style=${{ maxWidth: '70ch' }}>${t('Kai žaidime paspaudi Ctrl+C ant daikto, žaidimas įdeda jo aprašymą į iškarpinę. Programa perskaito tik tokį tekstą; visa kita, ką kopijuoji, ji praleidžia.')}</p>
        </section>

        <section class="sec">
          <h2>${t('Path of Exile paskyra')}</h2>
          <p style=${{ maxWidth: '70ch' }}>${t('Prisijungti nereikia: pasyvus programa seka iš žaidimo žurnalo. Oficialaus prisijungimo kol kas ir nebūtų iš ko padaryti – Grinding Gear Games neregistruoja naujų programų.')}</p>
          <p class="muted" style=${{ maxWidth: '70ch', marginTop: '6px' }}>${t('Slaptažodžio ar naršyklės slapukų programa niekada neprašys.')}</p>
        </section>

        <section class="sec">
          <h2>Overlay</h2>
          <div class="field">
            <span>${t('Rodyti virš žaidimo')}</span>
            <div class="row"><input type="checkbox" checked=${state.overlayVisible} onChange=${(e) => api.setOverlayVisible(e.target.checked)} aria-label=${t('Rodyti overlay')} /></div>
          </div>
          <div class="field">
            <label for="corner">${t('Vieta ekrane')}</label>
            <select id="corner" style=${{ width: '240px' }} value=${overlay.corner} onChange=${(e) => patchOverlay({ corner: e.target.value })}>
              ${CORNERS().map(([v, text]) => html`<option value=${v}>${text}</option>`)}
            </select>
          </div>
          <div class="field">
            <label for="scale">${t('Dydis')}</label>
            <div class="row"><input id="scale" type="range" min="0.8" max="1.5" step="0.05" value=${overlay.scale} onInput=${(e) => patchOverlay({ scale: Number(e.target.value) })} /><span class="num">${Math.round(overlay.scale * 100)}%</span></div>
          </div>
          <div class="field">
            <label for="opacity">${t('Fono ryškumas')}</label>
            <div class="row"><input id="opacity" type="range" min="0.4" max="1" step="0.02" value=${overlay.opacity} onInput=${(e) => patchOverlay({ opacity: Number(e.target.value) })} /><span class="num">${Math.round(overlay.opacity * 100)}%</span></div>
          </div>
          <p class="muted" style=${{ maxWidth: '70ch' }}>${t('Overlay matosi tik kai žaidimas veikia „Windowed Fullscreen" režimu (žaidime: Options → Graphics). Tikras Fullscreen jį uždengia.')}</p>
        </section>

        <section class="sec">
          <h2>${t('Klavišai')}</h2>
          ${KEYS().map(([id, label]) => html`
            <div class="field" key=${id}>
              <label for=${`k-${id}`}>${label}</label>
              <div class="row">
                <input id=${`k-${id}`} class="keys" type="text" value=${keys[id] ?? ''} onInput=${(e) => setKeys({ ...keys, [id]: e.target.value })} />
                ${state.hotkeyErrors.includes(state.hotkeys[id]) && html`<span class="tag tag-warn">${t('užimtas kitos programos')}</span>`}
              </div>
            </div>`)}
          <div class="row" style=${{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: '10px' }}>
            <button class="btn btn-main" onClick=${() => api.patchSettings({ hotkeys: keys })}>${t('Išsaugoti klavišus')}</button>
            <span class="muted">${t('Rašyk kaip Alt+B, Ctrl+Shift+N, F8.')}</span>
          </div>
        </section>

        <section class="sec">
          <h2>${t('Build\'ų failai')}</h2>
          <div class="field">
            <span>${t('Aplankas')}</span>
            <div><p class="path">${state.buildsDir}</p>
              <button class="btn" style=${{ marginTop: '8px' }} onClick=${() => api.openBuildsFolder()}>${t('Atidaryti aplanką')}</button></div>
          </div>
        </section>
        <p class="muted" style=${{ marginTop: '30px' }}>This product isn't affiliated with or endorsed by Grinding Gear Games in any way.</p>
      </div>
    </div>`;
}
