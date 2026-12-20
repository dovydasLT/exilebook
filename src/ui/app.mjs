// Main window: the rail (character, build list) and whichever build or settings page is open.

import { getLang, LANGS, localise, setLang, t } from '../core/i18n.mjs';
import { placeOf, whereToGo } from '../core/atlas.mjs';
import { AtlasView } from './views/atlas.mjs';
import { HoverLayer } from './hover.mjs';
import { html, render, useEffect, useMemo, useState, cx } from './lib.mjs';
import { newBuild, normaliseBuild as normalise, validateBuild } from '../core/build.mjs';
import { fitToCharacter } from '../core/planner.mjs';
import { pickBuildId, routeState, stepTaken } from '../core/player.mjs';
import { encodeBuild, decodeBuild } from '../core/share.mjs';
import { BuildView } from './views/build.mjs';
import { SettingsView } from './views/settings.mjs';
import { ClassArt } from './art.mjs';

const api = window.api;
const freshId = (cls) => newBuild(cls).id;
let toastTimer = 0;

function App() {
  const [raw, setRaw] = useState(null);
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
    Promise.all([api.data(), api.listBuilds(), api.getState()]).then(([d, l, s]) => { setRaw(d); setLib(l); setState(s); });
    const offState = api.on('state', setState);
    const offBuilds = api.on('builds', () => api.listBuilds().then(setLib));
    return () => { offState(); offBuilds(); };
  }, []);

  setLang(state?.lang);
  const lang = state?.lang;
  const data = useMemo(() => raw && { ...raw, campaign: localise(raw.campaign, lang), loot: localise(raw.loot, lang) }, [raw, lang]);
  useEffect(() => { document.documentElement.lang = lang ?? 'lt'; }, [lang]);
  const builds = useMemo(() => lib.builds.map((b) => normalise(localise(b, lang))), [lib, lang]);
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

  if (!data || !state) return html`<div class="blank"><p class="muted">${t('Kraunami žaidimo duomenys…')}</p></div>`;

  const editing = Boolean(draft && draft.id === selected);
  const build = editing ? draft : builds.find((b) => b.id === selected) ?? null;
  const problems = build ? (editing ? validateBuild(draft, data) : problemsOf.get(build.id) ?? []) : [];
  const knownClass = build && data.tree.classes.some((c) => c.name === build.class);

  const leaveDraft = () => !draft || window.confirm(t('Neišsaugoti pakeitimai dings. Tęsti?'));
  const open = (id) => { if (!leaveDraft()) return; setDraft(null); setSelected(id); setPage('build'); };
  const startDraft = (b) => { setDraft(b); setSelected(b.id); setPage('build'); };

  const actions = {
    edit: () => setDraft(structuredClone(build)),
    cancel: () => { setDraft(null); if (!builds.some((b) => b.id === selected)) setSelected(builds[0]?.id ?? null); },
    save: async () => {
      const clean = { ...draft, name: draft.name.trim() || t('Be pavadinimo') };
      const next = await api.saveBuild(clean);
      setLib(next); setDraft(null);
      say(problems.length ? t('Išsaugota, bet build\'e dar yra bėdų – žr. Apžvalgą.') : t('Išsaugota.'));
    },
    duplicate: () => startDraft({ ...structuredClone(build), id: freshId(build.class), name: `${build.name} (${t('kopija')})`, edited: true }),
    remove: async () => {
      if (!window.confirm(t('Ištrinti „{0}"? Failo susigrąžinti nebus galima.', build.name))) return;
      const next = await api.deleteBuild(build.id);
      setLib(next); setSelected(next.builds[0]?.id ?? null);
      say(t('Ištrinta.'));
    },
    exportCode: async () => { await api.copyText(encodeBuild(build)); say(t('Build\'o kodas nukopijuotas. Įklijuok jį draugui.')); },
  };

  const importCode = async () => {
    if (!leaveDraft()) return;
    try {
      const b = normalise(decodeBuild(await api.readClipboard()));
      startDraft({ ...b, id: builds.some((x) => x.id === b.id) || !b.id ? freshId(b.class) : b.id, tested: false, edited: true });
      setTab('overview');
      say(t('Build\'as įkeltas. Peržiūrėk ir spausk „Išsaugoti".'));
    } catch {
      say(t('Iškarpinėje nėra build\'o kodo. Nukopijuok kodą, kuris prasideda „EXB1:".'), true);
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
            <p><b>${t('Kad overlay matytųsi virš žaidimo,')}</b> ${t('žaidime įjunk „Windowed Fullscreen" (Options → Graphics). Tikras Fullscreen uždengia visus kitus langus. Vaizdas ir greitis nuo to nesikeičia.')}</p>
            <button class="btn" onClick=${() => api.patchSettings({ seenFullscreenHint: true })}>${t('Supratau')}</button>
          </div>`}
        ${page === 'atlas' && html`<${AtlasView} data=${data} character=${character} areaCode=${state.player.areaCode} />`}
        ${page === 'settings' && html`<${SettingsView} state=${state} />`}
        ${page === 'build' && build && knownClass && html`
          <${BuildView} key=${build.id} build=${build} editing=${editing} onChange=${setDraft} problems=${problems} data=${data}
            character=${character} characters=${state.characters} areaCode=${state.player.areaCode} actions=${actions} tab=${tab} setTab=${setTab} builds=${builds} onOpen=${open} />`}
        ${page === 'build' && build && !knownClass && html`
          <div class="blank"><h1>${build.name}</h1>
            <p>${t('Šio build\'o klasės „{0}" žaidimo duomenyse nėra, todėl jo parodyti negaliu.', build.class)}</p>
            <p style=${{ marginTop: '14px' }}><button class="btn btn-danger" onClick=${actions.remove}>${t('Ištrinti build\'ą')}</button></p></div>`}
        ${page === 'build' && !build && html`
          <div class="blank"><h1>${t('Build\'ų dar nėra')}</h1>
            <p class="muted">${t('Kairėje pasirink klasę ir spausk „Naujas … build\'as" arba įklijuok draugo atsiųstą kodą.')}</p></div>`}
      </main>
      <${HoverLayer} data=${data} level=${character?.level ?? 1} />
      ${toast && html`<div class=${cx('toast', toast.bad && 'is-bad')} role="status">${toast.text}</div>`}
    </div>`;
}

function Rail({ data, state, builds, errors, problemsOf, character, characterBuildId, selected, draft, onOpen, onNew, onImport, page, setPage }) {
  const classes = data.tree.classes.map((c) => c.name);
  const opened = builds.find((b) => b.id === selected)?.class ?? character?.cls;
  const [picked, setPicked] = useState(null); // class chosen by hand; otherwise the one of the open build
  useEffect(() => setPicked(null), [opened]);
  const cls = picked ?? (classes.includes(opened) ? opened : classes[0]);
  const [adding, setAdding] = useState(false);
  const names = Object.keys(state.characters);
  const zone = state.player.areaName ?? data.areas[state.player.areaCode]?.name ?? null;
  const fits = character ? builds.filter((b) => b.class === character.cls) : [];
  const shownDraft = draft && !builds.some((b) => b.id === draft.id) ? draft : null;
  const ascIdOf = (b) => data.tree.classes.find((c) => c.name === b.class)?.ascendancies.find((a) => a.name === b.ascendancy)?.id ?? null;
  const followed = character ? fitToCharacter(builds.find((b) => b.id === characterBuildId), character, data.tree) ?? null : null;
  const done = followed ? routeState(followed.passives, character.taken).done : [];
  const target = character ? whereToGo(data, character, state.player.areaCode).target : null;
  const syncedAt = state.syncedAt ? new Date(state.syncedAt).toLocaleTimeString(getLang() === 'en' ? 'en-GB' : 'lt-LT', { hour: '2-digit', minute: '2-digit' }) : null;

  return html`
    <aside class="rail">
      <div class="brand">
        <div class="lang" role="group" aria-label=${t('Programos kalba')}>
          ${LANGS.map(([id, name]) => html`<button class=${cx(state.lang === id && 'is-on')} title=${name} aria-pressed=${state.lang === id} onClick=${() => api.patchSettings({ lang: id })}>${id.toUpperCase()}</button>`)}
        </div>
        Exilebook<small>${t('Path of Exile 2 build\'ai, žaidimo versija {0}', data.tree.version)}</small></div>
      <div class="rail-scroll">
        <h2>${t('Veikėjas')}</h2>
        ${character ? html`
          <div class="hero">
            <div class="hero-top">
              <${ClassArt} art=${data.art} cls=${character.cls} ascId=${followed ? ascIdOf(followed) : null} size=${52} />
              <div class="hero-id">
                <div class="hero-name">${character.name}</div>
                <div class="hero-line">${character.cls}${zone ? `, ${zone}` : ''}</div>
              </div>
              <div class="hero-level">${character.level}<small>${t('lygis')}</small></div>
            </div>
            ${names.length > 1 && html`
              <div class="hero-row"><label for="who">${t('Veikėjas')}</label>
                <select id="who" value=${character.name} onChange=${(e) => api.activateCharacter(e.target.value)}>
                  ${names.map((n) => html`<option value=${n}>${n} (${state.characters[n].cls}, ${state.characters[n].level})</option>`)}
                </select></div>`}
            <div class="hero-row"><label for="hb">${t('Build\'as')}</label>
              ${fits.length
                ? html`<select id="hb" value=${characterBuildId ?? ''} onChange=${(e) => api.patchCharacter(character.name, { buildId: e.target.value })}>
                    ${fits.map((b) => html`<option value=${b.id}>${b.name}</option>`)}</select>`
                : html`<span class="muted">${t('{0} build\'o nėra', character.cls)}</span>`}
            </div>
            <div class="hero-row"><label>${t('Pasyvai')}</label>
              <div class="stepper">
                <button class="btn btn-s" aria-label=${t('Vienu tašku mažiau')} disabled=${!done.length} onClick=${() => api.patchCharacter(character.name, { taken: stepTaken(character, followed.passives, -1) })}>−</button>
                <b>${done.length}</b>
                <button class="btn btn-s" aria-label=${t('Vienu tašku daugiau')} disabled=${!followed || done.length >= followed.passives.length} onClick=${() => api.patchCharacter(character.name, { taken: stepTaken(character, followed.passives, 1) })}>+</button>
                <span class="muted">${t('iš {0}', followed?.passives.length ?? 0)}</span>
              </div>
            </div>
          </div>` : html`
          <div class="hero"><p class="muted">${t('Veikėjo dar nematau. Įeik į žaidimą ir pakelk lygį arba pridėk veikėją ranka.')}</p></div>`}

        <button class=${cx('btn atlas-btn', page === 'atlas' && 'is-on')} onClick=${() => setPage(page === 'atlas' ? 'build' : 'atlas')}>
          <b>${t('Žemėlapis ir loot\'as')}</b>
          ${target && html`<small>${t('Dabar: {0}', data.world.zones[placeOf(data.world, target.spot.zone)]?.name ?? target.spot.what)}</small>`}
        </button>

        <div class=${cx('sync', !state.logFound && 'is-bad')} title=${t('Lygį, zoną ir pasyvus programa skaito iš žaidimo žurnalo Client.txt. Tas pats rodoma ir overlay.')}>
          <span class="dot" />${state.logFound
            ? `${t('Sinchronizuota su žaidimu')}${syncedAt ? `, ${syncedAt}` : ''}`
            : t('Žaidimo žurnalas nerastas. Parink jį nustatymuose.')}
        </div>
        <div class="rail-actions">
          ${adding
            ? html`<${AddCharacter} classes=${classes} onDone=${() => setAdding(false)} />`
            : html`<button class="btn btn-quiet btn-s" onClick=${() => setAdding(true)}>${t('Pridėti veikėją ranka')}</button>`}
        </div>

        <h2>${t('Build\'ai')}</h2>
        <div class="classes" role="group" aria-label=${t('Klasė')}>
          ${classes.map((c) => html`
            <button key=${c} class=${cx(c === cls && 'is-on')} title=${c} aria-label=${c} aria-pressed=${c === cls} onClick=${() => setPicked(c)}>
              <${ClassArt} art=${data.art} cls=${c} size=${36} /></button>`)}
        </div>
        <p class="classes-name">${cls}</p>
        ${builds.filter((b) => b.class === cls).sort((x, y) => (y.ratings?.boss ?? 0) - (x.ratings?.boss ?? 0)).map((b) => html`
          <button key=${b.id} class=${cx('bitem', selected === b.id && 'is-on')} onClick=${() => onOpen(b.id)}>
            <${ClassArt} art=${data.art} cls=${b.class} ascId=${ascIdOf(b)} size=${38} />
            <div class="bitem-text">
              <div class="bitem-name">${b.name}</div>
              <div class="bitem-meta">${[b.ascendancy || b.class, b.id === characterBuildId && t('seka {0}', character.name), (problemsOf.get(b.id)?.length ?? 0) > 0 && t('yra bėdų')].filter(Boolean).join(', ')}</div>
            </div>
          </button>`)}
        ${!builds.some((b) => b.class === cls) && html`<p class="muted classes-name">${t('{0} build\'o nėra', cls)}</p>`}
        ${shownDraft && html`
          <button class="bitem is-on">
            <${ClassArt} art=${data.art} cls=${shownDraft.class} ascId=${ascIdOf(shownDraft)} size=${38} />
            <div class="bitem-text"><div class="bitem-name">${shownDraft.name}</div><div class="bitem-meta">${t('dar neišsaugotas')}</div></div>
          </button>`}
        ${errors.map((e) => html`<div class="sync is-bad" key=${e.file}><span class="dot" />${t('Failo {0} perskaityti nepavyko', e.file)}</div>`)}

        <div class="rail-actions">
          <button class="btn" onClick=${() => onNew(cls)}>${t('Naujas {0} build\'as', cls)}</button>
          <button class="btn btn-quiet" style=${{ flex: '1 0 100%' }} onClick=${onImport}>${t('Įklijuoti build\'o kodą')}</button>
        </div>
      </div>
      <div class="rail-foot">
        <button class="btn" onClick=${() => api.setOverlayVisible(!state.overlayVisible)}>${state.overlayVisible ? t('Slėpti overlay') : t('Rodyti overlay')}</button>
        <button class=${cx('btn', page === 'settings' && 'btn-main')} onClick=${() => setPage(page === 'settings' ? 'build' : 'settings')}>${t('Nustatymai')}</button>
      </div>
    </aside>`;
}

function AddCharacter({ classes, onDone }) {
  const [name, setName] = useState('');
  const [cls, setCls] = useState(classes[0]);
  const add = async (e) => { e.preventDefault(); if (!name.trim()) return; await api.addCharacter(name, cls); onDone(); };
  return html`
    <form onSubmit=${add} style=${{ display: 'grid', gap: '6px', width: '100%' }}>
      <input type="text" placeholder=${t('Veikėjo vardas, kaip žaidime')} value=${name} onInput=${(e) => setName(e.target.value)} aria-label=${t('Veikėjo vardas')} />
      <div style=${{ display: 'flex', gap: '6px' }}>
        <select value=${cls} onChange=${(e) => setCls(e.target.value)} aria-label=${t('Klasė')}>${classes.map((c) => html`<option value=${c}>${c}</option>`)}</select>
        <button class="btn btn-main" type="submit">${t('Pridėti')}</button>
        <button class="btn" type="button" onClick=${onDone}>${t('Atšaukti')}</button>
      </div>
    </form>`;
}

render(html`<${App} />`, document.getElementById('root'));
