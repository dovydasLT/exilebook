// Search-and-pick dialog over every gem in the game data.

import { t } from '../../core/i18n.mjs';
import { hover } from '../hover.mjs';
import { html, useEffect, useMemo, useRef, useState } from '../lib.mjs';
import { GemIcon } from '../art.mjs';
import { clashes, comboMultiplier, fits } from '../../core/combo.mjs';

const percent = (n) => `${n > 0 ? '+' : ''}${n}%`;
function Gain({ value }) {
  if (!value.sure && !value.best) return null;
  return value.sure === value.best
    ? html`<b class=${value.sure > 0 ? 'gain-up' : 'gain-down'}>${percent(value.sure)}</b>`
    : html`<span>${t('iki {0} su sąlyga', percent(value.best))}</span>`;
}

/**
 * @param {object} p
 * @param {any[]} p.gems
 * @param {any} [p.art]  data.art, for the gem icons
 * @param {'skill'|'support'} p.kind
 * @param {string} p.title
 * @param {any} [p.skills]  data.skills, for what fits and how much it adds
 * @param {string} [p.forSkill]  the skill the support is for
 * @param {string[]} [p.taken] names already used (hidden from the list)
 * @param {(name: string) => void} p.onPick
 * @param {() => void} p.onClose
 */
export function GemPicker({ gems, art, kind, title, skills = null, forSkill = null, taken = [], onPick, onClose }) {
  const [q, setQ] = useState('');
  const input = useRef(null);
  useEffect(() => { input.current?.focus(); }, []);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  // For a support: only what the game lets this skill use, strongest first, with what it adds to the gems already there.
  const gain = useMemo(() => {
    if (!forSkill || !skills?.[forSkill]) return null;
    const skill = skills[forSkill];
    const now = taken.map((n) => skills[n]).filter(Boolean);
    const worth = (conditional) => { const base = comboMultiplier(skill, now, { conditional }); return (s) => Math.round((comboMultiplier(skill, [...now, s], { conditional }) / base - 1) * 100); };
    const [sure, best] = [worth(false), worth(true)];
    return new Map(gems.filter((g) => g.kind === 'support' && fits(skill, skills[g.name]) && !clashes([...taken, g.name], skills).length).map((g) => [g.name, { sure: sure(skills[g.name]), best: best(skills[g.name]) }]));
  }, [gems, skills, forSkill, taken]);

  const found = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const skip = new Set(taken);
    return gems
      .filter((g) => (kind === 'support' ? g.kind === 'support' : g.kind !== 'support') && !skip.has(g.name) && (!gain || gain.has(g.name)))
      .filter((g) => {
        const hay = `${g.name} ${(g.tags ?? []).join(' ')} ${g.weapon ?? ''}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      })
      .sort((a, b) => (gain ? gain.get(b.name).sure - gain.get(a.name).sure || gain.get(b.name).best - gain.get(a.name).best : 0) || (a.reqLevel ?? 0) - (b.reqLevel ?? 0) || a.name.localeCompare(b.name));
  }, [gems, kind, q, taken, gain]);

  return html`
    <div class="veil" onClick=${(e) => e.target === e.currentTarget && onClose()}>
      <div class="picker" role="dialog" aria-label=${title}>
        <div class="picker-top">
          <h2>${title}</h2>
          <input ref=${input} type="search" placeholder=${t('Pavadinimas, žyma arba ginklas (pvz. sword, cold, trap)')} value=${q} onInput=${(e) => setQ(e.target.value)} />
          <button class="btn" onClick=${onClose}>${t('Uždaryti')}</button>
        </div>
        ${gain && html`<p class="picker-note">${t('Rodomi tik {0} tinkantys. Procentai – kiek žalos pridėtų prie jau įdėtų support\'ų.', forSkill)}</p>`}
        <div class="picker-list">
          ${found.slice(0, 80).map((g) => html`
            <button class="pick" key=${g.name} ...${hover('gem', { name: g.name })} onClick=${() => onPick(g.name)}>
              <span class="pick-pic"><${GemIcon} art=${art} gem=${g} name=${g.name} size=${32} /></span>
              <span><b>${g.name}</b>${g.spirit ? html` <span class="tag">Spirit</span>` : ''}
                <small>${[...(g.tags ?? []), g.weapon].filter(Boolean).join(', ')}</small></span>
              <span class="lvl">${g.reqLevel ? t('nuo {0} lygio', g.reqLevel) : ''}${gain && html`<${Gain} value=${gain.get(g.name)} />`}</span>
            </button>`)}
          ${found.length === 0 && html`<p class="empty">${t('Nieko nerasta. Gem\'ų pavadinimai – angliški, kaip žaidime.')}</p>`}
          ${found.length > 80 && html`<p class="empty">${t('Rodoma 80 iš {0}. Patikslink paiešką.', found.length)}</p>`}
        </div>
      </div>
    </div>`;
}
