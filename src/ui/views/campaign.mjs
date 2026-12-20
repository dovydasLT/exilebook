// Campaign tab: permanent rewards by act (tick them off per character), what the build picks, area notes.

import { t } from '../../core/i18n.mjs';
import { html, useState, cx, campaignAreas } from '../lib.mjs';
import { toggleReward } from '../../core/player.mjs';

export function CampaignTab({ build, editing, set, data, character }) {
  const { campaign, areas } = data;
  const done = new Set(character?.doneRewards ?? []);
  const choices = build.rewardChoices ?? {};
  const notes = build.areaNotes ?? {};
  const zoneList = campaignAreas(areas);
  const [newArea, setNewArea] = useState('');
  const [show, setShow] = useState('all');
  // The same four views a guide site gives: what you must choose, where the points are, what makes the character stronger.
  const VIEWS = [['choice', t('Pasirinkimai')], ['passive', t('Pasyvų taškai')], ['upgrade', t('Veikėjo stiprinimai')], ['all', t('Viskas')]];
  const shown = (r) => show === 'all' || (show === 'upgrade' ? r.kind !== 'choice' && r.kind !== 'passive' : r.kind === show);

  const tick = (reward) => {
    if (!character) return;
    const next = toggleReward(character, reward);
    window.api.patchCharacter(character.name, { doneRewards: next.doneRewards });
  };
  const passiveRewards = campaign.rewards.filter((r) => r.kind === 'passive');
  const got = passiveRewards.filter((r) => done.has(r.id)).reduce((n, r) => n + (r.points ?? 0), 0);
  const all = passiveRewards.reduce((n, r) => n + (r.points ?? 0), 0);

  return html`
    <p class="lede">
      ${t('Nuolatiniai kampanijos atlygiai.')} ${character
        ? t('Žymėk, ką {0} jau pasiėmė. Pasyvų taškų užduotis programa pažymi pati. Surinkta {1} iš {2} taškų.', character.name, got, all)
        : t('Kai programa pamatys tavo veikėją žaidimo žurnale, čia galėsi žymėti, kas jau padaryta.')}
    </p>

    <div class="seg-row" role="tablist" aria-label=${t('Rodyti atlygius')} style=${{ marginTop: '16px' }}>
      ${VIEWS.map(([id, name]) => html`<button key=${id} role="tab" aria-selected=${show === id} class=${cx(show === id && 'is-on')} onClick=${() => setShow(id)}>${name}</button>`)}
    </div>

    ${campaign.acts.filter((act) => campaign.rewards.some((r) => r.act === act.act && shown(r))).map((act) => html`
      <section class="act" key=${act.act}>
        <div class="act-head">
          <h2>${act.title}</h2>
          <span class="muted">${t('{0}–{1} lygis, miestas {2}, bosas {3}', act.levelFrom, act.levelTo, act.town, act.boss)}</span>
          ${character && html`<span class="num">${campaign.rewards.filter((r) => r.act === act.act && done.has(r.id)).length} / ${campaign.rewards.filter((r) => r.act === act.act).length}</span>`}
        </div>
        ${campaign.rewards.filter((r) => r.act === act.act && shown(r)).map((r) => html`
          <div class=${cx('reward', `kind-${r.kind}`, done.has(r.id) ? 'is-done' : (character?.visited ?? []).includes(r.areaCode) && 'is-lost')} key=${r.id}>
            <input type="checkbox" checked=${done.has(r.id)} disabled=${!character} onChange=${() => tick(r)} aria-label=${`${r.reward} – ${t('padaryta')}`} />
            <div>
              <div class="reward-gain">${r.reward}</div>
              <div class="reward-area">${r.area}${!done.has(r.id) && (character?.visited ?? []).includes(r.areaCode) ? `, ${t('praėjai pro šalį')}` : ''}${!r.verified ? ` (${t('šaltiniai nesutaria')})` : ''}</div>
            </div>
            <div>
              <div class="reward-what">${r.what}</div>
              ${r.options && html`
                <div class="opts">
                  ${r.options.map((o, i) => html`
                    <label class=${cx('opt', choices[r.id] === i && !editing && 'is-pick')}>
                      ${editing && html`<input type="radio" name=${`c-${r.id}`} checked=${choices[r.id] === i} onChange=${() => set({ rewardChoices: { ...choices, [r.id]: i } })} />`}
                      <span>${o}</span>${choices[r.id] === i && !editing && html`<span class="opt-pick">${t('šiam build\'ui')}</span>`}
                    </label>`)}
                </div>`}
            </div>
          </div>`)}
        <ul class="todo" style=${{ marginTop: '10px' }}>
          ${campaign.steps.filter((s) => show === 'all' && s.act === act.act).map((s) => html`<li>${s.text}</li>`)}
        </ul>
      </section>`)}

    <section class="sec" style=${{ marginTop: '40px' }}>
      <h2>${t('Šio build\'o pastabos zonoms')}</h2>
      <p class="muted" style=${{ marginBottom: '8px' }}>${t('Overlay parodo pastabą, kai įeini į tą zoną.')}</p>
      ${Object.keys(notes).length === 0 && html`<p class="muted">${t('Pastabų nėra.')}</p>`}
      ${Object.entries(notes).map(([code, text]) => html`
        <div class="anote" key=${code}>
          <span class="anote-area">${areas[code] ? `${areas[code].name} (Act ${areas[code].act})` : code}</span>
          ${editing
            ? html`<input type="text" value=${text} onInput=${(e) => set({ areaNotes: { ...notes, [code]: e.target.value } })} />
                   <button class="x" title=${t('Pašalinti')} onClick=${() => { const { [code]: _, ...rest } = notes; set({ areaNotes: rest }); }}>✕</button>`
            : html`<span>${text}</span><span />`}
        </div>`)}
      ${editing && html`
        <div style=${{ display: 'flex', gap: '8px', marginTop: '12px', maxWidth: '520px' }}>
          <select value=${newArea} onChange=${(e) => setNewArea(e.target.value)} aria-label=${t('Zona')}>
            <option value="">${t('Pasirink zoną…')}</option>
            ${zoneList.filter((z) => !(z.code in notes)).map((z) => html`<option value=${z.code}>Act ${z.act}: ${z.name} (${z.level})</option>`)}
          </select>
          <button class="btn" disabled=${!newArea} onClick=${() => { set({ areaNotes: { ...notes, [newArea]: '' } }); setNewArea(''); }}>${t('Pridėti pastabą')}</button>
        </div>`}
    </section>`;
}
