// Progress tab: what to do now, and how far the character is on every track of the build.
// Level, zone and visited zones come from the game log; everything else is ticked here or in the overlay.

import { t } from '../../core/i18n.mjs';
import { hover } from '../hover.mjs';
import { html, cx } from '../lib.mjs';
import { progressFor, toggleGem } from '../../core/progress.mjs';
import { stepTaken, toggleReward } from '../../core/player.mjs';
import { itemClassesOf, baseLadder } from '../../core/gear.mjs';
import { NodeBadge, GemIcon, ItemIcon, Meter, baseStats } from '../art.mjs';

const REWARD_MARK = { passive: '+', spirit: 'S', resist: '%', life: '♥' };

/** The weapon base that fits the character's level, from the first gear row that is about a weapon. */
export function weaponNow(stage, level, art) {
  for (const row of stage?.gear ?? []) {
    for (const { cls, attr } of itemClassesOf(row)) {
      const bases = art?.items?.[cls] ?? [];
      if (!bases.some((b) => b.dmg)) continue;
      const ladder = baseLadder(bases, level, attr);
      if (ladder.now) return { cls, ...ladder };
    }
  }
  return null;
}

/**
 * @param {object} p
 * @param {any} p.build
 * @param {any} p.data
 * @param {any|null} p.tracker   the character following this build: {name, cls, level, …}
 * @param {string|null} p.areaCode  where that character is now (null when it is not the one being played)
 * @param {(tab: string) => void} p.setTab
 */
