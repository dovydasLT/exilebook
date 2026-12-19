// Overlay window: one small panel over the game. What to do in this zone, the next points, the skills for now.

import { html, render, useEffect, useMemo, useState, cx } from './lib.mjs';
import { adviceFor } from '../core/advice.mjs';
import { normaliseBuild } from '../core/build.mjs';
import { pickBuildId, toggleReward } from '../core/player.mjs';

const api = window.api;

function Overlay() {
  const [data, setData] = useState(null);
  const [builds, setBuilds] = useState([]);
  const [state, setState] = useState(null);

  useEffect(() => {
    const loadBuilds = () => api.listBuilds().then((l) => setBuilds(l.builds.map(normaliseBuild)));
    Promise.all([api.data(), api.getState()]).then(([d, s]) => { setData(d); setState(s); });
    loadBuilds();
    const offState = api.on('state', setState);
    const offBuilds = api.on('builds', loadBuilds);
    return () => { offState(); offBuilds(); };
  }, []);

  const character = state?.activeCharacter ? { name: state.activeCharacter, ...state.characters[state.activeCharacter] } : null;
  const build = useMemo(() => {
    const id = character ? pickBuildId(character, builds) : null;
    return builds.find((b) => b.id === id) ?? null;
  }, [builds, character?.cls, character?.buildId]);

  if (!data || !state) return null;
  const { overlay, hotkeys, player } = state;
  const live = state.overlayMouse;
  const frame = (body) => html`
    <div class=${cx('panel', `at-${overlay.corner}`, live && 'is-live')}
      style=${{ background: `rgba(14, 17, 19, ${overlay.opacity})`, transform: `scale(${overlay.scale})` }}>
      ${body}
      <p class="foot">${live
        ? `Pelė įjungta. ${hotkeys.toggleMouse} – grįžti į žaidimą.`
        : `${hotkeys.nextPassive} – paėmiau tašką. ${hotkeys.toggleMouse} – pelė. ${hotkeys.toggleOverlay} – slėpti.`}</p>
    </div>`;

  if (!state.logFound && !character) {
    return frame(html`<p class="who-name">Žurnalas nerastas</p><p class="who-zone">Atidaryk Exilebook nustatymus ir parink žaidimo failą logs\\Client.txt.</p>`);
  }
  if (!character) {
    return frame(html`<p class="who-name">Laukiu veikėjo</p><p class="who-zone">Kai tik pakelsi lygį, čia atsiras tavo build'o patarimai.</p>`);
  }

  const zone = player.areaName ?? data.areas[player.areaCode]?.name ?? null;
  const who = html`
    <div class="who">
      <span class="who-level">${character.level}</span>
      <div><div class="who-name">${character.name}</div><div class="who-zone">${[character.cls, zone].filter(Boolean).join(', ')}</div></div>
    </div>`;

  const advice = adviceFor(build, { cls: character.cls, level: character.level, areaCode: player.areaCode, passiveIndex: character.passiveIndex, doneRewards: character.doneRewards }, data);
  if (advice.noBuild) {
    return frame(html`${who}<div class="block"><p>Klasei ${character.cls} build'o nėra.</p><p class="who-zone">Sukurk jį Exilebook lange – overlay kitų klasių build'ų nerodo.</p></div>`);
  }

  const tick = (reward) => {
    const next = toggleReward(character, reward);
    api.patchCharacter(character.name, { doneRewards: next.doneRewards, passiveIndex: next.passiveIndex });
  };
  const step = (d) => api.patchCharacter(character.name, { passiveIndex: Math.max(0, character.passiveIndex + d) });
  const { stage, nextPassives, rewardsHere, rewardsMissedSoFar, areaNote, newGems } = advice;
  const needs = new Map(data.gems.map((g) => [g.name, g.reqLevel ?? 1]));
  const from = (s) => s.fromLevel ?? needs.get(s.gem) ?? 1;
  const usable = stage ? stage.skills.filter((s) => from(s) <= character.level) : [];
  const later = stage ? stage.skills.filter((s) => from(s) > character.level).sort((a, b) => from(a) - from(b)) : [];
  const choice = (r) => (r.options && build.rewardChoices?.[r.id] !== undefined ? r.options[build.rewardChoices[r.id]] : null);

  return frame(html`
    ${who}

    ${(rewardsHere.length > 0 || areaNote) && html`
      <div class="block here">
        <h2>Šioje zonoje</h2>
        ${rewardsHere.map((r) => html`
          <div class="reward" key=${r.id}>
            ${live && html`<input type="checkbox" onChange=${() => tick(r)} aria-label="Padaryta" />`}
            <div><div class="gain">${r.reward}${choice(r) ? ` ${choice(r)}` : ''}</div><div class="how">${r.what}</div></div>
          </div>`)}
        ${areaNote && html`<p class="note">${areaNote}</p>`}
      </div>`}

    <div class="block">
      <h2>Kiti pasyvai <span>${character.passiveIndex} paimta, liko ${advice.passivesLeft}</span></h2>
      ${nextPassives.length === 0
        ? html`<p class="who-zone">Visi build'o taškai paimti.</p>`
        : html`<ul class="pts">
            ${nextPassives.map((p, i) => html`
              <li key=${p.id} class=${cx((p.kind === 'notable' || p.kind === 'keystone') && 'is-big')}><span class="n">${p.n}</span><span>${String(p.name).trim()}</span></li>
              ${i === 0 && p.stats.slice(0, 2).map((s) => html`<li class="stat">${s}</li>`)}`)}
          </ul>`}
      ${live && html`<p style=${{ marginTop: '6px', display: 'flex', gap: '6px' }}>
        <button class="btn" onClick=${() => step(-1)}>−1</button><button class="btn" onClick=${() => step(1)}>Paėmiau +1</button></p>`}
    </div>

    ${stage && html`
      <div class="block">
        <h2>Skill'ai dabar <span>${stage.fromLevel}–${stage.toLevel} lygis</span></h2>
        ${usable.map((s) => html`
          <div class="sk" key=${s.gem}>
            <b>${s.gem}</b>${newGems.includes(s.gem) && html`<span class="new">nauja</span>`}
            ${s.supports.length > 0 && html`<br /><small>${s.supports.join(', ')}</small>`}
          </div>`)}
        ${later.length > 0 && html`<p class="who-zone" style=${{ marginTop: '4px' }}>Netrukus: ${later.map((s) => `${s.gem} (${from(s)} lygis)`).join(', ')}</p>`}
      </div>`}

    ${rewardsMissedSoFar.length > 0 && html`
      <div class="block">
        <p class="missed">Praleista atlygių: ${rewardsMissedSoFar.length}</p>
        <p class="who-zone">${rewardsMissedSoFar.slice(0, 3).map((r) => `${r.reward} (${r.area})`).join('; ')}${rewardsMissedSoFar.length > 3 ? '…' : ''}</p>
      </div>`}
  `);
}

render(html`<${Overlay} />`, document.getElementById('root'));
