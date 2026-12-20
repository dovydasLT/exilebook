// The two tabs built around the tree chart: passives (with the ordered route beside it) and ascendancy.

import { html, useEffect, useMemo, useState, cx } from '../lib.mjs';
import { TreeCanvas } from '../tree-canvas.mjs';
import { makeGraph, resolveNode, ascendancyStart } from '../../core/treegraph.mjs';
import { togglePoint } from '../../core/planner.mjs';
import { pointBudget, routeState, stepTaken, toggleTaken } from '../../core/player.mjs';
import { t } from '../../core/i18n.mjs';
import { hover } from '../hover.mjs';
import { NodeBadge, Meter } from '../art.mjs';

const graphs = new WeakMap();
const graphOf = (tree) => {
  if (!graphs.has(tree)) graphs.set(tree, makeGraph(tree));
  return graphs.get(tree);
};

export function TreeTab({ build, editing, set, data, character, ascId = null }) {
  const { tree } = data;
  const cls = tree.classes.find((c) => c.name === build.class);
  const route = build.passives;
  const tracked = Boolean(character) && !editing;
  const real = useMemo(() => (character?.taken ?? []).filter((id) => tree.nodes[id] && !tree.nodes[id].asc), [character?.taken, tree]);
  const state = useMemo(() => routeState(route, real), [route, real]);
  const extra = useMemo(() => real.filter((id) => !route.includes(id)), [route, real]);
  const nextId = tracked ? state.next[0] ?? null : null;

  // null = what the character really has; a number = "show me the build after N points"
  const [preview, setPreview] = useState(null);
  const [focus, setFocus] = useState(null);
  const [message, setMessage] = useState(null);
  const [undo, setUndo] = useState([]);
  const previewing = !editing && (!tracked || preview !== null);
  const count = editing ? route.length : previewing ? preview ?? route.length : state.done.length;
  const takenIds = useMemo(() => (tracked && preview === null ? real : route.slice(0, count)), [tracked, preview, real, route, count]);
  const have = useMemo(() => new Set(takenIds), [takenIds]);

  useEffect(() => { setPreview(null); setUndo([]); }, [build.id, character?.name]);
  // Follow the character: when a point is taken (in the game, the app or the overlay), the tree moves to the next one.
  useEffect(() => { if (nextId) setFocus(nextId); }, [nextId]);
  const at = nextId ? route.indexOf(nextId) : -1;
  const near = at >= 0 ? route.slice(Math.max(0, at - 4), at + 9) : null;

  const nodeOf = (id, i) => {
    const n = resolveNode(tree, build.class, id);
    return { id, n: i + 1, name: String(n?.name ?? id).trim(), kind: n?.kind ?? 'small', icon: n?.icon, stats: n?.stats ?? [] };
  };
  const names = useMemo(() => route.map(nodeOf), [route, tree, build.class]);

  const edit = (id) => {
    const r = togglePoint(graphOf(tree), cls.startNode, route, id);
    setMessage(r.message);
    if (r.ids !== route) set({ passives: r.ids });
  };
  const asc = (character?.taken ?? []).filter((id) => tree.nodes[id]?.asc);
  const change = (taken) => {
    setUndo([...undo.slice(-19), character.taken ?? []]);
    setPreview(null);
    window.api.patchCharacter(character.name, { taken });
  };
  const mark = (id) => change(toggleTaken(character, id));
  const back = () => { window.api.patchCharacter(character.name, { taken: undo.at(-1) }); setUndo(undo.slice(0, -1)); };
  const reread = async () => {
    setUndo([...undo.slice(-19), character.taken ?? []]);
    setPreview(null);
    const ok = await window.api.rereadCharacter(character.name);
    setMessage(ok ? null : t('Žurnale apie šį veikėją nieko nėra.'));
  };
  const budget = character ? pointBudget(character, data.campaign) : 0;
  const free = budget - real.length;

  const row = (n, done, next) => html`
    <div class="rrow" key=${n.id}>
      <button class=${cx('rnode', (n.kind === 'notable' || n.kind === 'keystone') && 'is-big', done && 'is-done', next && 'is-next')}
        onClick=${() => setFocus(n.id)} ...${hover('node', { node: n, state: done ? 'done' : next ? 'next' : 'todo' })}>
        <span class="num">${route.includes(n.id) ? n.n : '–'}</span>
        <span class="rnode-pic"><${NodeBadge} art=${data.art} node=${n} state=${done ? 'done' : next ? 'next' : 'todo'} size=${n.kind === 'notable' || n.kind === 'keystone' ? 32 : 24} /></span>
        <span>${n.name}${next ? ` – ${t('kitas')}` : ''}</span>
      </button>
      ${tracked && preview === null && html`<input type="checkbox" checked=${done} onChange=${() => mark(n.id)} aria-label=${t('{0} – paimta', n.name)} />`}
    </div>`;

  return html`
    <div class="treetab">
      <${TreeCanvas} tree=${tree} className=${build.class} startNode=${cls.startNode} route=${route} takenIds=${takenIds}
        nextId=${preview === null ? nextId : null} focusId=${focus} onPick=${editing ? edit : tracked ? mark : null}
        pickHint=${editing ? t('Spausk tašką – pridėti arba nuimti.') : t('Spausk tašką – pažymėti paimtu arba nuimti.')}
        art=${data.art} ascId=${ascId} nearIds=${near} />
      <aside class="route">
        <div class="route-top">
          <div class="route-count">${count}<small>${t('iš {0} build\'o taškų', route.length)}</small></div>
          <${Meter} done=${count} total=${route.length} />
          ${tracked && preview === null && html`
            <p class="route-note">${t('{0}: paimta {1} iš {2} turimų taškų.', character.name, real.length, budget)}${free > 0 ? ` ${t('Nepanaudota arba nematyta žurnale: {0}.', free)}` : ''}</p>
            <div class="route-acts">
              <button class="btn btn-s" disabled=${!state.done.length} onClick=${() => change(stepTaken(character, route, -1))}>${t('Atgal')}</button>
              <button class="btn btn-s btn-do" disabled=${!state.next.length} onClick=${() => change(stepTaken(character, route, 1))}>${t('Paėmiau kitą')}</button>
              <button class="btn btn-s" disabled=${!undo.length} onClick=${back}>${t('Atšaukti pakeitimą')}</button>
              <button class="btn btn-s" title=${t('Išmeta rankinius pataisymus ir taškus vėl paima iš žaidimo žurnalo')} onClick=${reread}>${t('Atkurti iš žurnalo')}</button>
              ${free > 0 && html`<button class="btn btn-s" title=${t('Jei ėjai tiksliai pagal build\'ą, bet žurnale to nebėra')} onClick=${() => change([...asc, ...route.slice(0, budget)])}>${t('Pažymėti pagal lygį')}</button>`}
            </div>`}
          ${!editing && route.length > 0 && html`
            <input type="range" min="0" max=${route.length} value=${count} onInput=${(e) => setPreview(Number(e.target.value))} aria-label=${t('Kiek taškų rodyti')} />
            <div class="route-acts" style=${{ marginTop: 0 }}>
              ${tracked && preview !== null && html`<button class="btn btn-s btn-do" onClick=${() => setPreview(null)}>${t('Grįžti prie {0}', character.name)}</button>`}
              ${count < route.length && html`<button class="btn btn-s" onClick=${() => setPreview(route.length)}>${t('Visas build\'as')}</button>`}
            </div>
            ${previewing && tracked && html`<p class="route-note">${t('Tai tik peržiūra – veikėjo taškų ji nekeičia.')}</p>`}`}
          ${editing && html`<p class="route-note">${t('Spausk tašką medyje: programa pati paims visus taškus pakeliui.')}</p>`}
        </div>
        ${message && html`<p class="route-msg" role="status">${message}</p>`}
        <div class="route-list">
          ${route.length === 0 && html`<p class="empty">${t('Taškų dar nėra.')}${editing ? '' : ` ${t('Spausk „Redaguoti" ir rinkis juos medyje.')}`}</p>`}
          ${tracked && preview === null && extra.length > 0 && html`
            <div class="route-extra">
              <h3>${t('Paimta ne pagal build\'ą: {0}', extra.length)}</h3>
              ${extra.map((id, i) => row(nodeOf(id, i), true, false))}
              <p class="route-note" style=${{ padding: '0 8px' }}>${t('Grąžinsi pas The Hooded One mieste už auksą. Žurnale tai pasimatys, ir sąrašas susitvarkys pats.')}</p>
            </div>`}
          ${names.map((n) => row(n, have.has(n.id), preview === null && n.id === nextId))}
        </div>
      </aside>
    </div>`;
}

