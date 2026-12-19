// One build: header, tabs, and the two text-heavy tabs (overview, stages). Read and edit share the same views.

import { html, useState, cx } from '../lib.mjs';
import { gemsOfStage } from '../../core/build.mjs';
import { GemDot, GemPicker } from './gem-picker.mjs';
import { TreeTab, AscendancyTab } from './tree.mjs';
import { CampaignTab } from './campaign.mjs';

const TABS = [
  ['overview', 'Apžvalga'],
  ['stages', 'Skill\'ai ir daiktai'],
  ['tree', 'Pasyvai'],
  ['asc', 'Ascendancy'],
  ['campaign', 'Kampanija'],
];

const lines = (text) => String(text).split('\n').map((s) => s.trim()).filter(Boolean);

/**
 * @param {object} p
 * @param {any} p.build  the saved build, or the draft while editing
 * @param {boolean} p.editing
 * @param {(b: any) => void} p.onChange
 * @param {string[]} p.problems
 * @param {any} p.data
 * @param {any|null} p.character  {name, cls, level, passiveIndex, doneRewards} of the active character
 * @param {object} p.actions  {edit, save, cancel, duplicate, remove, exportCode}
 */
export function BuildView({ build, editing, onChange, problems, data, character, actions, tab, setTab }) {
  const set = (patch) => onChange({ ...build, ...patch });
  const mine = character && character.cls === build.class ? character : null;
  const cls = data.tree.classes.find((c) => c.name === build.class);

  return html`
    <header class="bhead">
      <div class="bhead-top">
        <h1>${editing
          ? html`<input type="text" value=${build.name} onInput=${(e) => set({ name: e.target.value })} aria-label="Build'o pavadinimas" />`
          : build.name}</h1>
        <div class="bhead-actions">
          ${editing
            ? html`<button class="btn btn-main" onClick=${actions.save}>Išsaugoti</button>
                   <button class="btn" onClick=${actions.cancel}>Atšaukti</button>`
            : html`<button class="btn btn-main" onClick=${actions.edit}>Redaguoti</button>
                   <button class="btn" onClick=${actions.duplicate}>Kopijuoti</button>
                   <button class="btn" onClick=${actions.exportCode}>Kopijuoti kodą</button>
                   <button class="btn btn-danger" onClick=${actions.remove}>Ištrinti</button>`}
        </div>
      </div>
      <div class="bhead-sub">
        <span>${build.class}</span>
        ${editing
          ? html`<select style=${{ width: 'auto' }} value=${build.ascendancy} onChange=${(e) => set({ ascendancy: e.target.value, ascendancyPassives: [] })} aria-label="Ascendancy">
              <option value="">be ascendancy</option>
              ${(cls?.ascendancies ?? []).map((a) => html`<option value=${a.name}>${a.name}</option>`)}
            </select>`
          : build.ascendancy && html`<span>${build.ascendancy}</span>`}
        <span>žaidimo versija ${build.gameVersion ?? '?'}</span>
        ${build.checkedOn && html`<span>tikrinta ${build.checkedOn}</span>`}
        ${!build.tested && html`<span class="tag tag-warn">neišbandyta žaidime</span>`}
        ${problems.length > 0 && html`<span class="tag tag-warn">${problems.length} ${problems.length === 1 ? 'bėda' : 'bėdos'}</span>`}
      </div>
      <nav class="tabs">
        ${TABS.map(([id, label]) => html`<button class=${cx('tab', tab === id && 'is-on')} onClick=${() => setTab(id)}>${label}</button>`)}
      </nav>
    </header>
    ${tab === 'tree' && html`<${TreeTab} build=${build} editing=${editing} set=${set} data=${data} character=${mine} />`}
    ${tab === 'asc' && html`<${AscendancyTab} build=${build} editing=${editing} set=${set} data=${data} />`}
    ${(tab === 'overview' || tab === 'stages' || tab === 'campaign') && html`
      <div class="main-scroll">
        ${tab === 'overview' && html`<${Overview} build=${build} editing=${editing} set=${set} problems=${problems} />`}
        ${tab === 'stages' && html`<${Stages} build=${build} editing=${editing} set=${set} data=${data} character=${mine} />`}
        ${tab === 'campaign' && html`<${CampaignTab} build=${build} editing=${editing} set=${set} data=${data} character=${character} />`}
      </div>`}`;
}

