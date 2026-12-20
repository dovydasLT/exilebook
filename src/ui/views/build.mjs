// One build: the page around it, and the two text-heavy pages (overview, skills and gear).

import { t } from '../../core/i18n.mjs';
import { fitToCharacter } from '../../core/planner.mjs';
import { hover } from '../hover.mjs';
import { comboMultiplier } from '../../core/combo.mjs';
import { Scores, styleName } from './library.mjs';
import { gemKey, toggleGem } from '../../core/progress.mjs';
import { html, useMemo, useState, cx } from '../lib.mjs';
import { gemsOfStage } from '../../core/build.mjs';
import { GemPicker } from './gem-picker.mjs';
import { TreeTab, AscendancyTab } from './tree.mjs';
import { CampaignTab } from './campaign.mjs';
import { itemClassesOf, baseLadder } from '../../core/gear.mjs';
import { ClassArt, GemIcon, ItemIcon, baseStats, baseDps } from '../art.mjs';

const lines = (text) => String(text).split('\n').map((s) => s.trim()).filter(Boolean);

const TITLES = () => ({ tree: t('Pasyvų medis'), skills: t('Skill\'ai ir daiktai'), campaign: t('Kampanija') });

/**
 * One page of a build: its overview, tree, skills or campaign. Reading and editing share the same views.
 * @param {object} p
 * @param {'overview'|'tree'|'skills'|'campaign'} p.page
 * @param {any} p.build  the saved build, or the draft while editing
 * @param {any|null} p.character  the character being played
 * @param {any|null} p.followed   the build that character follows
 * @param {object} p.actions  {edit, save, cancel, duplicate, remove, exportCode}
 */
