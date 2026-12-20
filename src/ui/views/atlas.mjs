// Map page: the act with the character on it, where to go for loot now, and everything worth taking in a zone.
// It follows the game: each zone change in the log moves the marker and works the route out again.

import { html, useEffect, useState, cx } from '../lib.mjs';
import { t } from '../../core/i18n.mjs';
import { placeOf, reached, spotsOf, wayTo, whereToGo } from '../../core/atlas.mjs';
import { toggleReward } from '../../core/player.mjs';
import { ActMap, marksOf, wayText } from '../map.mjs';

const ENDGAME = 7;
const ENDGAME_FROM = 65;
export const kindName = (k) => ({
  reward: t('nuolatinis'), gear: t('daiktai'), currency: 'currency', gems: t('gem\'ai'), runes: t('runos'), jewels: 'jewels', charms: 'charms',
  uniques: t('unikalūs'), xp: 'XP', craft: t('crafting'), vendor: t('prekeivis'),
})[k] ?? k;

/** Tick or untick a spot for a character: campaign rewards live in doneRewards, the rest in lootDone. */
export function toggleSpot(character, spot) {
  if (spot.reward) return { doneRewards: toggleReward(character, spot.reward).doneRewards };
  const have = character.lootDone ?? [];
  return { lootDone: have.includes(spot.id) ? have.filter((x) => x !== spot.id) : [...have, spot.id] };
}

export function Spot({ spot, character, world, zone = false }) {
  const tick = () => window.api.patchCharacter(character.name, toggleSpot(character, spot));
  const z = zone && spot.zone ? world.zones[placeOf(world, spot.zone)] : null;
  return html`
    <div class=${cx('spot', spot.done && 'is-done')}>
      ${spot.once && character
        ? html`<input type="checkbox" checked=${spot.done} onChange=${tick} aria-label=${t('{0} – paimta', spot.what)} />`
        : html`<span class="spot-farm" title=${t('Galima kartoti')}>↻</span>`}
      <div>
        <div class="spot-what">${spot.what}</div>
        <div class="spot-meta">${[z?.name, kindName(spot.kind), spot.from > 1 || spot.to < 100 ? t('{0}–{1} lygis', spot.from, spot.to) : null].filter(Boolean).join(', ')}
          ${spot.confidence === 'single' && html`<span class="tag">${t('vienas šaltinis')}</span>`}
          ${spot.confidence === 'old' && html`<span class="tag tag-warn">${t('sena žinia, gali nebegalioti')}</span>`}</div>
        <p class="spot-how">${spot.how}</p>
        ${spot.sources.length > 0 && html`<p class="spot-src">${spot.sources.slice(0, 3).map((s) => html`<a role="link" tabindex="0" onClick=${() => window.api.openLink(s)}>${new URL(s).hostname.replace('www.', '')}</a> `)}</p>`}
      </div>
    </div>`;
}

/** "Keth: " when the spot is in a campaign zone; league zones already carry their name in the text. */
export const zoneName = (data, spot) => { const z = data.world.zones[placeOf(data.world, spot.zone)]; return z ? `${z.name}: ` : ''; };

