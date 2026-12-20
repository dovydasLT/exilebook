// Overlay window: the one thing to do now, the way there, and the skills – small enough to leave on while fighting.
// It shows the same character as the main window: a tick here appears there at once, and the other way round.

import { html, render, useEffect, useMemo, useState, cx } from './lib.mjs';
import { localise, setLang, t } from '../core/i18n.mjs';
import { placeOf, reached, spotsOf } from '../core/atlas.mjs';
import { normaliseBuild } from '../core/build.mjs';
import { fitToCharacter } from '../core/planner.mjs';
import { pickBuildId } from '../core/player.mjs';
import { gemKey, toggleGem } from '../core/progress.mjs';
import { describe, situation } from './views/now.mjs';
import { Verdict, failText } from './verdict.mjs';
import { hover, HoverLayer } from './hover.mjs';
import { MiniMap, marksOf } from './map.mjs';
import { GemIcon, NodeBadge } from './art.mjs';

const api = window.api;
// Below this the game shows through the text and nothing can be read mid-fight.
const MIN_OPACITY = 0.9;
const Section = ({ title, children }) => html`<section class="sec"><h2>${title}</h2>${children}</section>`;

function Overlay() {
  const [raw, setRaw] = useState(null);
  const [rawBuilds, setBuilds] = useState([]);
  const [state, setState] = useState(null);

  useEffect(() => {
    const loadBuilds = () => api.listBuilds().then((l) => setBuilds(l.builds));
    Promise.all([api.data(), api.getState()]).then(([d, s]) => { setRaw(d); setState(s); });
    loadBuilds();
    const offState = api.on('state', setState);
    const offBuilds = api.on('builds', loadBuilds);
    return () => { offState(); offBuilds(); };
  }, []);

  const lang = state?.lang;
  setLang(lang);
  const data = useMemo(() => raw && { ...raw, campaign: localise(raw.campaign, lang), loot: localise(raw.loot, lang), bosses: localise(raw.bosses, lang) }, [raw, lang]);
  const builds = useMemo(() => rawBuilds.map((b) => normaliseBuild(localise(b, lang))), [rawBuilds, lang]);

  const character = state?.activeCharacter ? { name: state.activeCharacter, ...state.characters[state.activeCharacter] } : null;
  const build = useMemo(() => {
    const id = character ? pickBuildId(character, builds) : null;
    return fitToCharacter(builds.find((b) => b.id === id), character, data?.tree) ?? null;
  }, [builds, data, character?.cls, character?.buildId, character?.taken]);

  if (!data || !state) return null;
  const { overlay, hotkeys, player } = state;
  const { art, world } = data;
  const live = state.overlayMouse;
  const frame = (body) => html`
    <div class=${cx('panel', `at-${overlay.corner}`, live && 'is-live')} style=${{ transform: `scale(${overlay.scale})` }}>
      <div class="plate" style=${{ background: `rgba(11, 17, 19, ${Math.max(MIN_OPACITY, overlay.opacity)})` }}>
        ${body}
        <p class="foot">${live ? t('Pelė įjungta. {0} – grįžti į žaidimą.', hotkeys.toggleMouse) : t('{0} – pelė. {1} – slėpti.', hotkeys.toggleMouse, hotkeys.toggleOverlay)}</p>
      </div>
    </div>
    ${live && html`<${HoverLayer} data=${data} level=${character?.level ?? 1} />`}`;

  if (!state.logFound && !character) {
    return frame(html`<h1>${t('Žurnalas nerastas')}</h1><p class="sub">${t('Atidaryk Exilebook nustatymus ir parink žaidimo failą logs\\Client.txt.')}</p>`);
  }
  if (!character) {
    return frame(html`<h1>${t('Laukiu veikėjo')}</h1><p class="sub">${t('Kai tik pakelsi lygį, čia atsiras tavo build\'o patarimai.')}</p>`);
  }
  if (!build || build.class !== character.cls) {
    return frame(html`<h1>${t('{0} build\'o nėra', character.cls)}</h1><p class="sub">${t('Sukurk jį Exilebook lange – overlay kitų klasių build\'ų nerodo.')}</p>`);
  }

  const sit = situation({ data, build, character, areaCode: player.areaCode });
  const { progress, go } = sit;
  const spots = spotsOf(data, character);
  const ctx = { data, build, character, sit };
  const [first, ...rest] = sit.moves;
  const boss = first?.type === 'struggle' ? null : sit.bosses[0];
  const main = first ? describe(first, ctx) : null;
  const point = progress.passives.next[0];
  const { stage } = progress;
  const owned = new Set(character.gems ?? []);
  const gemOf = (name) => data.gems.find((g) => g.name === name);
  const needs = (s) => s.fromLevel ?? gemOf(s.gem)?.reqLevel ?? 1;
  const usable = (stage?.skills ?? []).filter((s) => needs(s) <= character.level);
  // One gem with its name written out. A support sits under its skill.
  const socket = (skill, support, size) => {
    const name = support ?? skill;
    const key = gemKey(skill, support);
    return html`<button key=${key} class=${cx('gem', owned.has(key) && 'is-have')} disabled=${!live} aria-pressed=${owned.has(key)}
      onClick=${() => api.patchCharacter(character.name, { gems: toggleGem(character, key).gems })} ...${hover('gem', { name })}>
      <${GemIcon} art=${art} gem=${gemOf(name)} name=${name} size=${size} /><span>${name}</span></button>`;
  };
  const note = build.areaNotes?.[player.areaCode];
  // The way on the map belongs to the first thing that needs walking, whether or not it is the one shown large.
  const travel = [first, ...rest].find((m) => m?.type === 'travel');
  const goal = travel?.way?.walk.at(-1) ?? travel?.way?.waypoint ?? null;

  return frame(html`
    ${state.item && html`<${Verdict} copied=${state.item} ctx=${{ loadout: sit.loadout, profile: sit.profile, level: character.level, bases: art.items }}
      wearKey=${hotkeys.wearItem} onWear=${live ? (slot) => api.wearItem(slot) : null} />`}
    ${state.tip && failText(state.tip.reason) && html`<div class="vd is-bad"><div class="vd-title">${t('Orb\'as nesuveikė')}</div><div class="vd-note">${failText(state.tip.reason)}</div></div>`}
    ${state.scanning && !state.item && html`<div class="vd is-plain"><div class="vd-title">${t('Skaitau užsidėtus daiktus')}</div><div class="vd-note">${t('Ctrl+C ant kiekvieno užsidėto daikto.')}</div></div>`}
    ${main && html`
      <div class="main">
        ${main.pic && html`<span class="main-pic" ...${hover(...main.tip)}>${main.pic(60)}</span>`}
        <div>
          <h1>${main.title}</h1>
          <p class="why">${main.why}</p>
          ${main.way && html`<p class="way">${main.way}</p>`}
          ${main.how && html`<p class="how">${main.how}</p>`}
          ${main.list && html`<ul class="list">${main.list.slice(0, 4).map((l) => html`<li>${l}</li>`)}</ul>`}
        </div>
      </div>
      ${live && main.done && html`<p class="acts"><button class="btn" onClick=${main.onDone}>${main.done}</button></p>`}`}

    ${(go.hint || note || boss) && html`<div class="tips">${boss && html`<p><b>${boss.name}.</b> ${boss.danger} ${boss.tip}</p>`}${go.hint && html`<p>${go.hint.text}</p>`}${note && html`<p>${note}</p>`}</div>`}

    ${rest.length > 0 && html`<${Section} title=${t('Paskui')}><ol class="rest">${rest.slice(0, live ? 5 : 3).map((m, i) => { const d = describe(m, ctx); return html`
      <li key=${i}><span>${d.title}</span>${live && d.done && html`<button class="btn" onClick=${d.onDone}>${d.done}</button>`}</li>`; })}</ol><//>`}

    ${usable.length > 0 && html`<${Section} title=${t('Tavo skill\'ai dabar')}>
      <ul class="gems">${usable.map((s) => html`<li key=${s.gem}>
        ${socket(s.gem, null, 34)}
        ${(s.supports ?? []).length > 0 && html`<div class="sups">${s.supports.map((name) => socket(s.gem, name, 18))}</div>`}</li>`)}</ul>
      ${usable.some((s) => !owned.has(gemKey(s.gem)) || (s.supports ?? []).some((n) => !owned.has(gemKey(s.gem, n)))) && html`<p class="hint">${t('Auksinis rėmelis – jau turi. Be rėmelio – dar reikia įsidėti.')}</p>`}<//>`}

    ${world.zones[go.here] && html`<${Section} title=${t('Kur esi')}>
      <p class="where"><b>${world.zones[go.here].name}</b>${goal && goal !== go.here && html`<span class="to">${world.zones[goal]?.name}</span>`}</p>
      <${MiniMap} world=${world} here=${go.here} visited=${reached(world, character.visited)} marks=${marksOf(world, spots, placeOf, character.level)} way=${travel?.way ?? null} width=${336} /><//>`}

    ${point && first?.type !== 'passive' && html`<${Section} title=${t('Kitas pasyvų taškas')}>
      <div class="next-pt" ...${hover('node', { node: point, state: 'next' })}><${NodeBadge} art=${art} node=${point} state="next" size=${40} />
        <span><b>${point.name}</b>${point.stats?.[0] && html`<small>${point.stats[0]}</small>`}</span></div><//>`}`);
}

render(html`<${Overlay} />`, document.getElementById('root'));
