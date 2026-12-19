// Search-and-pick dialog over every gem in the game data.

import { t } from '../../core/i18n.mjs';
import { hover } from '../hover.mjs';
import { html, useEffect, useMemo, useRef, useState } from '../lib.mjs';
import { GemIcon } from '../art.mjs';

/**
 * @param {object} p
 * @param {any[]} p.gems
 * @param {any} [p.art]  data.art, for the gem icons
 * @param {'skill'|'support'} p.kind
 * @param {string} p.title
 * @param {string[]} [p.taken] names already used (hidden from the list)
 * @param {(name: string) => void} p.onPick
 * @param {() => void} p.onClose
 */
export function GemPicker({ gems, art, kind, title, taken = [], onPick, onClose }) {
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
          <input ref=${input} type="search" placeholder=${t('Pavadinimas, žyma arba ginklas (pvz. sword, cold, trap)')} value=${q} onInput=${(e) => setQ(e.target.value)} />
          <button class="btn" onClick=${onClose}>${t('Uždaryti')}</button>
        </div>
        <div class="picker-list">
          ${found.slice(0, 80).map((g) => html`
            <button class="pick" key=${g.name} ...${hover('gem', { name: g.name })} onClick=${() => onPick(g.name)}>
              <span class="pick-pic"><${GemIcon} art=${art} gem=${g} name=${g.name} size=${32} /></span>
              <span><b>${g.name}</b>${g.spirit ? html` <span class="tag">Spirit</span>` : ''}
                <small>${[...(g.tags ?? []), g.weapon].filter(Boolean).join(', ')}</small></span>
              <span class="lvl">${g.reqLevel ? t('nuo {0} lygio', g.reqLevel) : ''}</span>
            </button>`)}
          ${found.length === 0 && html`<p class="empty">${t('Nieko nerasta. Gem\'ų pavadinimai – angliški, kaip žaidime.')}</p>`}
          ${found.length > 80 && html`<p class="empty">${t('Rodoma 80 iš {0}. Patikslink paiešką.', found.length)}</p>`}
        </div>
      </div>
    </div>`;
}