export function AtlasView({ data, character, areaCode }) {
  const { world } = data;
  const me = character ?? { level: 1, visited: [] };
  const go = whereToGo(data, me, areaCode);
  const [act, setAct] = useState(me.level >= ENDGAME_FROM && !go.here ? ENDGAME : go.act);
  const [picked, setPicked] = useState(null);
  // Walk into another zone in the game and the page follows, unless you are looking at something yourself.
  useEffect(() => { setPicked(null); if (go.here) setAct(world.zones[go.here].act); }, [areaCode]);

  const spots = spotsOf(data, me);
  const visited = reached(world, me.visited);
  const marks = marksOf(world, spots, placeOf, me.level);
  const shown = picked ?? go.here ?? (go.target ? placeOf(world, go.target.spot.zone) : null);
  const zone = shown ? world.zones[shown] : null;
  const way = picked ? wayTo(world, areaCode, picked, me.visited ?? []) : go.target?.way ?? null;
  const inShown = spots.filter((s) => s.zone && placeOf(world, s.zone) === shown).sort((a, b) => Number(a.done) - Number(b.done) || b.good - a.good);
  const hint = data.loot.hints[shown];
  const bossTips = (data.bosses ?? []).filter((b) => placeOf(world, b.zone) === shown);
  const offMap = spots.filter((s) => !s.zone || !placeOf(world, s.zone)).sort((a, b) => a.from - b.from || b.good - a.good);

  return html`
    <div class="main-scroll">
      <header class="page-head">
        <h1>${t('Žemėlapis')}</h1>
        <p class="muted">${character ? t('{0}, {1} lygis. Vieta atnaujinama iš žaidimo, kai įeini į zoną.', character.name, character.level) : t('Veikėjo dar nėra – žemėlapis rodo visą kampaniją.')}</p>
      </header>

      ${go.target && html`
        <section class="goto">
          <div>
            <div class="goto-what">${zoneName(data, go.target.spot)}${go.target.spot.what}</div>
            ${go.target.way && html`<p class="scene-way">${wayText(world, go.target.way)}</p>`}
            <p class="muted">${go.target.spot.how}</p>
            ${go.target.been && html`<p class="muted">${t('Šitoje zonoje jau buvai. Jei pasiėmei, spausk „Jau turiu".')}</p>`}
          </div>
          ${character && go.target.spot.once && html`<button class="btn btn-do" onClick=${() => window.api.patchCharacter(character.name, toggleSpot(character, go.target.spot))}>${t('Jau turiu')}</button>`}
        </section>`}

      <div class="act-tabs" role="group" aria-label=${t('Aktas')}>
        ${[1, 2, 3, 4, 5, 6, ENDGAME].map((a) => html`<button class=${cx('btn', a === act && 'btn-main')} aria-pressed=${a === act} onClick=${() => { setAct(a); setPicked(null); }}>${a === ENDGAME ? 'Endgame' : `Act ${a}`}</button>`)}
      </div>

      ${act !== ENDGAME && html`
        <${ActMap} world=${world} act=${act} here=${go.here} visited=${visited} marks=${marks} way=${way} picked=${picked} onPick=${(c) => setPicked(c === picked ? null : c)} />
        <div class="legend">
          <span><i class="l-here" />${t('tu čia')}</span><span><i class="l-done" />${t('aplankyta')}</span><span><i class="l-loot" />${t('svarbus loot\'as')}</span><span><i class="l-some" />${t('kitas loot\'as')}</span><span><i class="l-way" />${t('maršrutas')}</span>
        </div>`}

      <div class="cols">
        <section>
          ${act !== ENDGAME && zone && html`
            <h2 class="atlas-h">${zone.name}<small>${t('{0} lygis', zone.level)}${zone.bosses ? `, ${t('bosas {0}', zone.bosses.join(', '))}` : ''}</small></h2>
            ${picked && way && html`<p class="way">${t('Kelias')}: ${wayText(world, way) || t('tu jau čia')}</p>`}
            ${picked && !way && zone.needs && html`<p class="way is-shut">${t('Dar uždaryta. Pirma pereik {0}.', world.zones[zone.needs].name)}</p>`}
            ${hint && html`<div class="note-box"><b>${t('Kaip rasti kelią')}</b><p>${hint.text}</p></div>`}
            ${bossTips.map((b) => html`<div class="note-box boss" key=${b.name}><b>${b.name}${b.story ? '' : `, ${t('neprivalomas')}`}${b.resist ? html`<span class="tag">${b.resist}</span>` : ''}</b><p>${b.danger}</p><p>${b.tip}</p>${b.prepare && html`<p class="muted">${b.prepare}</p>`}</div>`)}
            ${inShown.map((s) => html`<${Spot} key=${s.id} spot=${s} character=${character} world=${world} />`)}
            ${!inShown.length && html`<p class="muted" style=${{ marginTop: '12px' }}>${t('Apie šitą zoną nieko verto užsukti nežinau.')}</p>`}`}
          ${act === ENDGAME && html`
            <h2 class="atlas-h">${t('Endgame ir lygos zonos')}</h2>
            ${offMap.filter((s) => me.level < ENDGAME_FROM || s.to >= me.level).map((s) => html`<${Spot} key=${s.id} spot=${s} character=${character} world=${world} />`)}`}
        </section>
        <section>
          ${go.farm && act !== ENDGAME && html`
            <h2 class="atlas-h">${t('Kur kartoti tavo lygiui')}</h2>
            <${Spot} spot=${go.farm.spot} character=${character} world=${world} zone=${true} />
            <p class="way">${t('Kelias')}: ${wayText(world, go.farm.way)}</p>`}
          ${go.more.length > 0 && html`
            <h2 class="atlas-h">${t('Dar verta')}</h2>
            ${go.more.map((m) => html`<${Spot} key=${m.spot.id} spot=${m.spot} character=${character} world=${world} zone=${true} />`)}`}
          ${act !== ENDGAME && go.offMap.length > 0 && html`
            <h2 class="atlas-h">${t('Ne žemėlapyje, bet tinka tavo lygiui')}</h2>
            ${go.offMap.slice(0, 5).map((s) => html`<${Spot} key=${s.id} spot=${s} character=${character} world=${world} />`)}`}
          ${go.advice.length > 0 && html`
            <h2 class="atlas-h">${t('Patarimai tavo lygiui')}</h2>
            <ul class="todo">${go.advice.map((a) => html`<li>${a.text}</li>`)}</ul>`}
        </section>
      </div>
    </div>`;
}
