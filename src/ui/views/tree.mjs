// The two tabs built around the tree chart: passives (with the ordered route beside it) and ascendancy.

import { html, useEffect, useMemo, useState, cx } from '../lib.mjs';
import { TreeCanvas } from '../tree-canvas.mjs';
import { makeGraph, resolveNode, ascendancyStart } from '../../core/treegraph.mjs';
import { togglePoint } from '../../core/planner.mjs';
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
  const mine = character ? Math.min(character.passiveIndex, route.length) : null;
  const [shown, setShown] = useState(mine ?? route.length);
  const [focus, setFocus] = useState(null);
  const [message, setMessage] = useState(null);
  const count = editing ? route.length : Math.min(shown, route.length);

  useEffect(() => { if (mine !== null && !editing) setShown(mine); }, [mine, build.id]);
  // Follow the character: when a point is taken (in the app, the overlay or with the hotkey), the tree moves to the next one.
  useEffect(() => { if (mine !== null && !editing && route[mine]) setFocus(route[mine]); }, [mine]);
  const near = mine !== null && !editing && route.length ? route.slice(Math.max(0, mine - 4), mine + 9) : null;

  const names = useMemo(() => route.map((id) => {
    const n = resolveNode(tree, build.class, id);
    return { id, name: String(n?.name ?? id).trim(), kind: n?.kind ?? 'small', icon: n?.icon };
  }), [route, tree, build.class]);

  const pick = (id) => {
    const r = togglePoint(graphOf(tree), cls.startNode, route, id);
    setMessage(r.message);
    if (r.ids !== route) set({ passives: r.ids });
  };

  return html`
    <div class="treetab">
      <${TreeCanvas} tree=${tree} className=${build.class} startNode=${cls.startNode} route=${route} takenCount=${count}
        nextId=${!editing && mine !== null ? route[mine] ?? null : null} focusId=${focus} onPick=${editing ? pick : null} art=${data.art} ascId=${ascId} nearIds=${near} />
      <aside class="route">
        <div class="route-top">
          <div class="route-count">${count}<small>iš ${route.length} taškų</small></div>
          <${Meter} done=${count} total=${route.length} />
          ${!editing && route.length > 0 && html`
            <input type="range" min="0" max=${route.length} value=${count} onInput=${(e) => setShown(Number(e.target.value))} aria-label="Kiek taškų rodyti" />
            <div style=${{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              ${mine !== null && html`<button class="btn btn-s" onClick=${() => setShown(mine)}>Mano veikėjas (${mine})</button>`}
              <button class="btn btn-s" onClick=${() => setShown(route.length)}>Visas build'as</button>
            </div>`}
          ${editing && html`<p class="muted" style=${{ marginTop: '6px', fontSize: '13px' }}>Spausk tašką medyje: programa pati paims visus taškus pakeliui.</p>`}
        </div>
        ${message && html`<p class="route-msg" role="status">${message}</p>`}
        <div class="route-list">
          ${route.length === 0 && html`<p class="empty">Taškų dar nėra.${editing ? '' : ' Spausk „Redaguoti" ir rinkis juos medyje.'}</p>`}
          ${names.map((n, i) => html`
            <button key=${n.id} class=${cx('rnode', (n.kind === 'notable' || n.kind === 'keystone') && 'is-big', i < count && 'is-done', !editing && i === mine && 'is-next')}
              onClick=${() => setFocus(n.id)} title="Rodyti medyje">
              <span class="num">${i + 1}</span>
              <span class="rnode-pic"><${NodeBadge} art=${data.art} node=${n} state=${i < count ? 'done' : !editing && i === mine ? 'next' : 'todo'} size=${n.kind === 'notable' || n.kind === 'keystone' ? 32 : 24} /></span>
              <span>${n.name}${!editing && i === mine ? ' – kitas' : ''}</span>
            </button>`)}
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
    return html`<div class="blank"><h1>Ascendancy nepasirinkta</h1>
      <p class="muted">${editing ? 'Pasirink ją viršuje, šalia klasės pavadinimo.' : 'Spausk „Redaguoti" ir pasirink ją viršuje, šalia klasės pavadinimo.'}</p></div>`;
  }
  const route = build.ascendancyPassives;
  // Each finished trial gives two points; without a character the whole plan is shown as taken.
  const taken = character && !editing ? Math.min(route.length, (character.ascDone ?? 0) * 2) : route.length;
  const pick = (id) => {
    if (tree.nodes[id]?.option) { setMessage('Tai pasirinkimas notable viduje. Įrašyk jį žingsnių sąraše dešinėje.'); return; }
    const r = togglePoint(graphOf(tree), asc.startNode, route, id, 8);
    setMessage(r.message);
    if (r.ids !== route) set({ ascendancyPassives: r.ids });
  };

  return html`
    <div class="treetab">
      <${TreeCanvas} key=${asc.id} tree=${tree} className=${build.class} island=${asc.id} startNode=${asc.startNode}
        route=${route} takenCount=${taken} onPick=${editing ? pick : null} art=${data.art} />
      <aside class="route">
        <div class="route-top">
          <div class="route-count">${taken}<small>iš ${Math.max(8, route.length)} taškų${character && !editing ? `, ${character.name}` : ''}</small></div>
          <${Meter} done=${taken} total=${Math.max(8, route.length)} />
          <p class="muted" style=${{ marginTop: '6px', fontSize: '13px' }}>Kiekvienas bandymas duoda 2 taškus: mažą ir notable.</p>
        </div>
        ${message && html`<p class="route-msg" role="status">${message}</p>`}
        <div class="asc-steps">
          ${steps.length === 0 && !editing && html`<p class="muted" style=${{ paddingTop: '12px' }}>Žingsnių aprašymo nėra.</p>`}
          ${steps.map((s, i) => html`
            <div class="asc-step" key=${i}>
              ${editing
                ? html`<div style=${{ display: 'flex', gap: '6px' }}>
                         <input type="text" placeholder="Notable" value=${s.node} onInput=${(e) => setStep(i, { node: e.target.value })} />
                         <button class="x" title="Pašalinti" onClick=${() => set({ ascendancySteps: steps.filter((_, n) => n !== i) })}>✕</button>
                       </div>
                       <input type="text" placeholder="Pasirinkimas jo viduje (jei yra)" value=${s.choice ?? ''} onInput=${(e) => setStep(i, { choice: e.target.value })} />
                       <input type="text" placeholder="Kada" value=${s.when ?? ''} onInput=${(e) => setStep(i, { when: e.target.value })} />
                       <textarea rows="2" placeholder="Kodėl" value=${s.why ?? ''} onInput=${(e) => setStep(i, { why: e.target.value })} />`
                : html`<h3><span class="num" style=${{ color: 'var(--gilt)' }}>${i + 1}.</span> ${s.node}</h3>
                       ${s.choice && html`<p>Rinkis: <b>${s.choice}</b></p>`}
                       ${s.when && html`<p class="muted">${s.when}</p>`}
                       ${s.why && html`<p>${s.why}</p>`}`}
            </div>`)}
          ${editing && html`<button class="btn" style=${{ marginTop: '10px' }} onClick=${() => set({ ascendancySteps: [...steps, { node: '', choice: '', when: '', why: '' }] })}>+ Žingsnis</button>`}
        </div>
      </aside>
    </div>`;
}
