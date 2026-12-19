// Search-and-pick dialog over every gem in the game data.

import { html, useEffect, useMemo, useRef, useState, gemColour } from '../lib.mjs';

/** Coloured dot for a gem: red = Strength, green = Dexterity, blue = Intelligence. */
export function GemDot({ gem }) {
  const colour = gemColour(gem);
  const pair = colour === 'mix' ? (gem.attr.includes('str') ? (gem.attr.includes('dex') ? '' : 'si') : 'di') : '';
  return html`<span class=${`gem-dot gem-${colour} ${pair}`} />`;
}

/**
 * @param {object} p
 * @param {any[]} p.gems
 * @param {'skill'|'support'} p.kind
 * @param {string} p.title
 * @param {string[]} [p.taken] names already used (hidden from the list)
 * @param {(name: string) => void} p.onPick
 * @param {() => void} p.onClose
 */
export function GemPicker({ gems, kind, title, taken = [], onPick, onClose }) {
  const [q, setQ] = useState('');
  const input = useRef(null);
  useEffect(() => { input.current?.focus(); }, []);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const found = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const skip = new Set(taken);
    return gems
      .filter((g) => (kind === 'support' ? g.kind === 'support' : g.kind !== 'support') && !skip.has(g.name))
      .filter((g) => {
        const hay = `${g.name} ${(g.tags ?? []).join(' ')} ${g.weapon ?? ''}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      })
      .sort((a, b) => (a.reqLevel ?? 0) - (b.reqLevel ?? 0) || a.name.localeCompare(b.name));
  }, [gems, kind, q, taken]);

  return html`
    <div class="veil" onClick=${(e) => e.target === e.currentTarget && onClose()}>
      <div class="picker" role="dialog" aria-label=${title}>
        <div class="picker-top">
          <h2>${title}</h2>
          <input ref=${input} type="search" placeholder="Pavadinimas, žyma arba ginklas (pvz. sword, cold, trap)" value=${q} onInput=${(e) => setQ(e.target.value)} />
          <button class="btn" onClick=${onClose}>Uždaryti</button>
        </div>
        <div class="picker-list">
          ${found.slice(0, 80).map((g) => html`
            <button class="pick" key=${g.name} onClick=${() => onPick(g.name)}>
              <${GemDot} gem=${g} />
              <span><b>${g.name}</b>${g.spirit ? html` <span class="tag">Spirit</span>` : ''}
                <small>${[...(g.tags ?? []), g.weapon].filter(Boolean).join(', ')}</small></span>
              <span class="lvl">${g.reqLevel ? `nuo ${g.reqLevel} lygio` : ''}</span>
            </button>`)}
          ${found.length === 0 && html`<p class="empty">Nieko nerasta. Gem'ų pavadinimai – angliški, kaip žaidime.</p>`}
          ${found.length > 80 && html`<p class="empty">Rodoma 80 iš ${found.length}. Patikslink paiešką.</p>`}
        </div>
      </div>
    </div>`;
}