function Overview({ build, editing, set, problems }) {
  return html`
    ${problems.length > 0 && html`
      <ul class="problems" role="alert">
        <li><b>Šis build'as nesutampa su žaidimo duomenimis:</b></li>
        ${problems.map((p) => html`<li>${p}</li>`)}
      </ul>`}
    <div class="cols">
      <div>
        ${editing
          ? html`<label class="muted">Trumpai, kas tai per build'as</label>
                 <textarea rows="3" value=${build.summary ?? ''} onInput=${(e) => set({ summary: e.target.value })} />`
          : html`<p class="lede">${build.summary || 'Aprašymo dar nėra.'}</p>`}

        <section class="sec">
          <h2>Kaip žaisti</h2>
          ${editing
            ? html`<textarea rows="7" value=${(build.playstyle ?? []).join('\n')} onInput=${(e) => set({ playstyle: lines(e.target.value) })} />
                   <p class="muted">Vienas žingsnis – viena eilutė.</p>`
            : html`<ol class="steps">${(build.playstyle ?? []).map((s) => html`<li>${s}</li>`)}</ol>`}
        </section>

        ${(editing || build.attributeRule) && html`
          <section class="sec">
            <h2>Attribute taškai</h2>
            ${editing
              ? html`<textarea rows="2" value=${build.attributeRule ?? ''} onInput=${(e) => set({ attributeRule: e.target.value })} />`
              : html`<p style=${{ maxWidth: '66ch' }}>${build.attributeRule}</p>`}
          </section>`}
      </div>

      <div>
        <section class="sec" style=${{ marginTop: 0 }}>
          <h2>Silpnos vietos</h2>
          ${editing
            ? html`<textarea rows="8" value=${(build.weakPoints ?? []).join('\n')} onInput=${(e) => set({ weakPoints: lines(e.target.value) })} />
                   <p class="muted">Viena eilutė – vienas punktas.</p>`
            : html`<ul class="plain">${(build.weakPoints ?? []).map((s) => html`<li>${s}</li>`)}</ul>`}
        </section>

        <section class="sec">
          <h2>Skaičiai</h2>
          <dl>
            <div class="fact"><dt>Pasyvų taškai</dt><dd>${build.passives.length}</dd></div>
            <div class="fact"><dt>Ascendancy taškai</dt><dd>${build.ascendancyPassives.length} iš 8</dd></div>
            <div class="fact"><dt>Etapai</dt><dd>${build.stages.map((s) => `${s.fromLevel}–${s.toLevel}`).join(', ')}</dd></div>
          </dl>
        </section>

        ${(build.credits?.length > 0 || build.sourceNote) && html`
          <section class="sec">
            <h2>Iš kur idėjos</h2>
            ${build.sourceNote && html`<p class="muted" style=${{ marginBottom: '8px', maxWidth: '62ch' }}>${build.sourceNote}</p>`}
            ${(build.credits ?? []).map((c) => html`<div class="credit"><b>${c.who}</b> <span>– ${c.what}</span><br /><span>${c.url}</span></div>`)}
          </section>`}
      </div>
    </div>`;
}

/** Levels 1–100 as a ruler cut into the build's stages, with the character's level marked on it. */
function Ruler({ stages, at, onPick, level }) {
  const span = (s) => Math.max(8, s.toLevel - s.fromLevel + 1);
  return html`
    <div class="ruler">
      ${level && html`<span class="ruler-you" style=${{ left: `${markerPercent(stages, level, span)}%` }}>tu – ${level} lygis</span>`}
      <div class="ruler-track">
        ${stages.map((s, i) => html`
          <button class=${cx('seg', i === at && 'is-on')} style=${{ flex: `${span(s)} 1 0` }} onClick=${() => onPick(i)}>
            <span class="seg-range">${s.fromLevel}–${s.toLevel}</span>
            <span class="seg-title">${s.title || ' '}</span>
          </button>`)}
      </div>
    </div>`;
}

function markerPercent(stages, level, span) {
  const total = stages.reduce((n, s) => n + span(s), 0);
  let before = 0;
  for (const s of stages) {
    if (level <= s.toLevel) {
      const inside = Math.min(1, Math.max(0, (level - s.fromLevel + 0.5) / (s.toLevel - s.fromLevel + 1)));
      return ((before + inside * span(s)) / total) * 100;
    }
    before += span(s);
  }
  return 100;
}

