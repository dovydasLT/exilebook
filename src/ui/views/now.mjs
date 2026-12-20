// "Now": the first screen. One thing to do, large; the road of the coming levels under it; then the rest, quietly.

import { html, cx } from '../lib.mjs';
import { t } from '../../core/i18n.mjs';
import { hover } from '../hover.mjs';
import { aheadFor, forgottenFor, movesFor, struggleFor } from '../../core/focus.mjs';
import { checkLoadout, flaskFor, profileFor, readLoadout, rewardRes } from '../../core/items.mjs';
import { issueText } from '../verdict.mjs';
import { placeOf, whereToGo } from '../../core/atlas.mjs';
import { progressFor, toggleGem } from '../../core/progress.mjs';
import { itemClassesOf, baseLadder } from '../../core/gear.mjs';
import { wayText } from '../map.mjs';
import { toggleSpot } from './atlas.mjs';
import { ClassArt, GemIcon, ItemIcon, NodeBadge } from '../art.mjs';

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

const ascIdOf = (data, build) => data.tree.classes.find((c) => c.name === build.class)?.ascendancies.find((a) => a.name === build.ascendancy)?.id ?? null;
const ascNode = (data, build, name) => { const id = ascIdOf(data, build); return Object.values(data.tree.nodes).find((n) => n.asc === id && n.name.trim() === String(name).trim()) ?? { kind: 'notable', asc: id, name, stats: [] }; };

/** The charm that answers a boss's main damage type. */
export const charmFor = (boss) => ({ fire: 'Ruby Charm', cold: 'Sapphire Charm', lightning: 'Topaz Charm', chaos: 'Amethyst Charm' })[boss?.resist] ?? null;

/** Everything the app knows about the character right now, and the moves that follow from it. */
export function situation({ data, build, character, areaCode }) {
  const progress = progressFor(build, character, data, areaCode);
  const go = whereToGo(data, character, areaCode);
  const weapon = weaponNow(progress.stage, character.level, data.art);
  const profile = profileFor(build, character.level, data);
  const loadout = readLoadout(character.loadout, data.art.items);
  const bonus = rewardRes(character, data.campaign);
  const gear = checkLoadout(loadout, { profile, level: character.level, build, data, bonus });
  const struggle = struggleFor({ character, areaCode, areas: data.areas });
  const bosses = (data.bosses ?? []).filter((b) => b.zone === areaCode || (go.here && placeOf(data.world, b.zone) === go.here));
  // A story boss one zone ahead, in a zone not entered yet: time to prepare.
  const seen = new Set((character.visited ?? []).map((v) => placeOf(data.world, v)));
  const ahead = go.here ? (data.bosses ?? []).filter((b) => b.story && !seen.has(placeOf(data.world, b.zone)) && data.world.zones[go.here].links.includes(placeOf(data.world, b.zone))) : [];
  const moves = movesFor({ progress, go, character, gear, struggle });
  return { progress, go, weapon, profile, loadout, gear, struggle, bosses, ahead, bonus, moves };
}