export function AscendancyTab({ build, editing, set, data, character = null }) {
  const { tree } = data;
  const [message, setMessage] = useState(null);
  const asc = build.ascendancy ? ascendancyStart(tree, build.class, build.ascendancy) : null;
  const steps = build.ascendancySteps ?? [];
  const setStep = (i, patch) => set({ ascendancySteps: steps.map((s, n) => (n === i ? { ...s, ...patch } : s)) });

  if (!asc) {
    return html`<div class="blank"><h1>${t('Ascendancy nepasirinkta')}</h1>
      <p class="muted">${editing ? t('Pasirink ją viršuje, šalia klasės pavadinimo.') : t('Spausk „Redaguoti" ir pasirink ją viršuje, šalia klasės pavadinimo.')}</p></div>`;
  }
  const route = build.ascendancyPassives;
  // Each finished trial gives two points; without a character the whole plan is shown as taken.
  const taken = character && !editing ? Math.min(route.length, (character.ascDone ?? 0) * 2) : route.length;
  const logged = (character?.taken ?? []).filter((id) => tree.nodes[id]?.asc === asc.id);
  const takenIds = !editing && logged.length ? logged : route.slice(0, taken);
  const pick = (id) => {
    if (tree.nodes[id]?.option) { setMessage(t('Tai pasirinkimas notable viduje. Įrašyk jį žingsnių sąraše dešinėje.')); return; }
    const r = togglePoint(graphOf(tree), asc.startNode, route, id, 8);
    setMessage(r.message);
    if (r.ids !== route) set({ ascendancyPassives: r.ids });
  };

  return html`
    <div class="treetab">
      <${TreeCanvas} key=${asc.id} tree=${tree} className=${build.class} island=${asc.id} startNode=${asc.startNode}
        route=${route} takenIds=${takenIds} onPick=${editing ? pick : null} pickHint=${t('Spausk tašką – pridėti arba nuimti.')} art=${data.art} />
      <aside class="route">
        <div class="route-top">
          <div class="route-count">${takenIds.length}<small>${t('iš {0} taškų', Math.max(8, route.length))}${character && !editing ? `, ${character.name}` : ''}</small></div>
          <${Meter} done=${takenIds.length} total=${Math.max(8, route.length)} />
          <p class="muted" style=${{ marginTop: '6px', fontSize: '13px' }}>${t('Kiekvienas bandymas duoda 2 taškus: mažą ir notable.')}</p>
        </div>
        ${message && html`<p class="route-msg" role="status">${message}</p>`}
        <div class="asc-steps">
          ${steps.length === 0 && !editing && html`<p class="muted" style=${{ paddingTop: '12px' }}>${t('Žingsnių aprašymo nėra.')}</p>`}
          ${steps.map((s, i) => html`
            <div class="asc-step" key=${i}>
              ${editing
                ? html`<div style=${{ display: 'flex', gap: '6px' }}>
                         <input type="text" placeholder="Notable" value=${s.node} onInput=${(e) => setStep(i, { node: e.target.value })} />
                         <button class="x" title=${t('Pašalinti')} onClick=${() => set({ ascendancySteps: steps.filter((_, n) => n !== i) })}>✕</button>
                       </div>
                       <input type="text" placeholder=${t('Pasirinkimas jo viduje (jei yra)')} value=${s.choice ?? ''} onInput=${(e) => setStep(i, { choice: e.target.value })} />
                       <input type="text" placeholder=${t('Kada')} value=${s.when ?? ''} onInput=${(e) => setStep(i, { when: e.target.value })} />
                       <textarea rows="2" placeholder=${t('Kodėl')} value=${s.why ?? ''} onInput=${(e) => setStep(i, { why: e.target.value })} />`
                : html`<h3>${character && html`<input type="checkbox" checked=${i < (character.ascDone ?? 0)} onChange=${() => window.api.patchCharacter(character.name, { ascDone: i < (character.ascDone ?? 0) ? i : i + 1 })} aria-label=${t('{0} – paimta', s.node)} />`} ${s.node}</h3>
                       ${s.choice && html`<p>${t('Rinkis')}: <b>${s.choice}</b></p>`}
                       ${s.when && html`<p class="muted">${s.when}</p>`}
                       ${s.why && html`<p>${s.why}</p>`}`}
            </div>`)}
          ${editing && html`<button class="btn" style=${{ marginTop: '10px' }} onClick=${() => set({ ascendancySteps: [...steps, { node: '', choice: '', when: '', why: '' }] })}>${t('+ Žingsnis')}</button>`}
        </div>
      </aside>
    </div>`;
}
