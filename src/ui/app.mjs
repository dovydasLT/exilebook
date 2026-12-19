// Main window: the rail (character, build list) and whichever build or settings page is open.

import { html, render, useEffect, useMemo, useState, cx } from './lib.mjs';
import { newBuild, normaliseBuild as normalise, validateBuild } from '../core/build.mjs';
import { pickBuildId } from '../core/player.mjs';
import { encodeBuild, decodeBuild } from '../core/share.mjs';
import { BuildView } from './views/build.mjs';
import { SettingsView } from './views/settings.mjs';
import { ClassArt } from './art.mjs';

const api = window.api;
const freshId = (cls) => newBuild(cls).id;
let toastTimer = 0;

function App() {
  const [data, setData] = useState(null);
  const [lib, setLib] = useState({ builds: [], errors: [] });
  const [state, setState] = useState(null);
  const [page, setPage] = useState('build'); // 'build' | 'settings'
  const [selected, setSelected] = useState(null);
  const [draft, setDraft] = useState(null);
  const [tab, setTab] = useState('progress');
  const [toast, setToast] = useState(null);

  const say = (text, bad = false) => {
    setToast({ text, bad });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => setToast(null), bad ? 5000 : 2600);
  };

  useEffect(() => {
    Promise.all([api.data(), api.listBuilds(), api.getState()]).then(([d, l, s]) => { setData(d); setLib(l); setState(s); });
    const offState = api.on('state', setState);
    const offBuilds = api.on('builds', () => api.listBuilds().then(setLib));
    return () => { offState(); offBuilds(); };
  }, []);

  const builds = useMemo(() => lib.builds.map(normalise), [lib]);
  const problemsOf = useMemo(() => {
    const map = new Map();
    if (data) for (const b of builds) map.set(b.id, validateBuild(b, data));
    return map;
  }, [builds, data]);

  const character = state?.activeCharacter ? { name: state.activeCharacter, ...state.characters[state.activeCharacter] } : null;
  const characterBuildId = character ? pickBuildId(character, builds) : null;

  // Remember which build a character follows, so a build made later does not quietly take its place.
  useEffect(() => {
    if (character && characterBuildId && character.buildId !== characterBuildId) api.patchCharacter(character.name, { buildId: characterBuildId });
  }, [character?.name, character?.buildId, characterBuildId]);

  // Open the active character's build the first time we know both.
  useEffect(() => {
    if (selected || !builds.length) return;
    setSelected(characterBuildId ?? builds[0].id);
  }, [builds, characterBuildId]);

  if (!data || !state) return html`<div class="blank"><p class="muted">Kraunami žaidimo duomenys…</p></div>`;

  const editing = Boolean(draft && draft.id === selected);
  const build = editing ? draft : builds.find((b) => b.id === selected) ?? null;
  const problems = build ? (editing ? validateBuild(draft, data) : problemsOf.get(build.id) ?? []) : [];
  const knownClass = build && data.tree.classes.some((c) => c.name === build.class);

  const leaveDraft = () => !draft || window.confirm('Neišsaugoti pakeitimai dings. Tęsti?');
  const open = (id) => { if (!leaveDraft()) return; setDraft(null); setSelected(id); setPage('build'); };
  const startDraft = (b) => { setDraft(b); setSelected(b.id); setPage('build'); };

  const actions = {
    edit: () => setDraft(structuredClone(build)),
    cancel: () => { setDraft(null); if (!builds.some((b) => b.id === selected)) setSelected(builds[0]?.id ?? null); },
    save: async () => {
      const clean = { ...draft, name: draft.name.trim() || 'Be pavadinimo' };
      const next = await api.saveBuild(clean);
      setLib(next); setDraft(null);
      say(problems.length ? 'Išsaugota, bet build\'e dar yra bėdų – žr. Apžvalgą.' : 'Išsaugota.');
    },
    duplicate: () => startDraft({ ...structuredClone(build), id: freshId(build.class), name: `${build.name} (kopija)`, edited: true }),
    remove: async () => {
      if (!window.confirm(`Ištrinti „${build.name}"? Failo susigrąžinti nebus galima.`)) return;
      const next = await api.deleteBuild(build.id);
      setLib(next); setSelected(next.builds[0]?.id ?? null);
      say('Ištrinta.');
    },
    exportCode: async () => { await api.copyText(encodeBuild(build)); say('Build\'o kodas nukopijuotas. Įklijuok jį draugui.'); },
  };

  const importCode = async () => {
    if (!leaveDraft()) return;
    try {
      const b = normalise(decodeBuild(await api.readClipboard()));
      startDraft({ ...b, id: builds.some((x) => x.id === b.id) || !b.id ? freshId(b.class) : b.id, tested: false, edited: true });
      setTab('overview');
      say('Build\'as įkeltas. Peržiūrėk ir spausk „Išsaugoti".');
    } catch {
      say('Iškarpinėje nėra build\'o kodo. Nukopijuok kodą, kuris prasideda „EXB1:".', true);
    }
  };

  return html`
    <div class="app">
      <${Rail} data=${data} state=${state} builds=${builds} errors=${lib.errors} problemsOf=${problemsOf} character=${character} characterBuildId=${characterBuildId}
        selected=${page === 'build' ? selected : null} draft=${draft} onOpen=${open} onNew=${(cls) => leaveDraft() && (startDraft(newBuild(cls)), setTab('overview'))}
        onImport=${importCode} page=${page} setPage=${(p) => leaveDraft() && (setDraft(null), setPage(p))} />
      <main class="main">
        ${!state.seenFullscreenHint && html`
          <div class="banner" role="note">
            <p><b>Kad overlay matytųsi virš žaidimo,</b> žaidime įjunk „Windowed Fullscreen" (Options → Graphics). Tikras Fullscreen uždengia visus kitus langus. Vaizdas ir greitis nuo to nesikeičia.</p>
            <button class="btn" onClick=${() => api.patchSettings({ seenFullscreenHint: true })}>Supratau</button>
          </div>`}
        ${page === 'settings' && html`<${SettingsView} state=${state} />`}
        ${page === 'build' && build && knownClass && html`
          <${BuildView} key=${build.id} build=${build} editing=${editing} onChange=${setDraft} problems=${problems} data=${data}
            character=${character} characters=${state.characters} areaCode=${state.player.areaCode} actions=${actions} tab=${tab} setTab=${setTab} />`}
        ${page === 'build' && build && !knownClass && html`
          <div class="blank"><h1>${build.name}</h1>
            <p>Šio build'o klasės „${build.class}" žaidimo duomenyse nėra, todėl jo parodyti negaliu.</p>
            <p style=${{ marginTop: '14px' }}><button class="btn btn-danger" onClick=${actions.remove}>Ištrinti build'ą</button></p></div>`}
        ${page === 'build' && !build && html`
          <div class="blank"><h1>Build'ų dar nėra</h1>
            <p class="muted">Kairėje pasirink klasę ir spausk „Naujas build'as" arba įklijuok draugo atsiųstą kodą.</p></div>`}
      </main>
      ${toast && html`<div class=${cx('toast', toast.bad && 'is-bad')} role="status">${toast.text}</div>`}
    </div>`;
}

function Rail({ data, state, builds, errors, problemsOf, character, characterBuildId, selected, draft, onOpen, onNew, onImport, page, setPage }) {
  const classes = data.tree.classes.map((c) => c.name);
  const [newClass, setNewClass] = useState(character?.cls && classes.includes(character.cls) ? character.cls : classes[0]);
  const [adding, setAdding] = useState(false);
  const names = Object.keys(state.characters);
  const zone = state.player.areaName ?? data.areas[state.player.areaCode]?.name ?? null;
  const fits = character ? builds.filter((b) => b.class === character.cls) : [];
  const groups = [...new Set(builds.map((b) => b.class))].sort();
  const shownDraft = draft && !builds.some((b) => b.id === draft.id) ? draft : null;
  const ascIdOf = (b) => data.tree.classes.find((c) => c.name === b.class)?.ascendancies.find((a) => a.name === b.ascendancy)?.id ?? null;
  const followed = character ? builds.find((b) => b.id === characterBuildId) : null;
  const syncedAt = state.syncedAt ? new Date(state.syncedAt).toLocaleTimeString('lt-LT', { hour: '2-digit', minute: '2-digit' }) : null;

  return html`
    <aside class="rail">
      <div class="brand">Exilebook<small>Path of Exile 2 build'ai, žaidimo versija ${data.tree.version}</small></div>
      <div class="rail-scroll">
        <h2>Veikėjas</h2>
        ${character ? html`
          <div class="hero">
            <div class="hero-top">
              <${ClassArt} art=${data.art} cls=${character.cls} ascId=${followed ? ascIdOf(followed) : null} size=${52} />
              <div class="hero-id">
                <div class="hero-name">${character.name}</div>
                <div class="hero-line">${character.cls}${zone ? `, ${zone}` : ''}</div>
              </div>
              <div class="hero-level">${character.level}<small>lygis</small></div>
            </div>
            ${names.length > 1 && html`
              <div class="hero-row"><label for="who">Veikėjas</label>
                <select id="who" value=${character.name} onChange=${(e) => api.activateCharacter(e.target.value)}>
                  ${names.map((n) => html`<option value=${n}>${n} (${state.characters[n].cls}, ${state.characters[n].level})</option>`)}
                </select></div>`}
            <div class="hero-row"><label for="hb">Build'as</label>
              ${fits.length
                ? html`<select id="hb" value=${characterBuildId ?? ''} onChange=${(e) => api.patchCharacter(character.name, { buildId: e.target.value })}>
                    ${fits.map((b) => html`<option value=${b.id}>${b.name}</option>`)}</select>`
                : html`<span class="muted">${character.cls} build'o nėra</span>`}
            </div>
            <div class="hero-row"><label>Pasyvai</label>
              <div class="stepper">
                <button class="btn btn-s" aria-label="Vienu tašku mažiau" onClick=${() => api.patchCharacter(character.name, { passiveIndex: Math.max(0, character.passiveIndex - 1) })}>−</button>
                <b>${character.passiveIndex}</b>
                <button class="btn btn-s" aria-label="Vienu tašku daugiau" onClick=${() => api.patchCharacter(character.name, { passiveIndex: character.passiveIndex + 1 })}>+</button>
                <span class="muted">paimta</span>
              </div>
            </div>
          </div>` : html`
          <div class="hero"><p class="muted">Veikėjo dar nematau. Įeik į žaidimą ir pakelk lygį arba pridėk veikėją ranka.</p></div>`}

        <div class=${cx('sync', !state.logFound && 'is-bad')} title="Lygį ir zoną programa skaito iš žaidimo žurnalo Client.txt. Tas pats rodoma ir overlay.">
          <span class="dot" />${state.logFound
            ? `Sinchronizuota su žaidimu${syncedAt ? `, ${syncedAt}` : ''}`
            : 'Žaidimo žurnalas nerastas. Parink jį nustatymuose.'}
        </div>
        <div class="rail-actions">
          ${adding
            ? html`<${AddCharacter} classes=${classes} onDone=${() => setAdding(false)} />`
            : html`<button class="btn btn-quiet btn-s" onClick=${() => setAdding(true)}>Pridėti veikėją ranka</button>`}
        </div>

        <h2>Build'ai</h2>
        ${groups.map((g) => html`
          <div key=${g}>
            ${builds.filter((b) => b.class === g).map((b) => html`
              <button key=${b.id} class=${cx('bitem', selected === b.id && 'is-on')} onClick=${() => onOpen(b.id)}>
                <${ClassArt} art=${data.art} cls=${b.class} ascId=${ascIdOf(b)} size=${38} />
                <div class="bitem-text">
                  <div class="bitem-name">${b.name}</div>
                  <div class="bitem-meta">${[b.class, b.id === characterBuildId && 'seka ' + character.name, (problemsOf.get(b.id)?.length ?? 0) > 0 && 'yra bėdų'].filter(Boolean).join(', ')}</div>
                </div>
              </button>`)}
          </div>`)}
        ${shownDraft && html`
          <button class="bitem is-on">
            <${ClassArt} art=${data.art} cls=${shownDraft.class} ascId=${ascIdOf(shownDraft)} size=${38} />
            <div class="bitem-text"><div class="bitem-name">${shownDraft.name}</div><div class="bitem-meta">dar neišsaugotas</div></div>
          </button>`}
        ${errors.map((e) => html`<div class="sync is-bad" key=${e.file}><span class="dot" />Failo ${e.file} perskaityti nepavyko</div>`)}

        <div class="rail-actions">
          <select style=${{ flex: 1, minWidth: '110px' }} value=${newClass} onChange=${(e) => setNewClass(e.target.value)} aria-label="Naujo build'o klasė">
            ${classes.map((c) => html`<option value=${c}>${c}</option>`)}
          </select>
          <button class="btn" onClick=${() => onNew(newClass)}>Naujas build'as</button>
          <button class="btn btn-quiet" style=${{ flex: '1 0 100%' }} onClick=${onImport}>Įklijuoti build'o kodą</button>
        </div>
      </div>
      <div class="rail-foot">
        <button class="btn" onClick=${() => api.setOverlayVisible(!state.overlayVisible)}>${state.overlayVisible ? 'Slėpti overlay' : 'Rodyti overlay'}</button>
        <button class=${cx('btn', page === 'settings' && 'btn-main')} onClick=${() => setPage(page === 'settings' ? 'build' : 'settings')}>Nustatymai</button>
      </div>
    </aside>`;
}

function AddCharacter({ classes, onDone }) {
  const [name, setName] = useState('');
  const [cls, setCls] = useState(classes[0]);
  const add = async (e) => { e.preventDefault(); if (!name.trim()) return; await api.addCharacter(name, cls); onDone(); };
  return html`
    <form onSubmit=${add} style=${{ display: 'grid', gap: '6px', width: '100%' }}>
      <input type="text" placeholder="Veikėjo vardas, kaip žaidime" value=${name} onInput=${(e) => setName(e.target.value)} aria-label="Veikėjo vardas" />
      <div style=${{ display: 'flex', gap: '6px' }}>
        <select value=${cls} onChange=${(e) => setCls(e.target.value)} aria-label="Klasė">${classes.map((c) => html`<option value=${c}>${c}</option>`)}</select>
        <button class="btn btn-main" type="submit">Pridėti</button>
        <button class="btn" type="button" onClick=${onDone}>Atšaukti</button>
      </div>
    </form>`;
}

render(html`<${App} />`, document.getElementById('root'));
