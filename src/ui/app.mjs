// Main window: the side menu and the page that is open. Starts on "now".

import { localise, setLang, t } from '../core/i18n.mjs';
import { AtlasView } from './views/atlas.mjs';
import { HoverLayer } from './hover.mjs';
import { html, render, useEffect, useMemo, useState, cx } from './lib.mjs';
import { newBuild, normaliseBuild as normalise, validateBuild } from '../core/build.mjs';
import { fitToCharacter } from '../core/planner.mjs';
import { pickBuildId } from '../core/player.mjs';
import { encodeBuild, decodeBuild } from '../core/share.mjs';
import { assembleBuild, decodePob, isGameBuildText, isPobCode, parseGameBuild, variantFromPob } from '../core/gamebuild.mjs';
import { BuildPage } from './views/build.mjs';
import { NowView, situation } from './views/now.mjs';
import { GearView } from './views/gear.mjs';
import { LibraryView } from './views/library.mjs';
import { Nav } from './nav.mjs';
import { progressFor } from '../core/progress.mjs';
import { SettingsView } from './views/settings.mjs';

const api = window.api;
const freshId = (cls) => newBuild(cls).id;
let toastTimer = 0;

const BUILD_PAGES = ['overview', 'tree', 'skills', 'campaign'];

function App() {
  const [raw, setRaw] = useState(null);
  const [lib, setLib] = useState({ builds: [], errors: [] });
  const [state, setState] = useState(null);
  const [page, setPage] = useState('now');
  const [selected, setSelected] = useState(null);
  const [draft, setDraft] = useState(null);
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
  const data = useMemo(() => raw && { ...raw, campaign: localise(raw.campaign, lang), loot: localise(raw.loot, lang), bosses: localise(raw.bosses, lang) }, [raw, lang]);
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
  const startDraft = (b) => { setDraft(b); setSelected(b.id); setPage('overview'); };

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
      setLib(next); setSelected(next.builds.find((b) => b.id === characterBuildId)?.id ?? next.builds[0]?.id ?? null); setPage('library');
      say(t('Ištrinta.'));
    },
    exportCode: async () => { await api.copyText(encodeBuild(build)); say(t('Build\'o kodas nukopijuotas. Įklijuok jį draugui.')); },
    toGame: async () => {
      const r = await api.writePlanner(build.id);
      if (r?.ok) say(t('Įrašyta į žaidimą: {0} etapai. Žaidime atsidaryk Build Planner ir pasirink „{1}".', r.count, r.first));
      else say(r?.folder ? t('Neradau žaidimo nustatymų aplanko „My Games\\Path of Exile 2". Paleisk žaidimą bent kartą.') : t('Pirma išsaugok build\'ą.'), true);
    },
  };

  // A build made from other people's formats opens as a draft, with a word on what could not be read.
  const openImported = (variants) => {
    const { build: b, notes } = assembleBuild(variants, data);
    startDraft({ ...normalise(localise(b, lang)), tested: false, edited: true });
    say([t('Build\'as įkeltas. Peržiūrėk ir spausk „Išsaugoti".'), ...notes].join(' '), notes.length > 0);
  };

  const importCode = async () => {
    if (!leaveDraft()) return;
    const text = String(await api.readClipboard() ?? '').trim();
    const codes = text.split(/\s+/).filter(Boolean);
    try {
      if (isGameBuildText(text)) return openImported([parseGameBuild(text, data)]);
      if (codes.length && codes.every(isPobCode)) return openImported(await Promise.all(codes.map(async (c) => variantFromPob(await decodePob(c), data))));
    } catch (e) {
      return say(e.message, true);
    }
    try {
      const b = normalise(decodeBuild(text));
      startDraft({ ...b, id: builds.some((x) => x.id === b.id) || !b.id ? freshId(b.class) : b.id, tested: false, edited: true });
      say(t('Build\'as įkeltas. Peržiūrėk ir spausk „Išsaugoti".'));
    } catch {
      say(t('Iškarpinėje nėra build\'o kodo. Tinka Path of Building kodas, žaidimo .build failo tekstas arba kodas, kuris prasideda „EXB1:".'), true);
    }
  };

  const importFiles = async () => {
    if (!leaveDraft()) return;
    const files = await api.choosePlannerFiles();
    if (!files) return;
    const variants = [];
    for (const f of files) { try { variants.push(parseGameBuild(f.text, data)); } catch { /* not a planner file */ } }
    if (!variants.length) return say(t('Tuose failuose neradau nė vieno žaidimo Build Planner build\'o.'), true);
    try { openImported(variants); } catch (e) { say(e.message, true); }
  };

  const followed = character ? fitToCharacter(builds.find((b) => b.id === characterBuildId), character, data.tree) ?? null : null;
  const ascOf = (b) => data.tree.classes.find((c) => c.name === b?.class)?.ascendancies.find((x) => x.name === b.ascendancy)?.id ?? null;
  const progress = followed ? progressFor(followed, character, data, state.player.areaCode) : null;
  const marks = { tree: Math.max(0, progress?.passives.free ?? 0), campaign: progress?.rewards.missed.length ?? 0, gear: state.item ? 1 : 0 };
  const zone = state.player.areaName ?? data.areas[state.player.areaCode]?.name ?? null;
  // Leaving the builds for your own pages goes back to the build your character follows.
  const go = (id) => {
    if (!BUILD_PAGES.includes(id) && !leaveDraft()) return;
    if (!BUILD_PAGES.includes(id) && draft) setDraft(null);
    if ((id === 'now' || id === 'library') && characterBuildId && !draft) setSelected(characterBuildId);
    setPage(id);
  };
  const follow = (id) => { if (character) { api.patchCharacter(character.name, { buildId: id }); setSelected(id); say(t('{0} dabar seka šį build\'ą.', character.name)); } };

  return html`
    <div class="app">
      <${Nav} data=${data} state=${state} character=${character} ascId=${ascOf(followed)} page=${page} setPage=${go} marks=${marks} />
      <main class="main">
        ${!state.seenFullscreenHint && html`
          <div class="banner" role="note">
            <p><b>${t('Kad overlay matytųsi virš žaidimo,')}</b> ${t('žaidime įjunk „Windowed Fullscreen" (Options → Graphics). Tikras Fullscreen uždengia visus kitus langus. Vaizdas ir greitis nuo to nesikeičia.')}</p>
            <button class="btn" onClick=${() => api.patchSettings({ seenFullscreenHint: true })}>${t('Supratau')}</button>
          </div>`}
        ${page === 'now' && (followed
          ? html`<${NowView} data=${data} build=${followed} character=${character} areaCode=${state.player.areaCode} zoneName=${zone} go=${go} />`
          : html`<div class="blank"><h1>${character ? t('Pasirink build\'ą') : t('Laukiu veikėjo')}</h1>
              <p class="muted">${character ? t('{0} build\'o dar neseka. Išsirink jį, ir čia atsiras, ką daryti.', character.name) : t('Veikėjo dar nematau. Įeik į žaidimą ir pakelk lygį arba pridėk veikėją nustatymuose.')}</p>
              <p style=${{ marginTop: '16px' }}><button class="btn btn-main" onClick=${() => go(character ? 'library' : 'settings')}>${character ? t('Rinktis build\'ą') : t('Atidaryti nustatymus')}</button></p></div>`)}
        ${page === 'gear' && (followed
          ? html`<${GearView} data=${data} build=${followed} character=${character} state=${state} sit=${situation({ data, build: followed, character, areaCode: state.player.areaCode })} />`
          : html`<div class="blank"><h1>${t('Pasirink build\'ą')}</h1><p style=${{ marginTop: '16px' }}><button class="btn btn-main" onClick=${() => go('library')}>${t('Rinktis build\'ą')}</button></p></div>`)}
        ${page === 'atlas' && html`<${AtlasView} data=${data} character=${character} areaCode=${state.player.areaCode} />`}
        ${page === 'library' && html`<${LibraryView} data=${data} builds=${builds} errors=${lib.errors} problemsOf=${problemsOf} character=${character} followedId=${characterBuildId}
          onOpen=${(id) => { setSelected(id); setPage('overview'); }} onFollow=${follow} onNew=${(cls) => startDraft(newBuild(cls))} onImport=${importCode} onImportFiles=${importFiles} />`}
        ${page === 'settings' && html`<${SettingsView} state=${state} data=${data} />`}
        ${BUILD_PAGES.includes(page) && build && knownClass && html`
          <${BuildPage} key=${build.id} page=${page} setPage=${setPage} build=${build} editing=${editing} onChange=${setDraft} problems=${problems} data=${data}
            character=${character} followed=${followed} actions=${actions} onFollow=${follow} onBack=${() => go('now')} />`}
        ${BUILD_PAGES.includes(page) && build && !knownClass && html`
          <div class="blank"><h1>${build.name}</h1>
            <p>${t('Šio build\'o klasės „{0}" žaidimo duomenyse nėra, todėl jo parodyti negaliu.', build.class)}</p>
            <p style=${{ marginTop: '14px' }}><button class="btn btn-danger" onClick=${actions.remove}>${t('Ištrinti build\'ą')}</button></p></div>`}
        ${BUILD_PAGES.includes(page) && !build && html`
          <div class="blank"><h1>${t('Build\'ų dar nėra')}</h1>
            <p style=${{ marginTop: '14px' }}><button class="btn btn-main" onClick=${() => go('library')}>${t('Atidaryti build\'us')}</button></p></div>`}
      </main>
      <${HoverLayer} data=${data} level=${character?.level ?? 1} />
      ${toast && html`<div class=${cx('toast', toast.bad && 'is-bad')} role="status">${toast.text}</div>`}
    </div>`;
}

render(html`<${App} />`, document.getElementById('root'));