export function BuildPage({ page, setPage, build: saved, editing, onChange, problems, data, character, followed, actions, onFollow, onBack }) {
  const set = (patch) => onChange({ ...saved, ...patch });
  const cls = data.tree.classes.find((c) => c.name === saved.class);
  const ascId = cls?.ascendancies.find((a) => a.name === saved.ascendancy)?.id ?? null;
  const tracker = character && character.cls === saved.class ? character : null;
  const build = useMemo(() => (editing ? saved : fitToCharacter(saved, tracker, data.tree)), [editing, saved, tracker?.taken, data.tree]);
  const [part, setPart] = useState('main'); // the tree page: main tree or ascendancy
  const other = !editing && followed && followed.id !== build.id;

  return html`
    ${editing ? html`
      <div class="editbar">
        <input type="text" value=${build.name} onInput=${(e) => set({ name: e.target.value })} aria-label=${t('Build\'o pavadinimas')} />
        <select value=${build.ascendancy} onChange=${(e) => set({ ascendancy: e.target.value, ascendancyPassives: [] })} aria-label="Ascendancy">
          <option value="">${t('be ascendancy')}</option>
          ${(cls?.ascendancies ?? []).map((a) => html`<option value=${a.name}>${a.name}</option>`)}
        </select>
        <span class="seg-row">${[['overview', t('Apžvalga')], ['tree', t('Pasyvų medis')], ['skills', t('Skill\'ai ir daiktai')], ['campaign', t('Kampanija')]].map(([id, label]) => html`<button class=${cx(page === id && 'is-on')} onClick=${() => setPage(id)}>${label}</button>`)}</span>
        <button class="btn btn-main" onClick=${actions.save}>${t('Išsaugoti')}</button>
        <button class="btn" onClick=${actions.cancel}>${t('Atšaukti')}</button>
      </div>` : page !== 'overview' && html`
      <header class="page-head is-tight">
        <h1>${TITLES()[page]}</h1>
        <button class="link" onClick=${() => setPage('overview')}>${build.name}</button>
        ${page === 'tree' && html`<span class="seg-row">${[['main', t('Pagrindinis medis')], ['asc', build.ascendancy || 'Ascendancy']].map(([id, label]) => html`<button class=${cx(part === id && 'is-on')} onClick=${() => setPart(id)}>${label}</button>`)}</span>`}
      </header>`}
    ${other && html`
      <div class="viewing" role="note"><span>${t('Žiūri kitą build\'ą. {0} seka „{1}".', character.name, followed.name)}</span>
        ${tracker && html`<button class="btn btn-s btn-do" onClick=${() => onFollow(build.id)}>${t('Sekti šį build\'ą')}</button>`}
        <button class="btn btn-s" onClick=${onBack}>${t('Grįžti prie savo')}</button></div>`}
    ${page === 'tree' && (part === 'main'
      ? html`<${TreeTab} build=${build} editing=${editing} set=${set} data=${data} character=${tracker} ascId=${ascId} />`
      : html`<${AscendancyTab} build=${build} editing=${editing} set=${set} data=${data} character=${tracker} />`)}
    ${page !== 'tree' && html`
      <div class="main-scroll">
        ${page === 'overview' && html`
          ${!editing && html`
            <header class="over">
              <${ClassArt} art=${data.art} cls=${build.class} ascId=${ascId} size=${780} className="scene-art" />
              <h1>${build.name}</h1>
              <p class="over-meta">${[build.class, build.ascendancy, styleName(build.style)].filter(Boolean).join(', ')}</p>
              <p class="lede">${build.summary || t('Aprašymo dar nėra.')}</p>
              <div class="scene-acts">
                ${tracker && !other && html`<span class="lib-followed">${t('{0} seka šį build\'ą', tracker.name)}</span>`}
                <button class="btn" onClick=${() => setPage('tree')}>${t('Pasyvų medis')}</button>
                <button class="btn" onClick=${() => setPage('skills')}>${t('Skill\'ai ir daiktai')}</button>
              </div>
              ${!build.tested && html`<p class="muted">${t('Žaidime dar neišbandytas. Žaidimo versija {0}.', build.gameVersion ?? '?')}</p>`}
            </header>`}
          <${Overview} build=${build} editing=${editing} set=${set} problems=${problems} />
          ${!editing && html`
            <footer class="over-foot">
              <button class="btn" onClick=${actions.edit}>${t('Redaguoti')}</button>
              <button class="btn" onClick=${actions.duplicate}>${t('Kopijuoti')}</button>
              <button class="btn btn-main" title=${t('Įrašo build\'ą į žaidimo Build Planner: medis, skill\'ai ir daiktai matysis pačiame žaidime')} onClick=${actions.toGame}>${t('Į žaidimą')}</button>
              <button class="btn" onClick=${actions.exportCode}>${t('Kopijuoti kodą')}</button>
              <button class="btn btn-danger" onClick=${actions.remove}>${t('Ištrinti')}</button>
            </footer>`}`}
        ${page === 'skills' && html`<${Stages} build=${build} editing=${editing} set=${set} data=${data} character=${tracker} />`}
        ${page === 'campaign' && html`<${CampaignTab} build=${build} editing=${editing} set=${set} data=${data} character=${tracker} />`}
      </div>`}`;
}