/** A move in words: what to do, why now, and how to say it is done. Used large here and small in the overlay. */
export function describe(move, { data, build, character, sit = null }) {
  const patch = (fields) => window.api.patchCharacter(character.name, fields);
  if (move.type === 'struggle') {
    const list = [];
    for (const b of sit?.bosses ?? []) list.push(`${b.name}: ${b.danger} ${b.tip}`);
    if (move.under > 0) list.push(t('Zona {0} lygio, o tu {1}. Pakelk bent {2} lygį ankstesnėje zonoje.', move.zoneLevel, character.level, move.zoneLevel - 1));
    if (sit?.progress.passives.free > 0) list.push(t('Turi nepaimtų pasyvų taškų: {0}. Paimk juos.', sit.progress.passives.free));
    for (const issue of (sit?.gear ?? []).filter((i) => i.weight >= 2).slice(0, 2)) list.push(issueText(issue).join('. '));
    if (charmFor(sit?.bosses[0])) list.push(t('Šitas bosas muša {0} žala: užsidėk {1} ir daiktą su tuo atsparumu.', sit.bosses[0].resist, charmFor(sit.bosses[0])));
    list.push(t('Mieste papildyk flask\'us ir patikrink, ar jie nepaseno.'));
    return { title: move.deaths >= 2 ? t('Čia jau mirei {0} kartus', move.deaths) : t('Ši zona tau per sunki'), why: t('Sustok ir pasitvarkyk prieš kitą bandymą'), list, page: 'gear', pageText: t('Mano daiktai') };
  }
  if (move.type === 'gear') {
    const [title, why] = issueText(move.issue);
    return { title, why, page: 'gear', pageText: t('Mano daiktai') };
  }
  if (move.type === 'passive') {
    return { title: t('Paimk {0}', move.node.name), why: move.free > 1 ? t('Turi laisvų pasyvų taškų: {0}', move.free) : t('Turi laisvą pasyvų tašką'), how: move.node.stats.join(', '), page: 'tree', pageText: t('Rodyti medyje'), auto: t('Pasižymės pats, kai paimsi žaidime.'),
      pic: (size) => html`<${NodeBadge} art=${data.art} node=${move.node} state="next" size=${size} />`, tip: ['node', { node: move.node, state: 'next' }] };
  }
  if (move.type === 'gem') {
    const skill = build.stages.flatMap((s) => s.skills).find((s) => s.gem === move.item.name);
    return { title: t('Įsidėk {0}', move.item.name), why: t('Šito etapo skill\'as, jau gali jį naudoti'), how: skill?.note ?? '', page: 'skills', pageText: t('Rodyti skill\'us'), done: t('Jau turiu'), onDone: () => patch({ gems: toggleGem(character, move.item.key).gems }),
      pic: (size) => html`<${GemIcon} art=${data.art} gem=${data.gems.find((g) => g.name === move.item.name)} name=${move.item.name} size=${size} />`, tip: ['gem', { name: move.item.name }] };
  }
  if (move.type === 'trial') {
    const node = ascNode(data, build, move.step.node);
    return { title: t('Pereik ascendancy bandymą'), why: t('Gausi {0}{1}', move.step.node, move.step.choice ? `: ${move.step.choice}` : ''), how: move.step.when, page: 'tree', pageText: t('Rodyti medyje'), done: t('Padaryta'), onDone: () => patch({ ascDone: move.index + 1 }),
      pic: (size) => html`<${NodeBadge} art=${data.art} node=${node} state="next" size=${size} />`, tip: ['node', { node, state: 'next' }] };
  }
  const { spot } = move;
  const done = spot.once ? { done: t('Jau turiu'), onDone: () => patch(toggleSpot(character, spot)) } : {};
  if (move.type === 'here') return { title: spot.what, why: t('Čia pat, šioje zonoje'), how: spot.how, page: 'atlas', pageText: t('Rodyti žemėlapyje'), ...done };
  const zone = data.world.zones[placeOf(data.world, spot.zone)];
  return { title: zone ? t('Eik į {0}', zone.name) : spot.what, why: zone ? spot.what : t('Tinka tavo lygiui'), how: spot.how, way: move.way ? wayText(data.world, move.way) : null, seen: move.been, page: 'atlas', pageText: t('Rodyti žemėlapyje'), ...done };
}

