// The passive tree as the game draws it – its own icons, frames and class painting – that you can pan and zoom,
// with the build's route on top: gold is taken, green is still to take.

import { t } from '../core/i18n.mjs';
import { html, useEffect, useMemo, useRef, useState, kindName } from './lib.mjs';
import { resolveNode } from '../core/treegraph.mjs';
import { ASSETS, NodeBadge, nodeSprites } from './art.mjs';

// Size of a node in tree units when the game art is missing; with art, the frame sprite decides.
const RADIUS = { small: 40, attribute: 40, notable: 62, keystone: 90, jewel: 62, start: 96, ascStart: 45 };
const SPRITE_FROM_PX = 6; // below this on-screen radius a node is a plain dot
const INK = {
  idleEdge: '#33312d', idleNode: '#4a4740', idleNotable: '#7d776b',
  taken: '#d2aa55', route: '#5ec4ae', routeDim: '#2f6b5f', bone: '#ece7db', stone: '#101113', ash: '#8b9099', rust: '#d8674f',
};

// Sprite sheets are loaded once and shared by every canvas.
const sheets = new Map();
function loadSheet(file, onReady) {
  let entry = sheets.get(file);
  if (!entry) {
    entry = { img: new Image(), ready: false, waiting: new Set() };
    entry.img.onload = () => { entry.ready = true; for (const w of entry.waiting) w(); entry.waiting.clear(); };
    entry.img.src = `${ASSETS}${file}`;
    sheets.set(file, entry);
  }
  if (!entry.ready) entry.waiting.add(onReady);
  return () => entry.waiting.delete(onReady);
}
const sheet = (file) => (sheets.get(file)?.ready ? sheets.get(file).img : null);

/**
 * @param {object} p
 * @param {any} p.tree
 * @param {string} p.className
 * @param {string|null} p.island  ascendancy id, or null for the main tree
 * @param {string} p.startNode
 * @param {string[]} p.route      every node of the build, in order
 * @param {string[]} p.takenIds   points shown as taken; those outside the route are ringed in rust
 * @param {string|null} [p.nextId] the character's next point
 * @param {string|null} [p.focusId] centre on this node when it changes
 * @param {(id: string) => void} [p.onPick]
 * @param {any} [p.art]           data.art; without it the tree is drawn as plain shapes
 * @param {string|null} [p.ascId] ascendancy whose painting sits in the middle of the main tree
 * @param {string[]|null} [p.nearIds] the part of the route the character is at; shown first instead of the whole route
 */
