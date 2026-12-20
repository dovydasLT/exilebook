// The act as a schematic map: where the character is, where it has been, and the way to the next loot.
// ActMap fills the map page; MiniMap is the small one in the overlay.

import { html, cx } from './lib.mjs';
import { t } from '../core/i18n.mjs';

const key = (a, b) => (a < b ? `${a}|${b}` : `${b}|${a}`);

function model({ world, act, way, here }) {
  const zones = Object.entries(world.zones).filter(([, z]) => z.act === act).map(([code, z]) => ({ code, ...z }));
  const left = Math.min(...zones.map((z) => z.x));
  for (const z of zones) z.x -= left;
  const byCode = new Map(zones.map((z) => [z.code, z]));
  const cols = Math.max(...zones.map((z) => z.x)) + 1;
  const rows = Math.max(...zones.map((z) => z.y)) + 1;
  // The part of the way that lies on this act, as links between neighbours.
  const path = way ? [way.waypoint ?? here, ...way.walk].filter(Boolean) : [];
  const steps = new Set(path.slice(1).map((c, i) => key(path[i], c)));
  const links = [];
  for (const z of zones) for (const l of z.links) if (byCode.has(l) && z.code < l) links.push({ a: z, b: byCode.get(l), id: key(z.code, l), next: steps.has(key(z.code, l)) });
  return { zones, cols, rows, links };
}

/**
 * @param {object} p
 * @param {any} p.world
 * @param {number} p.act
 * @param {string|null} p.here       zone the character is in
 * @param {Set<string>} p.visited
 * @param {Map<string, {open: number, best: number}>} p.marks  loot still to take per zone
 * @param {{waypoint: string|null, walk: string[]}|null} p.way
 * @param {string|null} p.picked
 * @param {(code: string) => void} p.onPick
 */
export function ActMap({ world, act, here, visited, marks, way, picked, onPick }) {
  const { zones, cols, rows, links } = model({ world, act, way, here });
  const goal = way?.walk.at(-1) ?? way?.waypoint ?? null;
  const at = (z) => ({ left: `${((z.x + 0.5) / cols) * 100}%`, top: `${((z.y + 0.5) / rows) * 100}%` });
  return html`
    <div class="actmap" style=${{ height: `${rows * 92}px` }}>
      <svg viewBox=${`0 0 ${cols * 100} ${rows * 100}`} preserveAspectRatio="none" aria-hidden="true">
        ${links.map((l) => html`<line key=${l.id} class=${l.next ? 'is-next' : visited.has(l.a.code) && visited.has(l.b.code) ? 'is-walked' : ''}
          x1=${l.a.x * 100 + 50} y1=${l.a.y * 100 + 50} x2=${l.b.x * 100 + 50} y2=${l.b.y * 100 + 50} vector-effect="non-scaling-stroke" />`)}
      </svg>
      ${zones.map((z) => {
        const m = marks.get(z.code);
        return html`
          <button key=${z.code} class=${cx('zone', z.town && 'is-town', visited.has(z.code) && 'is-seen', z.code === here && 'is-here', z.code === goal && 'is-goal', z.code === picked && 'is-on')}
            style=${at(z)} onClick=${() => onPick(z.code)} aria-pressed=${z.code === picked}>
            <span class="zone-name">${z.name}</span>
            <span class="zone-line">${z.town ? t('miestas') : t('{0} lygis', z.level)}${z.wp && !z.town ? ', WP' : ''}</span>
            ${m && html`<span class=${cx('zone-mark', m.best >= 3 && 'is-best')} title=${t('Loot\'o vietų: {0}', m.open)}>${m.open}</span>`}
            ${z.code === here && html`<span class="zone-you">${t('tu čia')}</span>`}
          </button>`;
      })}
    </div>`;
}

/** Small version without names: where you are (ring), where loot is left (gold), the way (dashed) and its end. */
export function MiniMap({ world, here, visited, marks, way, width = 320 }) {
  const act = world.zones[here]?.act ?? world.zones[way?.walk.at(-1) ?? way?.waypoint]?.act;
  if (!act) return null;
  const { zones, cols, rows, links } = model({ world, act, way, here });
  const goal = way?.walk.at(-1) ?? way?.waypoint ?? null;
  const next = way?.walk[0] ?? null;
  const cw = (width - 24) / Math.max(1, cols - 1);
  const ch = 22;
  const p = (z) => [12 + z.x * cw, 13 + z.y * ch];
  const height = 26 + (rows - 1) * ch;
  return html`
    <svg class="minimap" width=${width} height=${height} viewBox=${`0 0 ${width} ${height}`} role="img" aria-label=${t('Zonų žemėlapis')}>
      ${links.map((l) => { const [a, b] = [p(l.a), p(l.b)]; return html`<line key=${l.id} class=${l.next ? 'is-next' : ''} x1=${a[0]} y1=${a[1]} x2=${b[0]} y2=${b[1]} />`; })}
      ${zones.map((z) => {
        const [x, y] = p(z);
        return html`<g key=${z.code}>
          ${z.code === here && html`<circle class="you" cx=${x} cy=${y} r="9" />`}
          ${z.code === goal && html`<circle class="goal" cx=${x} cy=${y} r="8" />`}
          <circle class=${cx('dot', visited.has(z.code) && 'is-seen', marks.has(z.code) && 'is-loot', z.code === next && 'is-next')} cx=${x} cy=${y} r=${z.town ? 5 : marks.has(z.code) ? 4.5 : 3.2} /></g>`;
      })}
    </svg>`;
}

/** "waypoint to Hunting Grounds, then Freythorn" */
export function wayText(world, way) {
  if (!way) return '';
  const walk = way.walk.map((c) => world.zones[c].name).join(' → ');
  if (!way.waypoint) return way.walk.length === 1 ? t('tiesiai iš čia: {0}', walk) : walk;
  const wp = t('waypoint\'as į {0}', world.zones[way.waypoint].name);
  return walk ? `${wp}, ${t('tada {0}', walk)}` : wp;
}

/** Loot still to take, counted per zone of the map. */
export function marksOf(world, spots, place, level) {
  const marks = new Map();
  for (const s of spots) {
    const code = s.zone && place(world, s.zone);
    if (!code || s.done || !s.once || level > s.to) continue;
    const m = marks.get(code) ?? { open: 0, best: 0 };
    marks.set(code, { open: m.open + 1, best: Math.max(m.best, s.good) });
  }
  return marks;
}