function Stop({ stop, data }) {
  return html`
    <li class="stop">
      <span class="stop-level">${stop.level}</span>
      <span class="stop-pics">${stop.items.slice(0, 3).map((i) => html`
        <span tabindex="0" key=${i.name} ...${i.kind === 'gem' ? hover('gem', { name: i.gem, level: stop.level }) : i.kind === 'weapon' ? hover('item', { item: i.item, cls: '', next: null, level: stop.level }) : hover('node', { node: i.node })}>
          ${i.kind === 'gem' ? html`<${GemIcon} art=${data.art} gem=${data.gems.find((g) => g.name === i.gem)} name=${i.gem} size=${40} />`
            : i.kind === 'weapon' ? html`<${ItemIcon} item=${i.item} box=${46} />`
            : html`<${NodeBadge} art=${data.art} node=${i.node} state="next" size=${i.node.kind === 'small' || i.node.kind === 'attribute' ? 36 : 46} />`}
        </span>`)}</span>
      <span class="stop-names">${stop.items.slice(0, 3).map((i) => html`<span key=${i.name}>${i.name}</span>`)}</span>
    </li>`;
}

export function NowView({ data, build, character, areaCode, zoneName, go: openPage }) {
  const { art } = data;
  const sit = situation({ data, build, character, areaCode });
  const { progress, go, weapon } = sit;
  const ctx = { data, build, character, sit };
  const [first, ...rest] = sit.moves;
  const main = first ? describe(first, ctx) : null;
  const ahead = aheadFor({ build, character, progress, weapon, data });
  const lost = forgottenFor({ progress, go });
  const missingGems = progress.gems.items.filter((g) => g.usable && !g.have).length;

  return html`
    <div class="main-scroll now">
      <section class="scene">
        <${ClassArt} art=${art} cls=${build.class} ascId=${ascIdOf(data, build)} size=${780} className="scene-art" />
        <p class="scene-who">${character.name}, ${t('{0} lygis', character.level)}${zoneName ? `, ${zoneName}` : ''}</p>
        ${main ? html`
          <div class="scene-main">
            ${main.pic && html`<span class="scene-pic" tabindex="0" ...${hover(...main.tip)}>${main.pic(first.type === 'gem' ? 92 : 104)}</span>`}
            <div>
              <h1>${main.title}</h1>
              <p class="scene-why">${main.why}</p>
              ${main.way && html`<p class="scene-way">${main.way}</p>`}
              ${main.how && html`<p class="scene-how">${main.how}</p>`}
              ${main.list && html`<ul class="scene-list">${main.list.map((l) => html`<li>${l}</li>`)}</ul>`}
              ${go.hint && first.type === 'here' && html`<p class="scene-how">${go.hint.text}</p>`}
              <div class="scene-acts">
                ${main.done && html`<button class="btn btn-main" onClick=${main.onDone}>${main.done}</button>`}
                <button class=${cx('btn', !main.done && 'btn-main')} onClick=${() => openPage(main.page)}>${main.pageText}</button>
                ${main.auto && html`<span class="muted">${main.auto}</span>`}
                ${main.seen && html`<span class="muted">${t('Šitoje zonoje jau buvai, gal jau pasiėmei.')}</span>`}
              </div>
            </div>
          </div>` : html`
          <div class="scene-main"><div><h1>${t('Viskas padaryta')}</h1><p class="scene-why">${t('Žaisk toliau. Kitas žingsnis atsiras, kai pakelsi lygį arba įeisi į naują zoną.')}</p></div></div>`}
      </section>

      ${ahead.length > 0 && html`
        <section class="road-wrap">
          <h2>${t('Kas laukia')}</h2>
          <ol class="road">
            <li class="stop is-now"><span class="stop-level">${character.level}</span><span class="stop-pics"><${ClassArt} art=${art} cls=${build.class} ascId=${ascIdOf(data, build)} size=${46} /></span><span class="stop-names"><span>${t('tu dabar')}</span></span></li>
            ${ahead.map((s) => html`<${Stop} key=${s.level} stop=${s} data=${data} />`)}
          </ol>
        </section>`}

      <div class="now-cols">
        <section>
          <h2>${t('Paskui')}</h2>
          ${rest.length === 0 && html`<p class="muted">${t('Daugiau nieko skubaus.')}</p>`}
          ${rest.slice(0, 5).map((m, i) => { const d = describe(m, ctx); return html`
            <div class="then" key=${i}>
              <span class="then-pic" ...${d.tip ? hover(...d.tip) : {}}>${d.pic ? d.pic(m.type === 'gem' ? 34 : 40) : html`<i class="pin" />`}</span>
              <div><button class="then-title" onClick=${() => openPage(d.page)}>${d.title}</button><p>${d.why}</p></div>
              ${d.done && html`<button class="btn btn-s" onClick=${d.onDone}>${d.done}</button>`}
            </div>`; })}
        </section>

        <section>
          <h2>${t('Svarbu žinoti')}</h2>
          <ul class="know">
            ${lost.rewards.length > 0 && html`<li class="is-lost"><b>${t('Palikai nuolatinių atlygių: {0}', lost.rewards.length)}</b>
              ${lost.rewards.slice(0, 3).map((r) => `${r.reward.replace(/:$/, '')} (${r.area})`).join(', ')}. <button class="link" onClick=${() => openPage('campaign')}>${t('Visas sąrašas')}</button></li>`}
            ${lost.extraPoints > 0 && html`<li class="is-lost"><b>${t('Taškai ne pagal build\'ą: {0}', lost.extraPoints)}</b> ${t('Grąžinti gali pas The Hooded One mieste už auksą.')} <button class="link" onClick=${() => openPage('tree')}>${t('Kurie?')}</button></li>`}
            ${sit.gear.some((i) => i.key === 'empty') && html`<li><b>${t('Parodyk programai savo daiktus')}</b> ${t('Tada ji pasakys, ką keisti ir ar rastas daiktas geresnis.')} <button class="link" onClick=${() => openPage('gear')}>${t('Kaip?')}</button></li>`}
            ${sit.bosses.slice(0, 1).map((b) => html`<li key="boss"><b>${t('Šios zonos bosas: {0}', b.name)}</b> ${b.danger} ${b.tip}${charmFor(b) ? ` ${t('Charm\'as: {0}.', charmFor(b))}` : ''}</li>`)}
            ${sit.ahead.slice(0, 1).map((b) => html`<li key="ahead"><b>${t('Toliau laukia bosas: {0}', b.name)}</b> ${b.prepare ?? b.danger}${charmFor(b) ? ` ${t('Charm\'as: {0}.', charmFor(b))}` : ''}${b.level > character.level ? ` ${t('Jo zona {0} lygio, o tu {1}: pirma pakelk lygį.', b.level, character.level)}` : ''}</li>`)}
            ${!sit.loadout.lifeFlask && character.level >= 4 && html`<li key="flask"><b>${t('Life flask tavo lygiui: {0}', `${flaskFor(character.level).now[1]} Life Flask`)}</b> ${flaskFor(character.level).next ? t('Kitas – {0} nuo {1} lygio. Senas flask\'as gydo per mažai.', flaskFor(character.level).next[1], flaskFor(character.level).next[0]) : ''}</li>`}
            ${weapon && html`<li ...${hover('item', { item: weapon.now, cls: weapon.cls, next: weapon.next })}><b>${t('Ginklas: {0}', weapon.now.name)}</b> ${t('Tai geriausia bazė tavo lygiui. Senesnė reiškia mažiau žalos.')}</li>`}
            ${missingGems > 0 && html`<li><b>${t('Nepažymėtų gem\'ų: {0}', missingGems)}</b> ${t('Pažymėk, kuriuos turi, ir čia liks tik trūkstami.')} <button class="link" onClick=${() => openPage('skills')}>${t('Pažymėti')}</button></li>`}
            ${build.weakPoints.slice(0, 1).map((w) => html`<li key="weak"><b>${t('Silpna build\'o vieta')}</b> ${w}</li>`)}
            ${go.advice.slice(0, 2).map((a, i) => html`<li key=${i}>${a.text}</li>`)}
          </ul>
        </section>
      </div>
    </div>`;
}