export function ProgressTab({ build, data, tracker, areaCode, setTab }) {
  if (!tracker) {
    return html`<div class="blank"><h1>${t('Šio build\'o dar niekas neseka')}</h1>
      <p class="muted">${t('Pažanga atsiras, kai žaisi {0} veikėju: programa pamatys jį žaidimo žurnale. Veikėją gali pridėti ir ranka, kairėje.', build.class)}</p></div>`;
  }
  const p = progressFor(build, tracker, data, areaCode);
  const { art, tree } = data;
  const patch = (fields) => window.api.patchCharacter(tracker.name, fields);
  const tickReward = (r) => { const next = toggleReward(tracker, r); patch({ doneRewards: next.doneRewards }); };
  const tickGem = (key) => patch({ gems: toggleGem(tracker, key).gems });
  const gem = (name) => data.gems.find((g) => g.name === name);
  const ascId = tree.classes.find((c) => c.name === build.class)?.ascendancies.find((a) => a.name === build.ascendancy)?.id ?? null;
  const ascNode = (name) => Object.values(tree.nodes).find((n) => n.asc === ascId && n.name.trim() === String(name).trim()) ?? { kind: 'notable', asc: ascId };
  const weapon = weaponNow(p.stage, tracker.level, art);
  const here = new Set(p.rewards.here.map((r) => r.id));
  const late = new Set(p.rewards.missed.map((r) => r.id));
  const done = new Set(tracker.doneRewards ?? []);

  const item = (n) => {
    if (n.type === 'reward') {
      return html`<div class="now-item" key=${`r-${n.reward.id}`}>
        <div class="now-pic"><span class=${cx('mark', `mark-${n.reward.kind}`)}>${REWARD_MARK[n.reward.kind] ?? '!'}</span></div>
        <div><div class="now-kind">${t('Šioje zonoje')}: ${n.reward.area}</div>
          <div class="now-title">${n.reward.reward}${n.choice ? `, ${t('rinkis {0}', n.choice)}` : ''}</div>
          <div class="now-how">${n.reward.what}</div></div>
        <button class="btn btn-do" onClick=${() => tickReward(n.reward)}>${t('Padaryta')}</button>
      </div>`;
    }
    if (n.type === 'passive') {
      const [first, ...rest] = n.nodes;
      return html`<div class="now-item" key="passive">
        <div class="now-pic" tabindex="0" ...${hover('node', { node: first, state: 'next' })}><${NodeBadge} art=${art} node=${first} state="next" size=${first.kind === 'small' || first.kind === 'attribute' ? 40 : 50} /></div>
        <div><div class="now-kind">${t('Kitas pasyvų taškas, nr. {0} iš {1}', first.n, p.passives.total)}</div>
          <div class="now-title">${first.name}</div>
          ${first.stats.length > 0 && html`<div class="now-how">${first.stats.slice(0, 2).join('; ')}</div>`}
          ${rest.length > 0 && html`<div class="now-nodes">${rest.map((x) => html`
            <span class="now-node" key=${x.id}><${NodeBadge} art=${art} node=${x} state="todo" size=${24} />${x.name}</span>`)}</div>`}</div>
        <div style=${{ display: 'grid', gap: '6px' }}>
          <button class="btn btn-do" onClick=${() => patch({ taken: stepTaken(tracker, build.passives, 1) })}>${t('Paėmiau')}</button>
          <button class="btn btn-quiet btn-s" onClick=${() => setTab('tree')}>${t('Rodyti medyje')}</button>
        </div>
      </div>`;
    }
    if (n.type === 'gem') {
      const g = n.item;
      return html`<div class="now-item" key=${`g-${g.key}`}>
        <div class="now-pic" tabindex="0" ...${hover('gem', { name: g.name })}><${GemIcon} art=${art} gem=${gem(g.name)} name=${g.name} size=${40} /></div>
        <div><div class="now-kind">${g.isNew ? t('Naujas gem\'as šiame etape') : t('Trūksta gem\'o')}</div>
          <div class="now-title">${g.name}</div>
          <div class="now-how">${g.support ? t('Support\'as skill\'ui {0}', g.skill) : t('Skill\'as, nuo {0} lygio', g.fromLevel)}</div></div>
        <button class="btn btn-do" onClick=${() => tickGem(g.key)}>${t('Turiu')}</button>
      </div>`;
    }
    if (n.type === 'moreGems') {
      return html`<div class="now-item" key="more"><div /><div class="now-how">${t('Dar {0} šio etapo gem\'ų – sąrašas apačioje.', n.count)}</div><div /></div>`;
    }
    if (n.type === 'missed') {
      return html`<div class="now-item is-late" key="missed">
        <div class="now-pic"><span class="mark mark-late">${n.rewards.length}</span></div>
        <div><div class="now-kind">${t('Palikta ankstesnėse zonose')}</div>
          <div class="now-title">${n.rewards.slice(0, 2).map((r) => r.reward).join('; ')}${n.rewards.length > 2 ? '…' : ''}</div>
          <div class="now-how">${[...new Set(n.rewards.map((r) => r.area))].slice(0, 4).join(', ')}</div></div>
        <button class="btn" onClick=${() => setTab('campaign')}>${t('Peržiūrėti')}</button>
      </div>`;
    }
    if (n.type === 'ascendancy') {
      return html`<div class="now-item" key="asc">
        <div class="now-pic"><${NodeBadge} art=${art} node=${ascNode(n.step.node)} state="next" size=${50} /></div>
        <div><div class="now-kind">${t('Ascendancy, bandymas {0} iš {1}', n.index + 1, p.ascendancy.total)}</div>
          <div class="now-title">${n.step.node}${n.step.choice ? `, ${t('rinkis {0}', n.step.choice)}` : ''}</div>
          <div class="now-how">${n.step.when}</div></div>
        <button class="btn btn-do" onClick=${() => patch({ ascDone: n.index + 1 })}>${t('Padaryta')}</button>
      </div>`;
    }
    return null;
  };

  return html`
    <div class="prog">
      <div>
        <section class="panel">
          <h2>${t('Ką daryti dabar')}<small>${p.stage ? t('{0}, {1}–{2} lygis', p.stage.title || t('Etapas'), p.stage.fromLevel, p.stage.toLevel) : ''}</small></h2>
          ${p.areaNote && html`<p class="note-box" style=${{ marginTop: '12px' }}>${p.areaNote}</p>`}
          ${p.next.length === 0 && html`<p class="now-empty">${t('Viskas, ką šis build\'as numato šiam lygiui, padaryta.')}</p>`}
          ${p.next.map(item)}
          ${weapon && html`
            <div class="now-item" key="weapon">
              <div class="now-pic" tabindex="0" ...${hover('item', { item: weapon.now, cls: weapon.cls, next: weapon.next })}><${ItemIcon} item=${weapon.now} box=${52} /></div>
              <div><div class="now-kind">${t('Ginklo bazė tavo lygiui')}</div>
                <div class="now-title">${weapon.now.name}</div>
                <div class="now-how">${baseStats(weapon.now)}${weapon.next ? `. ${t('Kita bazė')}: ${weapon.next.name}, ${t('nuo {0} lygio', weapon.next.level)}` : ''}</div></div>
              <button class="btn btn-quiet btn-s" onClick=${() => setTab('stages')}>${t('Daiktai')}</button>
            </div>`}
        </section>

        <section class="panel">
          <h2>${t('Šio etapo gem\'ai')}<small>${t('turiu {0} iš {1}', p.gems.done, p.gems.total)}</small></h2>
          ${p.gems.total === 0 && html`<p class="now-empty">${t('Šiame etape skill\'ų dar nėra.')}</p>`}
          <div style=${{ marginTop: '8px' }}>
            ${p.gems.items.map((g) => html`
              <label class=${cx('gemrow', g.support && 'is-support', g.have && 'is-have', !g.usable && 'is-wait')} key=${g.key} ...${hover('gem', { name: g.name })}>
                <input type="checkbox" checked=${g.have} onChange=${() => tickGem(g.key)} />
                <${GemIcon} art=${art} gem=${gem(g.name)} name=${g.name} size=${g.support ? 22 : 30} />
                <span class="gemrow-name">${g.name}</span>
                ${g.isNew && !g.have && html`<span class="tag tag-new">${t('nauja')}</span>`}
                ${!g.usable && !g.support && html`<span class="tag">${t('nuo {0} lygio', g.fromLevel)}</span>`}
              </label>`)}
          </div>
        </section>
      </div>

      <div>
        <section class="panel">
          <h2>${t('Pažanga')}<small>${tracker.name}, ${t('{0} lygis', tracker.level)}</small></h2>
          <div class="track"><span>${t('Pasyvų taškai')}</span><${Meter} done=${p.passives.done} total=${p.passives.total} />
            <span class="track-count">${p.passives.done}<small>/ ${p.passives.total}</small></span>
            ${(p.passives.extra.length > 0 || p.passives.free > 0) && html`<span class="track-note">${[p.passives.extra.length > 0 && t('Dar {0} paimta ne pagal build\'ą.', p.passives.extra.length), p.passives.free > 0 && t('Nepanaudota arba nematyta žurnale: {0}.', p.passives.free)].filter(Boolean).join(' ')}</span>`}</div>
          <div class="track"><span>${t('Etapo gem\'ai')}</span><${Meter} done=${p.gems.done} total=${p.gems.total} />
            <span class="track-count">${p.gems.done}<small>/ ${p.gems.total}</small></span></div>
          <div class="track"><span>${t('Atlygiai')}</span><${Meter} done=${p.rewards.done} total=${p.rewards.total} />
            <span class="track-count">${p.rewards.done}<small>/ ${p.rewards.total}</small></span></div>
          <div class="track"><span>Ascendancy</span><${Meter} done=${p.ascendancy.done} total=${p.ascendancy.total} />
            <span class="track-count">${p.ascendancy.done}<small>/ ${p.ascendancy.total}</small></span></div>
          <div class="track"><span>${t('Aplankytos zonos')}</span>
            <${Meter} tone="verd" done=${p.zones.byAct.reduce((n, a) => n + a.visited, 0)} total=${p.zones.byAct.reduce((n, a) => n + a.total, 0)} />
            <span class="track-count">${p.zones.byAct.reduce((n, a) => n + a.visited, 0)}<small>/ ${p.zones.byAct.reduce((n, a) => n + a.total, 0)}</small></span>
            <span class="track-note">${t('Lygį, zonas ir pasyvus programa pati perskaito iš žaidimo žurnalo.')}</span></div>
        </section>

        <section class="panel">
          <h2>${t('Kampanijos atlygiai')}<small>${t('spausk rutuliuką, kai pasiimi')}</small></h2>
          <div class="acts">
            ${p.rewards.byAct.map((a, i) => html`
              <div class="actrow" key=${a.act}>
                <span>Act ${a.act}</span>
                <div class="pips">
                  ${data.campaign.rewards.filter((r) => r.act === a.act).map((r) => html`
                    <button key=${r.id} class=${cx('pip', done.has(r.id) && 'is-done', here.has(r.id) && 'is-here', late.has(r.id) && 'is-late')}
                      title=${`${r.reward} – ${r.area}`} aria-label=${`${r.reward}, ${r.area}`} aria-pressed=${done.has(r.id)} onClick=${() => tickReward(r)} />`)}
                </div>
                <span class="track-count">${a.done}<small>/ ${a.total}</small></span>
                <div class="zonebar" title=${t('Aplankyta zonų: {0} iš {1}', p.zones.byAct[i].visited, p.zones.byAct[i].total)}>
                  <${Meter} tone="verd" done=${p.zones.byAct[i].visited} total=${p.zones.byAct[i].total} /></div>
              </div>`)}
          </div>
          <div class="legend">
            <span><i class="l-done" />${t('pasiimta')}</span><span><i class="l-here" />${t('šioje zonoje')}</span><span><i class="l-late" />${t('palikta anksčiau')}</span>
            <span><i style=${{ width: '16px', height: '0', borderRadius: '0', borderWidth: '2px 0 0', borderColor: 'var(--verd)' }} />${t('aplankytos zonos')}</span>
          </div>
        </section>

        ${p.ascendancy.total > 0 && html`
          <section class="panel">
            <h2>Ascendancy<small>${build.ascendancy}</small></h2>
            <div style=${{ marginTop: '6px' }}>
              ${p.ascendancy.steps.map((s, i) => html`
                <label class=${cx('ascrow', s.done && 'is-done')} key=${i}>
                  <input type="checkbox" checked=${s.done} onChange=${() => patch({ ascDone: s.done ? i : i + 1 })} />
                  <span><b>${s.node}</b>${s.choice ? `, ${s.choice}` : ''}<small>${s.when}</small></span>
                </label>`)}
            </div>
          </section>`}
      </div>
    </div>`;
}
