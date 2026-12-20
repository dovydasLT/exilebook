// Overlay window: one small panel over the game. What to do in this zone, the next points, the skills for now.
// It shows the same character state as the main window: a tick here appears there at once, and the other way round.

import { localise, setLang, t } from '../core/i18n.mjs';
import { hover, HoverLayer } from './hover.mjs';
import { html, render, useEffect, useMemo, useState, cx } from './lib.mjs';
import { placeOf, reached, spotsOf, whereToGo } from '../core/atlas.mjs';
import { MiniMap, marksOf, wayText } from './map.mjs';
import { toggleSpot, zoneName } from './views/atlas.mjs';
import { adviceFor } from '../core/advice.mjs';
import { progressFor, toggleGem, gemKey } from '../core/progress.mjs';
import { normaliseBuild } from '../core/build.mjs';
import { fitToCharacter } from '../core/planner.mjs';
import { pickBuildId, stepTaken } from '../core/player.mjs';
import { ClassArt, NodeBadge, GemIcon, ItemIcon, Meter } from './art.mjs';
import { weaponNow } from './views/progress.mjs';

const api = window.api;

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
  const data = useMemo(() => raw && { ...raw, campaign: localise(raw.campaign, lang), loot: localise(raw.loot, lang) }, [raw, lang]);
  const builds = useMemo(() => rawBuilds.map((b) => normaliseBuild(localise(b, lang))), [rawBuilds, lang]);

  const character = state?.activeCharacter ? { name: state.activeCharacter, ...state.characters[state.activeCharacter] } : null;
  const build = useMemo(() => {
    const id = character ? pickBuildId(character, builds) : null;
    return fitToCharacter(builds.find((b) => b.id === id), character, data?.tree) ?? null;
  }, [builds, data, character?.cls, character?.buildId, character?.taken]);

  if (!data || !state) return null;
  const { overlay, hotkeys, player } = state;
  const { art } = data;
  const live = state.overlayMouse;
  const frame = (body) => html`
    <div class=${cx('panel', `at-${overlay.corner}`, live && 'is-live')}
      style=${{ background: `rgba(13, 14, 16, ${overlay.opacity})`, transform: `scale(${overlay.scale})` }}>
      ${body}
      <p class="foot">${live
        ? t('Pelė įjungta. {0} – grįžti į žaidimą.', hotkeys.toggleMouse)
        : t('{0} – pelė. {1} – slėpti.', hotkeys.toggleMouse, hotkeys.toggleOverlay)}</p>
    </div>
    ${live && html`<${HoverLayer} data=${data} level=${character?.level ?? 1} />`}`;

  if (!state.logFound && !character) {
    return frame(html`<p class="who-name">${t('Žurnalas nerastas')}</p><p class="sub">${t('Atidaryk Exilebook nustatymus ir parink žaidimo failą logs\\Client.txt.')}</p>`);
  }
  if (!character) {
    return frame(html`<p class="who-name">${t('Laukiu veikėjo')}</p><p class="sub">${t('Kai tik pakelsi lygį, čia atsiras tavo build\'o patarimai.')}</p>`);
  }

  const zone = player.areaName ?? data.areas[player.areaCode]?.name ?? null;
  const ascId = build ? data.tree.classes.find((c) => c.name === build.class)?.ascendancies.find((a) => a.name === build.ascendancy)?.id ?? null : null;
  const who = (meter) => html`
    <div class="who">
      <${ClassArt} art=${art} cls=${character.cls} ascId=${ascId} size=${42} />
      <div class="who-id"><div class="who-name">${character.name}</div><div class="sub">${[character.cls, zone].filter(Boolean).join(', ')}</div></div>
      <div class="who-level">${character.level}</div>
    </div>
    ${meter}`;

  const me = { cls: character.cls, level: character.level, areaCode: player.areaCode, taken: character.taken, doneRewards: character.doneRewards };
  const advice = adviceFor(build, me, data);
  if (advice.noBuild) {
    return frame(html`${who(null)}<div class="block"><p>${t('{0} build\'o nėra', character.cls)}</p><p class="sub">${t('Sukurk jį Exilebook lange – overlay kitų klasių build\'ų nerodo.')}</p></div>`);
  }
  const progress = progressFor(build, character, data, player.areaCode);

  const step = (d) => api.patchCharacter(character.name, { taken: stepTaken(character, build.passives, d) });
  const tickGem = (key) => api.patchCharacter(character.name, { gems: toggleGem(character, key).gems });
  const { stage, nextPassives, areaNote, newGems } = advice;
  const go = whereToGo(data, character, player.areaCode);
  const spots = spotsOf(data, character);
  const has = (spot) => api.patchCharacter(character.name, toggleSpot(character, spot));
  const gem = (name) => data.gems.find((g) => g.name === name);
  const needs = new Map(data.gems.map((g) => [g.name, g.reqLevel ?? 1]));
  const from = (s) => s.fromLevel ?? needs.get(s.gem) ?? 1;
  const usable = stage ? stage.skills.filter((s) => from(s) <= character.level) : [];
  const later = stage ? stage.skills.filter((s) => from(s) > character.level).sort((a, b) => from(a) - from(b)) : [];
  const owned = new Set(character.gems ?? []);
  const missing = usable.filter((s) => newGems.includes(s.gem) && !owned.has(gemKey(s.gem))).map((s) => s.gem);
  const weapon = (live || data.world.zones[go.here]?.town) && weaponNow(stage, character.level, art);
  const [first, ...others] = nextPassives;
  const rest = others.slice(0, 2);

  return frame(html`
    ${who(html`
      <div class="tally">
        <${Meter} done=${progress.passives.done} total=${progress.passives.total} />
        <span>${t('{0} / {1} taškų', progress.passives.done, progress.passives.total)}</span>
      </div>`)}

    <div class="block">
      <${MiniMap} world=${data.world} here=${go.here} visited=${reached(data.world, character.visited)} marks=${marksOf(data.world, spots, placeOf, character.level)} way=${go.target?.way ?? null} />
      ${go.target && html`
        <div class="goto"><h2>${t('Kur eiti dabar')}</h2>
          <div class="gain">${zoneName(data, go.target.spot)}${go.target.spot.what}</div>
          <div class="how">${go.target.way ? wayText(data.world, go.target.way) : go.target.spot.how}</div>
          ${live && go.target.spot.once && html`<p class="acts"><button class="btn" onClick=${() => has(go.target.spot)}>${t('Jau turiu')}</button></p>`}
        </div>`}
    </div>

    ${(go.inZone.length > 0 || areaNote || go.hint) && html`
      <div class="block here">
        <h2>${t('Šioje zonoje')}</h2>
        ${go.inZone.slice(0, 3).map((s) => html`
          <div class="reward" key=${s.id}>
            ${live && s.once && html`<input type="checkbox" onChange=${() => has(s)} aria-label=${t('Padaryta')} />`}
            <div><div class="gain">${s.what}</div><div class="how">${s.how}</div></div>
          </div>`)}
        ${go.hint && html`<p class="note">${go.hint.text}</p>`}
        ${areaNote && html`<p class="note">${areaNote}</p>`}
      </div>`}

    <div class="block">
      <h2>${t('Kitas taškas')} <span>${progress.passives.extra.length > 0 ? t('liko {0}, ne pagal build\'ą {1}', advice.passivesLeft, progress.passives.extra.length) : t('liko {0}', advice.passivesLeft)}</span></h2>
      ${!first
        ? html`<p class="sub">${t('Visi build\'o taškai paimti.')}</p>`
        : html`
          <div class="pt-first" ...${hover('node', { node: first, state: 'next' })}>
            <${NodeBadge} art=${art} node=${first} state="next" size=${first.kind === 'small' || first.kind === 'attribute' ? 36 : 44} />
            <div><div class="pt-name">${String(first.name).trim()}</div>
              ${first.stats.slice(0, 2).map((s) => html`<div class="sub">${s}</div>`)}</div>
          </div>
          ${rest.length > 0 && html`<ul class="pts">
            ${rest.map((p) => html`
              <li key=${p.id} class=${cx((p.kind === 'notable' || p.kind === 'keystone') && 'is-big')}>
                <span class="n">${p.n}</span><${NodeBadge} art=${art} node=${p} state="todo" size=${20} /><span>${String(p.name).trim()}</span></li>`)}
          </ul>`}`}
      ${live && html`<p class="acts">
        <button class="btn" onClick=${() => step(-1)}>${t('Atgal')}</button><button class="btn btn-do" onClick=${() => step(1)}>${t('Paėmiau')}</button></p>`}
    </div>

    ${stage && html`
      <div class="block">
        <h2>${t('Skill\'ai dabar')} <span>${t('turiu {0} iš {1}', progress.gems.done, progress.gems.total)}</span></h2>
        ${!live && html`<div class="sk-row">${usable.map((s) => html`<span key=${s.gem} class=${cx(owned.has(gemKey(s.gem)) && 'is-have')}><${GemIcon} art=${art} gem=${gem(s.gem)} name=${s.gem} size=${32} /></span>`)}</div>
          ${missing.length > 0 && html`<p class="sub">${t('Trūksta: {0}', missing.join(', '))}</p>`}`}
        ${live && usable.map((s) => html`
          <div class=${cx('sk', owned.has(gemKey(s.gem)) && 'is-have')} key=${s.gem} ...${hover('gem', { name: s.gem })}>
            ${live
              ? html`<input type="checkbox" checked=${owned.has(gemKey(s.gem))} onChange=${() => tickGem(gemKey(s.gem))} aria-label=${`${s.gem} – ${t('Turiu')}`} />`
              : null}
            <${GemIcon} art=${art} gem=${gem(s.gem)} name=${s.gem} size=${26} />
            <div><b>${s.gem}</b>${newGems.includes(s.gem) && !owned.has(gemKey(s.gem)) && html`<span class="new">${t('nauja')}</span>`}
              ${s.supports.length > 0 && html`<div class="sub">${s.supports.join(', ')}</div>`}</div>
          </div>`)}
        ${later.length > 0 && html`<p class="sub" style=${{ marginTop: '4px' }}>${t('Netrukus')}: ${later.map((s) => `${s.gem} (${t('{0} lygis', from(s))})`).join(', ')}</p>`}
      </div>`}

    ${weapon && html`
      <div class="block wpn" ...${hover('item', { item: weapon.now, cls: weapon.cls, next: weapon.next })}>
        <${ItemIcon} item=${weapon.now} box=${44} />
        <div><h2>${t('Ginklo bazė')}</h2><div><b>${weapon.now.name}</b></div>
          ${weapon.next && html`<div class="sub">${t('Kita bazė')}: ${weapon.next.name}, ${t('nuo {0} lygio', weapon.next.level)}</div>`}</div>
      </div>`}
  `);
}

render(html`<${Overlay} />`, document.getElementById('root'));
