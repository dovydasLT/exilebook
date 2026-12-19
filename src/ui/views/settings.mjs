// Settings: where the game log is, how the overlay looks, which keys drive it.

import { html, useState } from '../lib.mjs';

const KEYS = [
  ['toggleOverlay', 'Rodyti arba slėpti overlay'],
  ['nextPassive', 'Kitas pasyvų taškas (paėmiau)'],
  ['prevPassive', 'Ankstesnis pasyvų taškas'],
  ['toggleMouse', 'Leisti spaudyti overlay pele'],
];
const CORNERS = [['top-right', 'Viršuje dešinėje'], ['top-left', 'Viršuje kairėje'], ['bottom-right', 'Apačioje dešinėje'], ['bottom-left', 'Apačioje kairėje']];

export function SettingsView({ state }) {
  const api = window.api;
  const [keys, setKeys] = useState(state.hotkeys);
  const overlay = state.overlay;
  const patchOverlay = (patch) => api.patchSettings({ overlay: patch });

  return html`
    <div class="main-scroll">
      <div class="settings">
        <h1>Nustatymai</h1>

        <section class="sec">
          <h2>Žaidimo žurnalas</h2>
          <div class="field">
            <span>Client.txt</span>
            <div>
              <p class="path">${state.logFound ? state.logPath : 'Nerastas. Parink failą logs\\Client.txt žaidimo aplanke.'}</p>
              <div class="row" style=${{ marginTop: '8px' }}>
                <button class="btn" onClick=${() => api.chooseLog()}>Parinkti failą</button>
                <button class="btn btn-quiet" onClick=${() => api.autoLog()}>Ieškoti automatiškai</button>
              </div>
            </div>
          </div>
          <p class="muted" style=${{ maxWidth: '70ch' }}>Programa šį failą tik skaito: iš jo sužino veikėjo lygį ir zoną. Į patį žaidimą ji nesikiša.</p>
        </section>

        <section class="sec">
          <h2>Overlay</h2>
          <div class="field">
            <span>Rodyti virš žaidimo</span>
            <div class="row"><input type="checkbox" checked=${state.overlayVisible} onChange=${(e) => api.setOverlayVisible(e.target.checked)} aria-label="Rodyti overlay" /></div>
          </div>
          <div class="field">
            <label for="corner">Vieta ekrane</label>
            <select id="corner" style=${{ width: '240px' }} value=${overlay.corner} onChange=${(e) => patchOverlay({ corner: e.target.value })}>
              ${CORNERS.map(([v, t]) => html`<option value=${v}>${t}</option>`)}
            </select>
          </div>
          <div class="field">
            <label for="scale">Dydis</label>
            <div class="row"><input id="scale" type="range" min="0.8" max="1.5" step="0.05" value=${overlay.scale} onInput=${(e) => patchOverlay({ scale: Number(e.target.value) })} /><span class="num">${Math.round(overlay.scale * 100)}%</span></div>
          </div>
          <div class="field">
            <label for="opacity">Fono ryškumas</label>
            <div class="row"><input id="opacity" type="range" min="0.4" max="1" step="0.02" value=${overlay.opacity} onInput=${(e) => patchOverlay({ opacity: Number(e.target.value) })} /><span class="num">${Math.round(overlay.opacity * 100)}%</span></div>
          </div>
          <p class="muted" style=${{ maxWidth: '70ch' }}>Overlay matosi tik kai žaidimas veikia „Windowed Fullscreen" režimu (žaidime: Options → Graphics). Tikras Fullscreen jį uždengia.</p>
        </section>

        <section class="sec">
          <h2>Klavišai</h2>
          ${KEYS.map(([id, label]) => html`
            <div class="field" key=${id}>
              <label for=${`k-${id}`}>${label}</label>
              <div class="row">
                <input id=${`k-${id}`} class="keys" type="text" value=${keys[id] ?? ''} onInput=${(e) => setKeys({ ...keys, [id]: e.target.value })} />
                ${state.hotkeyErrors.includes(state.hotkeys[id]) && html`<span class="tag tag-warn">užimtas kitos programos</span>`}
              </div>
            </div>`)}
          <div class="row" style=${{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: '10px' }}>
            <button class="btn btn-main" onClick=${() => api.patchSettings({ hotkeys: keys })}>Išsaugoti klavišus</button>
            <span class="muted">Rašyk kaip Alt+B, Ctrl+Shift+N, F8.</span>
          </div>
        </section>

        <section class="sec">
          <h2>Build'ų failai</h2>
          <div class="field">
            <span>Aplankas</span>
            <div><p class="path">${state.buildsDir}</p>
              <button class="btn" style=${{ marginTop: '8px' }} onClick=${() => api.openBuildsFolder()}>Atidaryti aplanką</button></div>
          </div>
        </section>
      </div>
    </div>`;
}