function Overview({ build, editing, set, problems }) {
  return html`
    ${problems.length > 0 && html`
      <ul class="problems" role="alert">
        <li><b>${t('Šis build\'as nesutampa su žaidimo duomenimis:')}</b></li>
        ${problems.map((p) => html`<li>${p}</li>`)}
      </ul>`}
    <div class="cols">
      <div>
        ${editing
          ? html`<label class="muted">${t('Trumpai, kas tai per build\'as')}</label>
                 <textarea rows="3" value=${build.summary ?? ''} onInput=${(e) => set({ summary: e.target.value })} />`
          : build.bossNote && html`<section class="sec" style=${{ marginTop: 0 }}><h2>${t('Prieš bosus')}</h2><p class="lede">${build.bossNote}</p></section>`}

        ${build.bugNote && !editing && html`<div class="bug"><b>${t('Remiasi bug\'u')}</b><p>${build.bugNote}</p></div>`}

        <section class="sec">
          <h2>${t('Kaip žaisti')}</h2>
          ${editing
            ? html`<textarea rows="7" value=${(build.playstyle ?? []).join('\n')} onInput=${(e) => set({ playstyle: lines(e.target.value) })} />
                   <p class="muted">${t('Vienas žingsnis – viena eilutė.')}</p>`
            : html`<ol class="steps">${(build.playstyle ?? []).map((s) => html`<li>${s}</li>`)}</ol>`}
        </section>

        ${(editing || build.attributeRule) && html`
          <section class="sec">
            <h2>${t('Attribute taškai')}</h2>
            ${editing
              ? html`<textarea rows="2" value=${build.attributeRule ?? ''} onInput=${(e) => set({ attributeRule: e.target.value })} />`
              : html`<p style=${{ maxWidth: '66ch' }}>${build.attributeRule}</p>`}
          </section>`}
      </div>

      <div>
        <section class="sec" style=${{ marginTop: 0 }}>
          <h2>${t('Silpnos vietos')}</h2>
          ${editing
            ? html`<textarea rows="8" value=${(build.weakPoints ?? []).join('\n')} onInput=${(e) => set({ weakPoints: lines(e.target.value) })} />
                   <p class="muted">${t('Viena eilutė – vienas punktas.')}</p>`
            : html`<ul class="plain">${(build.weakPoints ?? []).map((s) => html`<li>${s}</li>`)}</ul>`}
        </section>

        <section class="sec">
          <h2>${t('Skaičiai')}</h2>
          ${build.ratings && html`<${Scores} ratings=${build.ratings} />`}
          <dl>
            <div class="fact"><dt>${t('Pasyvų taškai')}</dt><dd>${build.passives.length}</dd></div>
            <div class="fact"><dt>${t('Ascendancy taškai')}</dt><dd>${build.ascendancyPassives.length} / 8</dd></div>
            <div class="fact"><dt>${t('Etapai')}</dt><dd>${build.stages.map((s) => `${s.fromLevel}–${s.toLevel}`).join(', ')}</dd></div>
          </dl>
        </section>

        ${(build.credits?.length > 0 || build.sourceNote) && html`
          <section class="sec">
            <h2>${t('Iš kur idėjos')}</h2>
            ${build.sourceNote && html`<p class="muted" style=${{ marginBottom: '8px', maxWidth: '62ch' }}>${build.sourceNote}</p>`}
            ${(build.credits ?? []).map((c) => html`<div class="credit"><b>${c.who}</b> <span>– ${c.what}</span><br /><a role="link" tabindex="0" onClick=${() => window.api.openLink(c.url)}>${c.url}</a></div>`)}
          </section>`}
      </div>
    </div>`;
}

