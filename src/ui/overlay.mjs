// Overlay window: one small panel over the game. What to do in this zone, the next points, the skills for now.
// It shows the same character state as the main window: a tick here appears there at once, and the other way round.

import { html, render, useEffect, useMemo, useState, cx } from './lib.mjs';
import { adviceFor } from '../core/advice.mjs';
import { progressFor, toggleGem, gemKey } from '../core/progress.mjs';
import { normaliseBuild } from '../core/build.mjs';
import { pickBuildId, toggleReward } from '../core/player.mjs';
import { ClassArt, NodeBadge, GemIcon, ItemIcon, Meter } from './art.mjs';
import { weaponNow } from './views/progress.mjs';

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
  const { art } = data;
  const live = state.overlayMouse;
  const frame = (body) => html`
    <div class=${cx('panel', `at-${overlay.corner}`, live && 'is-live')}
      style=${{ background: `rgba(13, 14, 16, ${overlay.opacity})`, transform: `scale(${overlay.scale})` }}>
      ${body}
      <p class="foot">${live
        ? `Pelė įjungta. ${hotkeys.toggleMouse} – grįžti į žaidimą.`
        : `${hotkeys.nextPassive} – paėmiau tašką. ${hotkeys.toggleMouse} – pelė. ${hotkeys.toggleOverlay} – slėpti.`}</p>
    </div>`;

  if (!state.logFound && !character) {
    return frame(html`<p class="who-name">Žurnalas nerastas</p><p class="sub">Atidaryk Exilebook nustatymus ir parink žaidimo failą logs\\Client.txt.</p>`);
  }
  if (!character) {
    return frame(html`<p class="who-name">Laukiu veikėjo</p><p class="sub">Kai tik pakelsi lygį, čia atsiras tavo build'o patarimai.</p>`);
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

  const me = { cls: character.cls, level: character.level, areaCode: player.areaCode, passiveIndex: character.passiveIndex, doneRewards: character.doneRewards };
  const advice = adviceFor(build, me, data);
  if (advice.noBuild) {
    return frame(html`${who(null)}<div class="block"><p>Klasei ${character.cls} build'o nėra.</p><p class="sub">Sukurk jį Exilebook lange – overlay kitų klasių build'ų nerodo.</p></div>`);
  }
  const progress = progressFor(build, character, data, player.areaCode);

  const tick = (reward) => {
    const next = toggleReward(character, reward);
    api.patchCharacter(character.name, { doneRewards: next.doneRewards, passiveIndex: next.passiveIndex });
  };
  const step = (d) => api.patchCharacter(character.name, { passiveIndex: Math.max(0, character.passiveIndex + d) });
  const tickGem = (key) => api.patchCharacter(character.name, { gems: toggleGem(character, key).gems });
  const { stage, nextPassives, rewardsHere, rewardsMissedSoFar, areaNote, newGems } = advice;
  const gem = (name) => data.gems.find((g) => g.name === name);
  const needs = new Map(data.gems.map((g) => [g.name, g.reqLevel ?? 1]));
  const from = (s) => s.fromLevel ?? needs.get(s.gem) ?? 1;
  const usable = stage ? stage.skills.filter((s) => from(s) <= character.level) : [];
  const later = stage ? stage.skills.filter((s) => from(s) > character.level).sort((a, b) => from(a) - from(b)) : [];
  const choice = (r) => (r.options && build.rewardChoices?.[r.id] !== undefined ? r.options[build.rewardChoices[r.id]] : null);
  const owned = new Set(character.gems ?? []);
  const weapon = weaponNow(stage, character.level, art);
  const [first, ...rest] = nextPassives;

  return frame(html`
    ${who(html`
      <div class="tally">
        <${Meter} done=${progress.passives.done} total=${progress.passives.total} />
        <span>${progress.passives.done} / ${progress.passives.total} taškų</span>
      </div>`)}

    ${(rewardsHere.length > 0 || areaNote) && html`
      <div class="block here">
        <h2>Šioje zonoje</h2>
        ${rewardsHere.map((r) => html`
          <div class="reward" key=${r.id}>
            ${live && html`<input type="checkbox" onChange=${() => tick(r)} aria-label="Padaryta" />`}
            <div><div class="gain">${r.reward}${choice(r) ? `, rinkis ${choice(r)}` : ''}</div><div class="how">${r.what}</div></div>
          </div>`)}
        ${areaNote && html`<p class="note">${areaNote}</p>`}
      </div>`}

    <div class="block">
      <h2>Kitas taškas <span>liko ${advice.passivesLeft}</span></h2>
      ${!first
        ? html`<p class="sub">Visi build'o taškai paimti.</p>`
        : html`
          <div class="pt-first">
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
        <button class="btn" onClick=${() => step(-1)}>Atgal</button><button class="btn btn-do" onClick=${() => step(1)}>Paėmiau</button></p>`}
    </div>

    ${stage && html`
      <div class="block">
        <h2>Skill'ai dabar <span>${progress.gems.done} / ${progress.gems.total} gem'ų turiu</span></h2>
        ${usable.map((s) => html`
          <div class=${cx('sk', owned.has(gemKey(s.gem)) && 'is-have')} key=${s.gem}>
            ${live
              ? html`<input type="checkbox" checked=${owned.has(gemKey(s.gem))} onChange=${() => tickGem(gemKey(s.gem))} aria-label=${`${s.gem} – turiu`} />`
              : null}
            <${GemIcon} art=${art} gem=${gem(s.gem)} name=${s.gem} size=${26} />
            <div><b>${s.gem}</b>${newGems.includes(s.gem) && !owned.has(gemKey(s.gem)) && html`<span class="new">nauja</span>`}
              ${s.supports.length > 0 && html`<div class="sub">${s.supports.join(', ')}</div>`}</div>
          </div>`)}
        ${later.length > 0 && html`<p class="sub" style=${{ marginTop: '4px' }}>Netrukus: ${later.map((s) => `${s.gem} (${from(s)} lygis)`).join(', ')}</p>`}
      </div>`}

    ${weapon && html`
      <div class="block wpn">
        <${ItemIcon} item=${weapon.now} box=${44} />
        <div><h2>Ginklo bazė</h2><div><b>${weapon.now.name}</b></div>
          ${weapon.next && html`<div class="sub">Kita: ${weapon.next.name} nuo ${weapon.next.level} lygio</div>`}</div>
      </div>`}

    ${rewardsMissedSoFar.length > 0 && html`
      <div class="block">
        <p class="missed">Palikta atlygių: ${rewardsMissedSoFar.length}</p>
        <p class="sub">${rewardsMissedSoFar.slice(0, 3).map((r) => `${r.reward} (${r.area})`).join('; ')}${rewardsMissedSoFar.length > 3 ? '…' : ''}</p>
      </div>`}
  `);
}

render(html`<${Overlay} />`, document.getElementById('root'));