export function TreeCanvas({ tree, className, island = null, startNode, route, takenIds, nextId = null, focusId = null, onPick, pickHint = '', art = null, ascId = null, nearIds = null }) {
  const treeArt = art?.tree ?? null;
  const classArt = treeArt?.classArt?.[className] ?? null;
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const view = useRef({ k: 0.05, tx: 0, ty: 0, fitted: false });
  const drag = useRef(null);
  const [hover, setHover] = useState(null);
  const [tick, setTick] = useState(0);
  const redraw = () => setTick((t) => t + 1);

  const scene = useMemo(() => {
    const nodes = Object.values(tree.nodes)
      .filter((n) => (n.asc ?? null) === island)
      .map((n) => {
        const seen = resolveNode(tree, className, n.id);
        const node = { id: n.id, x: n.x, y: n.y, kind: seen.kind, name: String(seen.name ?? '').trim(), stats: seen.stats ?? [], option: Boolean(n.option), icon: seen.icon, asc: n.asc ?? null, r: RADIUS[seen.kind] ?? 40 };
        if (treeArt && node.kind !== 'start') {
          node.sprites = { done: nodeSprites(treeArt, node, 'done'), next: nodeSprites(treeArt, node, 'next'), todo: nodeSprites(treeArt, node, 'todo') };
          if (node.sprites.todo.frame) node.r = node.sprites.todo.frame[2] * 0.82; // frame sprites are drawn at twice their pixel size
        }
        return node;
      });
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const edges = [];
    const done = new Set();
    for (const n of Object.values(tree.nodes)) {
      if (!byId.has(n.id)) continue;
      for (const to of n.out) {
        if (!byId.has(to)) continue;
        const key = n.id < to ? `${n.id}-${to}` : `${to}-${n.id}`;
        if (done.has(key)) continue;
        done.add(key);
        edges.push({ a: byId.get(n.id), b: byId.get(to), arc: n.arcs?.[to] ?? null });
      }
    }
    return { nodes, byId, edges };
  }, [tree, className, island, treeArt]);

  // Pictures arrive after the first draw; draw again when each one is ready.
  useEffect(() => {
    if (!treeArt) return undefined;
    const files = ['tree/skills.webp', 'tree/skills-disabled.webp', 'tree/frame.webp', 'tree/group-background.webp', classArt?.file].filter(Boolean);
    const stops = files.map((f) => loadSheet(f, redraw));
    return () => stops.forEach((stop) => stop());
  }, [treeArt, classArt]);

  const order = useMemo(() => new Map(route.map((id, i) => [id, i + 1])), [route]);
  const taken = useMemo(() => new Set([startNode, ...takenIds]), [takenIds, startNode]);
  const onRoute = useMemo(() => new Set([startNode, ...route]), [route, startNode]);

  const fit = (ids) => {
    const c = canvasRef.current;
    if (!c) return;
    const pts = (ids?.length ? ids.map((id) => scene.byId.get(id)).filter(Boolean) : scene.nodes);
    if (!pts.length) return;
    const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const w = c.clientWidth, hgt = c.clientHeight, pad = 260;
    const k = Math.min(w / (maxX - minX + pad * 2), hgt / (maxY - minY + pad * 2), 0.6);
    view.current = { k, tx: w / 2 - ((minX + maxX) / 2) * k, ty: hgt / 2 - ((minY + maxY) / 2) * k, fitted: true };
    redraw();
  };

  // First sizing: show the route if there is one, else everything.
  useEffect(() => {
    view.current.fitted = false;
    const id = requestAnimationFrame(() => fit(nearIds?.length ? nearIds : route.length && !island ? [startNode, ...route] : null));
    return () => cancelAnimationFrame(id);
  }, [scene]);

  useEffect(() => {
    const n = focusId && scene.byId.get(focusId);
    const c = canvasRef.current;
    if (!n || !c) return;
    const k = Math.max(view.current.k, 0.3);
    view.current = { ...view.current, k, tx: c.clientWidth / 2 - n.x * k, ty: c.clientHeight / 2 - n.y * k };
    redraw();
  }, [focusId]);

  useEffect(() => {
    const ro = new ResizeObserver(() => (view.current.fitted ? redraw() : fit(nearIds?.length ? nearIds : route.length && !island ? [startNode, ...route] : null)));
    ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, [scene]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const dpr = window.devicePixelRatio || 1;
    const w = c.clientWidth, hgt = c.clientHeight;
    if (!w || !hgt) return;
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(hgt * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(hgt * dpr); }
    const ctx = c.getContext('2d');
    const { k, tx, ty } = view.current;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, hgt);
    ctx.save();
    ctx.translate(tx, ty);
    ctx.scale(k, k);

    const px = (n) => n / k; // a length in screen pixels, expressed in tree units

    // The class painting: in the middle of the main tree, or faint behind an ascendancy.
    const painting = classArt && sheet(classArt.file);
    if (painting) {
      const r = classArt.asc[island ?? ascId] ?? classArt.base;
      if (island) {
        const xs = scene.nodes.map((n) => n.x), ys = scene.nodes.map((n) => n.y);
        const cx0 = (Math.min(...xs) + Math.max(...xs)) / 2, cy0 = (Math.min(...ys) + Math.max(...ys)) / 2;
        const size = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) * 1.5;
        ctx.globalAlpha = 0.32;
        ctx.drawImage(painting, r[0], r[1], r[2], r[3], cx0 - size / 2, cy0 - size / 2, size, size);
        ctx.globalAlpha = 1;
      } else {
        ctx.drawImage(painting, r[0], r[1], r[2], r[3], -r[2], -r[3], r[2] * 2, r[3] * 2);
        const ring = sheet('tree/group-background.webp');
        const rr = treeArt.ring.MainCircle;
        if (ring && rr) ctx.drawImage(ring, rr[0], rr[1], rr[2], rr[3], -rr[2], -rr[3], rr[2] * 2, rr[3] * 2);
      }
    }
    const trace = (e) => {
      if (e.arc) {
        const r = Math.hypot(e.a.x - e.arc.cx, e.a.y - e.arc.cy);
        const a1 = Math.atan2(e.a.y - e.arc.cy, e.a.x - e.arc.cx);
        const a2 = Math.atan2(e.b.y - e.arc.cy, e.b.x - e.arc.cx);
        let d = a2 - a1;
        while (d > Math.PI) d -= Math.PI * 2;
        while (d < -Math.PI) d += Math.PI * 2;
        ctx.moveTo(e.a.x, e.a.y);
        ctx.arc(e.arc.cx, e.arc.cy, r, a1, a2, d < 0);
      } else {
        ctx.moveTo(e.a.x, e.a.y);
        ctx.lineTo(e.b.x, e.b.y);
      }
    };
    const stroke = (edges, colour, width, dash) => {
      ctx.beginPath();
      for (const e of edges) trace(e);
      ctx.strokeStyle = colour;
      ctx.lineWidth = Math.max(px(width), width * 4);
      ctx.setLineDash(dash ? [px(5), px(4)] : []);
      ctx.stroke();
      ctx.setLineDash([]);
    };
    const idle = [], planned = [], walked = [];
    for (const e of scene.edges) {
      if (e.a.option || e.b.option) idle.push(e);
      else if (taken.has(e.a.id) && taken.has(e.b.id)) walked.push(e);
      else if (onRoute.has(e.a.id) && onRoute.has(e.b.id)) planned.push(e);
      else idle.push(e);
    }
    stroke(idle, INK.idleEdge, 1);
    stroke(planned, INK.route, 2, true);
    stroke(walked, INK.taken, 2.5);

    const shape = (n, r) => {
      if (n.kind === 'keystone') {
        ctx.moveTo(n.x, n.y - r * 1.2); ctx.lineTo(n.x + r * 1.2, n.y); ctx.lineTo(n.x, n.y + r * 1.2); ctx.lineTo(n.x - r * 1.2, n.y); ctx.closePath();
      } else if (n.kind === 'jewel') {
        ctx.rect(n.x - r * 0.8, n.y - r * 0.8, r * 1.6, r * 1.6);
      } else {
        ctx.moveTo(n.x + r, n.y); ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      }
    };
    const minR = px(1.6);
    const fill = (list, fillColour, strokeColour, strokePx = 1.5) => {
      ctx.beginPath();
      for (const n of list) shape(n, Math.max(n.r, minR));
      if (fillColour) { ctx.fillStyle = fillColour; ctx.fill(); }
      if (strokeColour) { ctx.strokeStyle = strokeColour; ctx.lineWidth = px(strokePx); ctx.stroke(); }
    };
    // Zoomed in, a node is the game's icon in its frame; zoomed out it is a dot, so the whole tree stays readable.
    const on = sheet('tree/skills.webp'), off = sheet('tree/skills-disabled.webp'), frames = sheet('tree/frame.webp');
    const asSprite = (n) => Boolean(n.sprites && frames && n.r * k >= SPRITE_FROM_PX);
    const seen = (n) => { const sx = n.x * k + tx, sy = n.y * k + ty, m = n.r * k + 8; return sx > -m && sx < w + m && sy > -m && sy < hgt + m; };
    const stateOf = (n) => (taken.has(n.id) ? 'done' : onRoute.has(n.id) ? 'next' : 'todo');
    const g = { idleSmall: [], idleBig: [], planSmall: [], planBig: [], takenSmall: [], takenBig: [], starts: [], sprites: [] };
    for (const n of scene.nodes) {
      if (!seen(n)) continue;
      const big = n.kind === 'notable' || n.kind === 'keystone' || n.kind === 'jewel';
      if (n.kind === 'start') { if (!painting) g.starts.push(n); }
      else if (asSprite(n)) g.sprites.push(n);
      else if (n.kind === 'ascStart') g.starts.push(n);
      else if (taken.has(n.id)) (big ? g.takenBig : g.takenSmall).push(n);
      else if (onRoute.has(n.id)) (big ? g.planBig : g.planSmall).push(n);
      else (big ? g.idleBig : g.idleSmall).push(n);
    }
    fill(g.idleSmall, INK.idleNode, null);
    fill(g.idleBig, INK.stone, INK.idleNotable);
    fill(g.planSmall, INK.stone, INK.route);
    fill(g.planBig, INK.stone, INK.route, 2.5);
    fill(g.takenSmall, INK.taken, null);
    fill(g.takenBig, INK.bone, INK.taken, 3);
    fill(g.starts.filter((n) => n.id !== startNode), INK.stone, INK.idleNode);
    fill(g.starts.filter((n) => n.id === startNode), INK.taken, INK.bone, 2);
    for (const n of g.sprites) {
      const state = n.kind === 'ascStart' ? 'done' : stateOf(n);
      const { frame, icon } = n.sprites[state];
      const pic = state === 'todo' ? off : on;
      if (icon && pic) {
        const iw = icon.fit * 2, ih = iw * (icon.h / icon.w);
        ctx.drawImage(pic, icon.x, icon.y, icon.w, icon.h, n.x - iw / 2, n.y - ih / 2, iw, ih);
      } else if (frame) {
        ctx.beginPath(); ctx.arc(n.x, n.y, frame[2] * 0.6, 0, Math.PI * 2); ctx.fillStyle = '#0b0b0c'; ctx.fill();
      }
      if (frame) ctx.drawImage(frames, frame[0], frame[1], frame[2], frame[3], n.x - frame[2], n.y - frame[3], frame[2] * 2, frame[3] * 2);
    }

    const ring = (id, colour, extra) => {
      const n = scene.byId.get(id);
      if (!n) return;
      ctx.beginPath();
      ctx.arc(n.x, n.y, Math.max(n.r, minR) + px(extra), 0, Math.PI * 2);
      ctx.strokeStyle = colour;
      ctx.lineWidth = px(2);
      ctx.stroke();
    };
    for (const id of takenIds) if (!onRoute.has(id)) ring(id, INK.rust, 2);
    if (nextId) { ring(nextId, INK.route, 4); ring(nextId, 'rgba(94, 196, 174, 0.35)', 9); }
    if (hover) ring(hover.id, INK.bone, 3);
    ctx.restore();

    // Text is drawn in screen space so it stays crisp at any zoom.
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const inView = (n) => { const sx = n.x * k + tx, sy = n.y * k + ty; return sx > -80 && sx < w + 80 && sy > -40 && sy < hgt + 40; };
    const labels = [];
    for (const n of scene.nodes) {
      if (!inView(n)) continue;
      const sx = n.x * k + tx, sy = n.y * k + ty, sr = n.r * k;
      const num = order.get(n.id);
      if (num && sr >= 9) {
        // The route number sits on the node's shoulder, so the icon stays visible.
        const done = taken.has(n.id);
        const br = Math.min(11, Math.max(7.5, sr * 0.42));
        const bx = sx + sr * 0.74, by = sy - sr * 0.74;
        ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fillStyle = done ? INK.taken : INK.stone; ctx.fill();
        ctx.lineWidth = 1.2; ctx.strokeStyle = done ? INK.taken : INK.route; ctx.stroke();
        ctx.font = `600 ${Math.round(br * 1.15)}px Bahnschrift, "Segoe UI", sans-serif`;
        ctx.fillStyle = done ? INK.stone : INK.route;
        ctx.fillText(String(num), bx, by + 0.5);
      }
      const big = n.kind === 'notable' || n.kind === 'keystone';
      const label = (big && (k > 0.26 || (onRoute.has(n.id) && k > 0.1))) || (n.kind === 'start' && !classArt && k > 0.03);
      const text = n.kind === 'start' ? (n.id === startNode ? className : '') : n.name;
      if (label && text) labels.push({ text, x: sx, y: sy + sr + 11, strong: onRoute.has(n.id) || n.kind === 'start' });
    }
    // Route labels first; a label that would sit on top of one already drawn is left out.
    const placed = [];
    for (const l of labels.sort((a, b) => Number(b.strong) - Number(a.strong))) {
      ctx.font = `${l.strong ? 600 : 400} 11.5px "Segoe UI", sans-serif`;
      const half = ctx.measureText(l.text).width / 2 + 4;
      if (placed.some((p) => Math.abs(p.x - l.x) < p.half + half && Math.abs(p.y - l.y) < 15)) continue;
      placed.push({ x: l.x, y: l.y, half });
      ctx.fillStyle = l.strong ? INK.bone : INK.ash;
      ctx.lineWidth = 3; ctx.strokeStyle = INK.stone; ctx.strokeText(l.text, l.x, l.y);
      ctx.fillText(l.text, l.x, l.y);
    }
  }, [tick, scene, order, taken, onRoute, nextId, hover, classArt, ascId]);

  const nodeAt = (ev) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const { k, tx, ty } = view.current;
    const wx = (ev.clientX - rect.left - tx) / k, wy = (ev.clientY - rect.top - ty) / k;
    let best = null, bestD = Infinity;
    for (const n of scene.nodes) {
      if (n.kind === 'start') continue;
      const d = Math.hypot(n.x - wx, n.y - wy) - Math.max(n.r, 7 / k);
      if (d < bestD) { bestD = d; best = n; }
    }
    return bestD <= 0 && best ? { node: best, x: ev.clientX - rect.left, y: ev.clientY - rect.top } : null;
  };

  const onWheel = (ev) => {
    ev.preventDefault();
    const rect = canvasRef.current.getBoundingClientRect();
    const mx = ev.clientX - rect.left, my = ev.clientY - rect.top;
    const v = view.current;
    const k = Math.min(0.9, Math.max(0.02, v.k * Math.exp(-ev.deltaY * 0.0015)));
    view.current = { ...v, k, tx: mx - ((mx - v.tx) / v.k) * k, ty: my - ((my - v.ty) / v.k) * k };
    redraw();
  };
  const onDown = (ev) => {
    drag.current = { x: ev.clientX, y: ev.clientY, tx: view.current.tx, ty: view.current.ty, moved: false };
    try { ev.currentTarget.setPointerCapture(ev.pointerId); } catch { /* pointer already gone */ }
  };
  const onMove = (ev) => {
    const d = drag.current;
    if (d) {
      const dx = ev.clientX - d.x, dy = ev.clientY - d.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) d.moved = true;
      if (d.moved) { view.current = { ...view.current, tx: d.tx + dx, ty: d.ty + dy }; setHover(null); redraw(); }
      return;
    }
    const hit = nodeAt(ev);
    setHover((h) => (hit?.node.id === h?.id && hit ? { ...h, x: hit.x, y: hit.y } : hit ? { id: hit.node.id, x: hit.x, y: hit.y } : null));
  };
  const onUp = (ev) => {
    const d = drag.current;
    drag.current = null;
    if (d && !d.moved && onPick) { const hit = nodeAt(ev); if (hit && hit.node.kind !== 'start' && hit.node.kind !== 'ascStart') onPick(hit.node.id); }
  };

  const tip = hover && scene.byId.get(hover.id);
  const tipNum = tip && order.get(tip.id);
  const wrapW = wrapRef.current?.clientWidth ?? 800;

  return html`
    <div class="tree" ref=${wrapRef}>
      <canvas ref=${canvasRef} class=${onPick ? 'tree-canvas is-editable' : 'tree-canvas'}
        onWheel=${onWheel} onPointerDown=${onDown} onPointerMove=${onMove} onPointerUp=${onUp} onPointerLeave=${() => !drag.current && setHover(null)} />
      <div class="tree-tools">
        ${nearIds?.length > 0 && html`<button class="btn btn-quiet" onClick=${() => fit(nearIds)}>${t('Kur aš dabar')}</button>`}
        ${route.length > 0 && html`<button class="btn btn-quiet" onClick=${() => fit([startNode, ...route])}>${t('Visas kelias')}</button>`}
        <button class="btn btn-quiet" onClick=${() => fit(null)}>${island ? t('Visa ascendancy') : t('Visas medis')}</button>
      </div>
      <div class="tree-key"><span><i />${t('paimta')}</span><span><i class="k-next" />${t('dar paimti')}</span>${takenIds.some((id) => !onRoute.has(id)) && html`<span><i class="k-extra" />${t('ne pagal build\'ą')}</span>`}</div>
      <p class="tree-hint">${t('Ratukas – artinti. Tempk – stumdyti.')}${onPick ? ` ${pickHint}` : ''}</p>
      ${tip && html`
        <div class="tip" style=${{ left: `${Math.min(hover.x + 16, wrapW - 300)}px`, top: `${hover.y + 16}px` }}>
          <div class="tip-head">
            <${NodeBadge} art=${art} node=${tip} state=${taken.has(tip.id) ? 'done' : onRoute.has(tip.id) ? 'next' : 'todo'} size=${tip.kind === 'small' || tip.kind === 'attribute' ? 40 : 52} />
            <div>
              <div class="tip-name">${tip.name || '—'}</div>
              <div class="tip-kind">${kindName(tip.kind)}${tip.option ? `, ${t('pasirinkimas')}` : ''}${tipNum ? `, ${t('kelio taškas nr. {0}', tipNum)}` : ''}</div>
            </div>
          </div>
          ${tip.stats.map((s) => html`<div class="tip-stat">${s}</div>`)}
        </div>`}
    </div>`;
}