/** Levels 1–100 as a ruler cut into the build's stages, with the character's level marked on it. */
function Ruler({ stages, at, onPick, level }) {
  const span = (s) => Math.max(8, s.toLevel - s.fromLevel + 1);
  return html`
    <div class="ruler">
      ${level && html`<span class="ruler-you" style=${{ left: `${markerPercent(stages, level, span)}%` }}>${t('tu – {0} lygis', level)}</span>`}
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
  const owned = new Set(character?.gems ?? []);
  const tick = (key) => window.api.patchCharacter(character.name, { gems: toggleGem(character, key).gems });
  const canTick = Boolean(character) && !editing;
  const before = new Set(i > 0 ? gemsOfStage(stages[i - 1]) : []);
  const isNew = (name) => i > 0 && !before.has(name);

  const setStage = (patch) => set({ stages: stages.map((s, n) => (n === i ? { ...s, ...patch } : s)) });
  const setSkill = (k, patch) => setStage({ skills: stage.skills.map((s, n) => (n === k ? { ...s, ...patch } : s)) });
  const setGear = (k, patch) => setStage({ gear: stage.gear.map((g, n) => (n === k ? { ...g, ...patch } : g)) });
  // Item bases are shown for the character's level while it is inside this stage, else for the level the stage starts at.
  const gearLevel = character && character.level >= stage.fromLevel && character.level <= stage.toLevel ? character.level : stage.fromLevel;

  const setTo = (value) => {
    const max = i < stages.length - 1 ? stages[i + 1].toLevel - 1 : 100;
    const to = Math.min(max, Math.max(stage.fromLevel, Number(value) || stage.fromLevel));
    set({ stages: stages.map((s, n) => (n === i ? { ...s, toLevel: to } : n === i + 1 ? { ...s, fromLevel: to + 1 } : s)) });
  };
  const split = () => {
    if (stage.toLevel === stage.fromLevel) return;
    const mid = Math.floor((stage.fromLevel + stage.toLevel) / 2);
    const first = { ...stage, toLevel: mid };
    const second = { ...structuredClone(stage), fromLevel: mid + 1, title: `${stage.title} (${t('tęsinys')})` };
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
        <div class="grow"><label>${t('Etapo pavadinimas')}</label><input type="text" value=${stage.title} onInput=${(e) => setStage({ title: e.target.value })} /></div>
        <div><label>${t('Nuo lygio')}</label><input type="number" value=${stage.fromLevel} disabled /></div>
        <div><label>${t('Iki lygio')}</label><input type="number" min=${stage.fromLevel} max="100" value=${stage.toLevel} disabled=${i === stages.length - 1} onChange=${(e) => setTo(e.target.value)} /></div>
        <button class="btn" onClick=${split} disabled=${stage.toLevel === stage.fromLevel}>${t('Padalinti į du')}</button>
        <button class="btn btn-danger" onClick=${drop} disabled=${stages.length < 2}>${t('Pašalinti etapą')}</button>
      </div>`}

    <div class="stage">
      <section class="sec">
        <h2>${t('Skill\'ai')}${canTick && html`<small>${t('spausk support\'ą, kai jį turi')}</small>`}</h2>
        ${stage.skills.length === 0 && html`<p class="muted">${t('Šiame etape skill\'ų dar nėra.')}</p>`}
        ${stage.skills.map((s, k) => html`
          <div class=${cx('skill', k === 0 && 'is-first', owned.has(gemKey(s.gem)) && 'is-have')} key=${`${i}-${k}-${s.gem}`}>
            <span class="skill-pic" tabindex="0" ...${hover('gem', { name: s.gem, level: gearLevel })}><${GemIcon} art=${data.art} gem=${gem(s.gem)} name=${s.gem} size=${k === 0 ? 76 : 48} /></span>
            <div>
            <div class="skill-head">
              <span class="skill-name">${s.gem}</span>
              ${canTick && html`<label class="own"><input type="checkbox" checked=${owned.has(gemKey(s.gem))} onChange=${() => tick(gemKey(s.gem))} />${t('turiu')}</label>`}
              ${gem(s.gem)?.spirit && html`<span class="tag">Spirit</span>`}
              ${isNew(s.gem) && html`<span class="tag tag-new">${t('nauja')}</span>`}
              ${!gem(s.gem) && html`<span class="tag tag-warn">${t('nėra žaidimo duomenyse')}</span>`}
              ${!editing && (s.fromLevel ?? gem(s.gem)?.reqLevel) > stage.fromLevel && html`<span class="muted">${t('nuo {0} lygio', s.fromLevel ?? gem(s.gem).reqLevel)}</span>`}
              ${editing && html`<span style=${{ flex: 1 }} /><button class="x" title=${t('Pašalinti skill\'ą')} onClick=${() => setStage({ skills: stage.skills.filter((_, n) => n !== k) })}>✕</button>`}
            </div>
            <div class="sups">
              ${s.supports.map((name, m) => html`
                <span class=${cx('sup', canTick && 'is-tick', owned.has(gemKey(s.gem, name)) && 'is-have')} key=${name} tabindex="0" role=${canTick ? 'checkbox' : null} aria-checked=${canTick ? owned.has(gemKey(s.gem, name)) : null}
                  onClick=${() => canTick && tick(gemKey(s.gem, name))} onKeyDown=${(e) => canTick && (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), tick(gemKey(s.gem, name)))} ...${hover('gem', { name, level: gearLevel })}>
                  <${GemIcon} art=${data.art} gem=${gem(name)} name=${name} size=${22} />${name}
                  ${isNew(name) && !isNew(s.gem) && html`<span class="tag tag-new">${t('nauja')}</span>`}
                  ${editing && html`<button class="x" title=${t('Pašalinti')} onClick=${() => setSkill(k, { supports: s.supports.filter((_, n) => n !== m) })}>✕</button>`}
                </span>`)}
              ${editing && html`<button class="btn btn-s" onClick=${() => setPicker({ kind: 'support', skillIndex: k })}>${t('+ support')}</button>`}
            </div>
            ${editing
              ? html`<div style=${{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                  <input type="text" placeholder=${t('Pastaba: kam šis skill\'as')} value=${s.note ?? ''} onInput=${(e) => setSkill(k, { note: e.target.value })} />
                  <input type="number" min="1" max="100" title=${t('Nuo kurio lygio (jei vėliau nei gem\'o reikalavimas)')} placeholder=${t('lygis')} value=${s.fromLevel ?? ''}
                    onChange=${(e) => { const v = Number(e.target.value); const { fromLevel, ...rest } = s; setStage({ skills: stage.skills.map((x, n) => (n === k ? (v ? { ...rest, fromLevel: v } : rest) : x)) }); }} />
                </div>`
              : s.note && html`<p class="skill-note">${s.note}</p>`}
            <${Power} skill=${data.skills?.[s.gem]} supports=${s.supports.map((n) => data.skills?.[n]).filter(Boolean)} />
            </div>
          </div>`)}
        ${editing && html`<button class="btn" style=${{ marginTop: '12px' }} onClick=${() => setPicker({ kind: 'skill' })}>${t('+ Skill\'as')}</button>`}
      </section>

      <section class="sec">
        <h2>${t('Daiktai')}</h2>
        ${(stage.gear ?? []).length === 0 && html`<p class="muted">${t('Daiktų patarimų šiam etapui nėra.')}</p>`}
        ${!editing && (stage.gear ?? []).some((g) => itemClassesOf(g).length) && html`
          <p class="muted" style=${{ fontSize: '13px', marginBottom: '4px' }}>${t('Bazės parinktos {0} lygiui', gearLevel)}${character && gearLevel === character.level ? ` (${character.name})` : ''}.</p>`}
        ${(stage.gear ?? []).map((g, k) => html`<${GearRow} key=${k} row=${g} first=${k === 0} editing=${editing} level=${gearLevel} art=${data.art}
          onChange=${(patch) => setGear(k, patch)} onRemove=${() => setStage({ gear: stage.gear.filter((_, n) => n !== k) })} />`)}
        ${editing && html`<button class="btn" style=${{ marginTop: '12px' }} onClick=${() => setStage({ gear: [...(stage.gear ?? []), { slot: '', want: '', note: '' }] })}>${t('+ Daiktas')}</button>`}

        ${editing
          ? html`<label class="muted" style=${{ display: 'block', marginTop: '18px' }}>${t('Etapo pastabos')}</label>
                 <textarea rows="3" value=${stage.notes ?? ''} onInput=${(e) => setStage({ notes: e.target.value })} />`
          : stage.notes && html`<p class="note-box">${stage.notes}</p>`}
      </section>
    </div>

    ${picker && html`<${GemPicker} gems=${data.gems} skills=${data.skills} forSkill=${picker.kind === 'support' ? stage.skills[picker.skillIndex].gem : null} art=${data.art} kind=${picker.kind}
      title=${picker.kind === 'skill' ? t('Pridėti skill\'ą') : `Support: ${stage.skills[picker.skillIndex].gem}`}
      taken=${picker.kind === 'skill' ? stage.skills.map((s) => s.gem) : stage.skills[picker.skillIndex].supports}
      onPick=${pickGem} onClose=${() => setPicker(null)} />`}`;
}

/** What the supports multiply the skill's damage by, from the game's numbers. Silent when they add no damage. */
function Power({ skill, supports }) {
  if (!skill?.parts || !supports.length) return null;
  const x = (opts) => comboMultiplier(skill, supports, opts);
  const [sure, best] = [x({ conditional: false }), x({})];
  const ailment = skill.ailments?.length ? x({ ailment: true }) : null;
  if (Math.abs(best - 1) < 0.02 && (!ailment || Math.abs(ailment - 1) < 0.02)) return null;
  const n = (v) => `×${v.toFixed(2)}`;
  return html`<p class="power" title=${t('Tik gem\'ų daugikliai iš žaidimo failų: be daiktų, pasyvų, crit ir penetration.')}>
    ${t('Support\'ai kartu: {0} žalos', n(sure))}${best > sure + 0.02 ? `, ${t('iki {0} įvykdžius jų sąlygas', n(best))}` : ''}${ailment && Math.abs(ailment - best) > 0.02 && ailment > 1.02 ? `. ${t('{0} žalai: {1}', skill.ailments.join(' / '), n(ailment))}` : ''}</p>`;
}

/** One line of gear advice with the game's picture of the item, and the base that fits the level. */
function GearRow({ row, first = false, editing, level, art, onChange, onRemove }) {
  const classes = itemClassesOf(row);
  const ladders = classes.map(({ cls, attr }) => ({ cls, ...baseLadder(art?.items?.[cls] ?? [], level, attr) })).filter((l) => l.now);
  const detailed = ladders.length <= 2 ? ladders.filter((l) => baseStats(l.now)) : [];
  const line = (b) => html`<b>${b.name}</b> ${t('nuo {0} lygio', b.level)}${baseStats(b) ? `: ${baseStats(b)}` : ''}${baseDps(b) ? ` (${baseDps(b)} DPS)` : ''}`;

  if (editing) {
    const known = Object.keys(art?.items ?? {});
    return html`
      <div class="gearrow">
        <div class="gear-pics">${ladders.slice(0, 1).map((l) => html`<${ItemIcon} item=${l.now} box=${56} />`)}</div>
        <div class="gear-edit">
          <div style=${{ display: 'flex', gap: '6px' }}>
            <input type="text" placeholder=${t('Vieta')} value=${row.slot} onInput=${(e) => onChange({ slot: e.target.value })} />
            <select value=${row.item ?? ''} onChange=${(e) => onChange({ item: e.target.value || undefined })} aria-label=${t('Daikto rūšis paveikslėliui')}>
              <option value="">${t('paveikslėlis pagal vietos pavadinimą')}</option>
              ${row.item && !known.includes(row.item) && html`<option value=${row.item}>${row.item}</option>`}
              ${known.map((c) => html`<option value=${c}>${c}</option>`)}
            </select>
            <button class="x" title=${t('Pašalinti')} onClick=${onRemove}>✕</button>
          </div>
          <input type="text" placeholder=${t('Ko ieškoti')} value=${row.want} onInput=${(e) => onChange({ want: e.target.value })} />
          <input type="text" placeholder=${t('Pastaba')} value=${row.note ?? ''} onInput=${(e) => onChange({ note: e.target.value })} />
        </div>
      </div>`;
  }
  return html`
    <div class=${cx('gearrow', first && 'is-first')}>
      <div class="gear-pics">
        ${ladders.length > 0
          ? ladders.slice(0, 4).map((l) => html`<span class="gear-pic" tabindex="0" ...${hover('item', { item: l.now, cls: l.cls, next: l.next, level })}><${ItemIcon} item=${l.now} box=${ladders.length > 2 ? 40 : ladders.length === 1 && l.now.h > 3 ? 104 : 64} /></span>`)
          : html`<${ItemIcon} item=${null} box=${64} />`}
      </div>
      <div>
        <div class="gear-slot">${row.slot}</div>
        <div class="gear-want">${row.want}</div>
        ${row.note && html`<div class="gear-note">${row.note}</div>`}
        ${detailed.map((l) => html`
          <dl class="ladder" key=${l.cls}>
            <div><dt>${t('Dabar')}</dt><dd>${line(l.now)}</dd></div>
            ${l.next && html`<div class="is-next"><dt>${t('Kita')}</dt><dd>${line(l.next)}</dd></div>`}
          </dl>`)}
      </div>
    </div>`;
}