function Stages({ build, editing, set, data, character }) {
  const stages = build.stages;
  const startAt = character ? Math.max(0, stages.findIndex((s) => character.level >= s.fromLevel && character.level <= s.toLevel)) : 0;
  const [at, setAt] = useState(startAt);
  const [picker, setPicker] = useState(null); // {kind, skillIndex}
  const i = Math.min(at, stages.length - 1);
  const stage = stages[i];
  const gem = (name) => data.gems.find((g) => g.name === name);
  const before = new Set(i > 0 ? gemsOfStage(stages[i - 1]) : []);
  const isNew = (name) => i > 0 && !before.has(name);

  const setStage = (patch) => set({ stages: stages.map((s, n) => (n === i ? { ...s, ...patch } : s)) });
  const setSkill = (k, patch) => setStage({ skills: stage.skills.map((s, n) => (n === k ? { ...s, ...patch } : s)) });
  const setGear = (k, patch) => setStage({ gear: stage.gear.map((g, n) => (n === k ? { ...g, ...patch } : g)) });

  const setTo = (value) => {
    const max = i < stages.length - 1 ? stages[i + 1].toLevel - 1 : 100;
    const to = Math.min(max, Math.max(stage.fromLevel, Number(value) || stage.fromLevel));
    set({ stages: stages.map((s, n) => (n === i ? { ...s, toLevel: to } : n === i + 1 ? { ...s, fromLevel: to + 1 } : s)) });
  };
  const split = () => {
    if (stage.toLevel === stage.fromLevel) return;
    const mid = Math.floor((stage.fromLevel + stage.toLevel) / 2);
    const first = { ...stage, toLevel: mid };
    const second = { ...structuredClone(stage), fromLevel: mid + 1, title: `${stage.title} (tęsinys)` };
    set({ stages: [...stages.slice(0, i), first, second, ...stages.slice(i + 1)] });
    setAt(i + 1);
  };
  const drop = () => {
    if (stages.length < 2) return;
    const next = stages.filter((_, n) => n !== i);
    if (i === 0) next[0] = { ...next[0], fromLevel: 1 };
    else next[i - 1] = { ...next[i - 1], toLevel: stage.toLevel };
    set({ stages: next });
    setAt(Math.max(0, i - 1));
  };

  const pickGem = (name) => {
    if (picker.kind === 'skill') setStage({ skills: [...stage.skills, { gem: name, supports: [], note: '' }] });
    else setSkill(picker.skillIndex, { supports: [...stage.skills[picker.skillIndex].supports, name] });
    setPicker(null);
  };

  return html`
    <${Ruler} stages=${stages} at=${i} onPick=${setAt} level=${character?.level} />

    ${editing && html`
      <div class="stage-edit">
        <div class="grow"><label>Etapo pavadinimas</label><input type="text" value=${stage.title} onInput=${(e) => setStage({ title: e.target.value })} /></div>
        <div><label>Nuo lygio</label><input type="number" value=${stage.fromLevel} disabled /></div>
        <div><label>Iki lygio</label><input type="number" min=${stage.fromLevel} max="100" value=${stage.toLevel} disabled=${i === stages.length - 1} onChange=${(e) => setTo(e.target.value)} /></div>
        <button class="btn" onClick=${split} disabled=${stage.toLevel === stage.fromLevel}>Padalinti į du</button>
        <button class="btn btn-danger" onClick=${drop} disabled=${stages.length < 2}>Pašalinti etapą</button>
      </div>`}

    <div class="stage">
      <section class="sec">
        <h2>Skill'ai</h2>
        ${stage.skills.length === 0 && html`<p class="muted">Šiame etape skill'ų dar nėra.</p>`}
        ${stage.skills.map((s, k) => html`
          <div class="skill" key=${`${i}-${k}-${s.gem}`}>
            <div class="skill-head">
              <${GemDot} gem=${gem(s.gem)} />
              <span class="skill-name">${s.gem}</span>
              ${gem(s.gem)?.spirit && html`<span class="tag">Spirit</span>`}
              ${isNew(s.gem) && html`<span class="tag tag-new">nauja</span>`}
              ${!gem(s.gem) && html`<span class="tag tag-warn">nėra žaidimo duomenyse</span>`}
              ${!editing && (s.fromLevel ?? gem(s.gem)?.reqLevel) > stage.fromLevel && html`<span class="muted">nuo ${s.fromLevel ?? gem(s.gem).reqLevel} lygio</span>`}
              ${editing && html`<span style=${{ flex: 1 }} /><button class="x" title="Pašalinti skill'ą" onClick=${() => setStage({ skills: stage.skills.filter((_, n) => n !== k) })}>✕</button>`}
            </div>
            <div class="sups">
              ${s.supports.map((name, m) => html`
                <span class="sup" key=${name}>
                  <${GemDot} gem=${gem(name)} />${name}
                  ${isNew(name) && !isNew(s.gem) && html`<span class="tag tag-new">nauja</span>`}
                  ${editing && html`<button class="x" title="Pašalinti" onClick=${() => setSkill(k, { supports: s.supports.filter((_, n) => n !== m) })}>✕</button>`}
                </span>`)}
              ${editing && html`<button class="btn btn-s" onClick=${() => setPicker({ kind: 'support', skillIndex: k })}>+ support</button>`}
            </div>
            ${editing
              ? html`<div style=${{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                  <input type="text" placeholder="Pastaba: kam šis skill'as" value=${s.note ?? ''} onInput=${(e) => setSkill(k, { note: e.target.value })} />
                  <input type="number" min="1" max="100" title="Nuo kurio lygio (jei vėliau nei gem'o reikalavimas)" placeholder="lygis" value=${s.fromLevel ?? ''}
                    onChange=${(e) => { const v = Number(e.target.value); const { fromLevel, ...rest } = s; setStage({ skills: stage.skills.map((x, n) => (n === k ? (v ? { ...rest, fromLevel: v } : rest) : x)) }); }} />
                </div>`
              : s.note && html`<p class="skill-note">${s.note}</p>`}
          </div>`)}
        ${editing && html`<button class="btn" style=${{ marginTop: '12px' }} onClick=${() => setPicker({ kind: 'skill' })}>+ Skill'as</button>`}
      </section>

      <section class="sec">
        <h2>Daiktai</h2>
        ${(stage.gear ?? []).length === 0 && html`<p class="muted">Daiktų patarimų šiam etapui nėra.</p>`}
        <table class="gear">
          ${(stage.gear ?? []).map((g, k) => html`
            <tr key=${k}>
              ${editing
                ? html`<td><input type="text" placeholder="Vieta" value=${g.slot} onInput=${(e) => setGear(k, { slot: e.target.value })} /></td>
                       <td><input type="text" placeholder="Ko ieškoti" value=${g.want} onInput=${(e) => setGear(k, { want: e.target.value })} />
                           <input type="text" style=${{ marginTop: '4px' }} placeholder="Pastaba" value=${g.note ?? ''} onInput=${(e) => setGear(k, { note: e.target.value })} /></td>
                       <td style=${{ width: '24px' }}><button class="x" title="Pašalinti" onClick=${() => setStage({ gear: stage.gear.filter((_, n) => n !== k) })}>✕</button></td>`
                : html`<td>${g.slot}</td><td>${g.want}${g.note && html`<small>${g.note}</small>`}</td>`}
            </tr>`)}
        </table>
        ${editing && html`<button class="btn" style=${{ marginTop: '12px' }} onClick=${() => setStage({ gear: [...(stage.gear ?? []), { slot: '', want: '', note: '' }] })}>+ Daiktas</button>`}

        ${editing
          ? html`<label class="muted" style=${{ display: 'block', marginTop: '18px' }}>Etapo pastabos</label>
                 <textarea rows="3" value=${stage.notes ?? ''} onInput=${(e) => setStage({ notes: e.target.value })} />`
          : stage.notes && html`<p class="note-box">${stage.notes}</p>`}
      </section>
    </div>

    ${picker && html`<${GemPicker} gems=${data.gems} kind=${picker.kind}
      title=${picker.kind === 'skill' ? 'Pridėti skill\'ą' : `Support gem'as: ${stage.skills[picker.skillIndex].gem}`}
      taken=${picker.kind === 'skill' ? stage.skills.map((s) => s.gem) : stage.skills[picker.skillIndex].supports}
      onPick=${pickGem} onClose=${() => setPicker(null)} />`}`;
}
