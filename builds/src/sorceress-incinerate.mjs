// Sorceress: Incinerate ignite that compounds while you channel, Chronomancer. Time Freeze holds the boss still, Frostflame Nova repeats the ignite.
// Authoring file – `node tools/make-build.mjs` turns it into builds/sorceress-incinerate.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// `item` is the game item class (and armour kind) whose picture and base the app shows for the row.
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const STAFF = T('Lazda (1 set)', 'Staff (set 1)');
const SWAP = T('Lazdelė ir skydas (2 set)', 'Wand and shield (set 2)');
const RINGS = T('Žiedai', 'Rings');
const AMULET = T('Amuletas', 'Amulet');

export default {
  id: 'sorceress-incinerate',
  name: 'Incinerate Time Freeze – Chronomancer',
  class: 'Sorceress',
  ascendancy: 'Chronomancer',
  checkedOn: '2026-12-20',
  revision: 2,
  style: 'boss',
  ratings: { boss: 5, clear: 3, safety: 4, ease: 2, budget: 3 },
  bossNote: T(
    'Sustabdai bosą su Time Freeze ir degini: Incinerate ugnis stiprėja, kol laikai mygtuką. Ignatius įraše Arbiter of Divinity su maždaug 2 Divine įranga krenta per kokias 10 sekundžių (laiką skaičiavau iš vaizdo, gali būti ne visa kova). Tą patį derinį Sekhemas bosams rodo ir GL1TCH3D.',
    "You stop the boss with Time Freeze and burn it: the Incinerate fire grows while you hold the button. In Ignatius's video Arbiter of Divinity falls in about 10 seconds on roughly 2 Divines of gear (I timed it from the footage, and it may not be the whole fight). GL1TCH3D shows the same combo for Sekhemas bosses.",
  ),
  summary: T(
    "Bosų naikintoja, kuri sustabdo laiką. Kampaniją pereini su Ice Nova ir Snap, nuo 31 lygio bosus degini su Incinerate, o žemėlapiuose priešus nusineša degantis Tornado. Saugi, bet reikalauja išmokti rotaciją.",
    'A boss killer that stops time. You go through the campaign with Ice Nova and Snap, burn bosses with Incinerate from level 31, and in maps a burning Tornado carries enemies away. Safe, but you have to learn the rotation.',
  ),
  playstyle: [
    T('Kampanija, būriai: Ice Nova užšaldo, Snap susprogdina ir palieka Cold Infusion kitai Ice Nova.', 'Campaign, packs: Ice Nova freezes, Snap blows them up and leaves a Cold Infusion for the next Ice Nova.'),
    T('Incinerate naudoja kurą. Jis kaupiasi, kai leidi maną bet kokiems skill\'ams: 20 lygio gem\'ui pilnam bakui reikia apie 2500 manos.', 'Incinerate runs on fuel. You gain it by spending mana on any skill: at gem level 20 a full tank takes about 2500 mana.'),
    T('Prieš bosą: pakartok Despair, kol kuras pilnas. Tada Sigil of Power ir dar kartą Despair.', 'Before a boss: repeat Despair until the fuel is full. Then Sigil of Power and Despair once more.'),
    T('Bosas atsirado: Time Freeze, pilnas Incinerate iki kuro pabaigos, gale Frostflame Nova.', 'The boss appears: Time Freeze, a full Incinerate until the fuel runs out, then Frostflame Nova.'),
    T('Frostflame Nova visada paskutinė: ji atnaujina degimą, bet kol jis baigsis, naujo uždegti negalėsi.', 'Frostflame Nova always comes last: it renews the burn, but you cannot add a new one until it ends.'),
    T('Bosas dar gyvas: Time Snap atstato Time Freeze, ir viską kartoji.', 'Boss still alive: Time Snap resets Time Freeze and you do it all again.'),
    T("Žemėlapiuose nuo 65 lygio: trumpai spustelk Incinerate, kad liktų degi žemė, ir paleisk per ją Tornado.", 'In maps from level 65: tap Incinerate to leave burning ground, then send Tornado through it.'),
  ],
  weakPoints: [
    T("Sudėtinga. Pats autorius rašo, kad nenorint gilintis build'as nepatiks, o komentaruose yra nusivylusių žaidėjų.", "Complicated. The author himself says you will not enjoy it without learning the details, and some players in the comments gave up on it."),
    T('Iki Time Freeze (paskutinis ascendancy) boso sustabdyti negali. Iki tol jį užšaldyk su Ice Nova.', 'Until Time Freeze (the last ascendancy) you cannot stop a boss. Freeze it with Ice Nova until then.'),
    T('Frostflame Nova ir Powered by Verisium brangsta: gruodžio 20 d. vienas žaidėjas rašė apie 3–5 Divine už kiekvieną.', 'Frostflame Nova and Powered by Verisium keep getting more expensive: on December 20 one player wrote 3–5 Divines each.'),
    T('Time Freeze kaskart trumpėja perpus, jei tą patį bosą stabdai dažniau nei kas 30 sekundžių.', 'Time Freeze lasts half as long each time you use it on the same boss within 30 seconds.'),
    T('Su Fireflower pats gauni Fire žalos uždegdamas priešus. Be recoup ir Sacrosanctum ji pavojinga: Ignatius pataria turėti apie 60% recoup. Phased Form čia nepadeda – PaintMasterPoE rašo, kad jis veikia tik priešų smūgiams.', 'With Fireflower you take fire damage whenever you ignite enemies. Without recoup and Sacrosanctum it is dangerous: Ignatius advises about 60% recoup. Phased Form does not help here: PaintMasterPoE writes that it only works on enemy hits.'),
    T('Būrius valo lėčiau už bosus. Greitas variantas, autoriaus skaičiavimu, kainuoja 100+ Divine.', 'It clears packs slower than it kills bosses. The fast version costs 100+ Divines by the author\'s count.'),
  ],
  credits: [
    { who: 'Ignatius', what: T("visas build'as: etapai, gem'ai, medis, bosų rotacija", 'the whole build: stages, gems, tree, boss rotation'), url: 'https://mobalytics.gg/poe-2/builds/incinerate-frostflame-nova-oil-grenade-chronomancer' },
    { who: 'Ignatius (YouTube)', what: T('Arbiter of Divinity su pigia įranga, mechanikų paaiškinimas', 'Arbiter of Divinity on cheap gear, how the mechanics work'), url: 'https://www.youtube.com/watch?v=5sg3xBanwjY' },
    { who: 'GL1TCH3D', what: T('tas pats Time Freeze ir Incinerate derinys Sekhemas bosams', 'the same Time Freeze and Incinerate combo for Sekhemas bosses'), url: 'https://mobalytics.gg/poe-2/profile/gl1tch3d/builds/1-0-sekh-carry-chrono-incinerate' },
    { who: 'PaintMasterPoE', what: T('Phased Form veikia tik priešų smūgiams', 'Phased Form only works on enemy hits'), url: 'https://mobalytics.gg/poe-2/builds/paintmaster-lich-comet-recoup' },
    { who: 'PoE2DB', what: T("gem'ų kategorijos ir daiktų lygiai", 'gem categories and item levels'), url: 'https://poe2db.tw/us/Scouring_Flame' },
  ],
  sourceNote: T(
    "Gem'ai, rotacija ir medžio kryptis – iš Ignatius gido. Ascendancy tvarką parinkau pagal tai, kas naudinga kampanijoje. Taškų kelią apskaičiavo programa, Weapon Set taškai sudėti į vieną eilę, tekstai parašyti iš naujo, žaidime build'as netikrintas.",
    "Gems, rotation and tree direction come from Ignatius's guide. I set the ascendancy order by what helps in the campaign. This app computed the path, Weapon Set points are folded into one line, the texts were written from scratch, and the build has not been tested in game.",
  ),

  targets: [
    'Raw Power', 'Elemental Force', 'Potent Incantation', 'Overexposure', 'Stormbreaker', 'Empowering Infusions', 'Slow Burn', 'Ruin',
    'Enhanced Barrier', 'Patient Barrier', 'Burnout', 'Immolation', 'Blackflame Covenant', 'Void', 'Whispers of Doom', 'Wither Away',
    'Pure Chaos', 'Master of Hexes', 'Lingering Whispers', 'Focused Channel', 'Glazed Flesh',
  ],
  ascendancyTargets: ['Quicksand Hourglass', 'Phased Form', 'Unbound Encore', 'Ultimate Command'],
  ascendancySteps: [
    { node: 'Quicksand Hourglass', choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Duoda Sands of Time: greitesni burtai ir didesnis jų plotas. Labai padeda Ice Nova.', 'Grants Sands of Time: faster spells and a bigger area. A great help for Ice Nova.') },
    { node: 'Phased Form', choice: '', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('30% mažiau gaunamos žalos. Ta dalis ateina po 4 sekundžių, tad spėji atsigauti.', '30% less damage taken. That part arrives 4 seconds later, which gives you time to recover.') },
    { node: 'Unbound Encore', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T("Duoda Time Snap: atstato kitų skill'ų cooldown. Be jo iki Time Freeze neprieisi.", 'Grants Time Snap, which resets the cooldowns of your other skills. You need it to reach Time Freeze.') },
    { node: 'Ultimate Command', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Duoda Time Freeze: bosas sustoja, o tu ramiai degini. Nuo čia build\'as pilnas.', 'Grants Time Freeze: the boss stands still while you burn it. The build is complete from here.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Intelligence. Strength – tik tiek, kiek prašo Searing Flame, o nuo 41 lygio dar truputį Tornado.',
    'Take Intelligence on attribute points. Strength only as much as Searing Flame asks for, and a bit more for Tornado at level 41.',
  ),

  rewardChoices: {
    'a2-relic-altar': 0,
    'a3-venom-draught': 2,
    'a4-tribal-medicine': 0,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 1,
    'a4-goddess-of-justice': 1,
  },
  areaNotes: {
    G1_5: T('The Rust King duoda Uncut Skill Gem – pjauk Snap arba Essence Drain.', 'The Rust King drops an Uncut Skill Gem: cut Snap or Essence Drain.'),
    G1_12: T('The King in the Mists: +30 Spirit. Įsijunk Arctic Armour.', 'The King in the Mists: +30 Spirit. Turn on Arctic Armour.'),
    G1_14: T('14 lygis: Ember Fusillade ir Orb of Storms bosams.', 'Level 14: Ember Fusillade and Orb of Storms for bosses.'),
    G2_2: T('Balbala čia duoda Barya – su ja Trial of the Sekhemas.', 'Balbala gives you the Barya here, the key to the Trial of the Sekhemas.'),
    G2_13: T('Pirmas ascendancy: Chronomancer → Quicksand Hourglass.', 'First ascendancy: Chronomancer → Quicksand Hourglass.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo Trial of Chaos.', 'Xyclucian drops the Ultimatum for the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Įsijunk Siphon Elements.', 'Ignagduk: +30 Spirit. Turn on Siphon Elements.'),
    G3_10: T('Antras ascendancy: Phased Form.', 'Second ascendancy: Phased Form.'),
    G5_8_2: T('The Blighted: +40 Spirit. Pasiruošk vietą Blasphemy.', 'The Blighted: +40 Spirit. That is your room for Blasphemy.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: šaldyk ir sprogdink', 'Act 1: freeze and blow up'),
      skills: [
        S('Ice Nova', ['Magnified Area I', 'Ice Bite I'], T('Pagrindinis būriams. Stovėk arti.', 'Your main skill for packs. Stand close.')),
        S('Snap', ['Rapid Casting I', 'Unleash'], T('Ant užšalusių. Palieka Cold Infusion.', 'On frozen enemies. Leaves a Cold Infusion.'), 6),
        S('Essence Drain', ['Swift Affliction I', 'Zenith I'], T('Bosams: mesk ir bėgiok.', 'For bosses: cast it and keep moving.'), 6),
        S('Contagion', ['Unleash'], T('Kol neturi Snap – būriams.', 'For packs until you have Snap.')),
        S('Frost Bomb', ['Short Fuse I'], T('Bosams: mažina atsparumus, duoda Cold Infusion.', 'For bosses: lowers resistances and gives a Cold Infusion.')),
        S('Arctic Armour', [], T('Nuolatinis, 30 Spirit.', 'Persistent, 30 Spirit.'), 11),
      ],
      gear: [
        G(T('Lazdelė ir focus', 'Wand and focus'), 'Wand,Focus', T('+ Spell Skill lygiai, Spell Damage', '+ Spell Skill levels, Spell Damage'), T('Tikrink parduotuves po kiekvieno lygio.', 'Check vendors after every level.')),
        G(T('Batai', 'Boots'), 'Boots:int', T('Movement Speed', 'Movement Speed')),
        G(T('Šarvai', 'Body armour'), 'Body Armour:int', T('Life, Cold Resistance', 'Life, Cold Resistance')),
      ],
      notes: T('Snap support\'ai pradžioje nesvarbūs, pirma dėk juos į Ice Nova.', 'Supports on Snap do not matter early. Put them into Ice Nova first.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: Ember Fusillade bosams', 'Act 2: Ember Fusillade for bosses'),
      skills: [
        S('Ice Nova', ['Magnified Area I', 'Ice Bite I']),
        S('Snap', ['Rapid Casting I', 'Unleash']),
        S('Ember Fusillade', ['Concentrated Area', 'Rapid Casting I'], T('Bosams: sukrauk 7 žarijas virš Orb of Storms ir paleisk.', 'For bosses: stack 7 embers on top of Orb of Storms and release.')),
        S('Orb of Storms', ['Rapid Casting I'], T('Padėk pirmą: duoda Lightning Infusion.', 'Place it first: gives a Lightning Infusion.')),
        S('Essence Drain', ['Swift Affliction I', 'Zenith I']),
        S('Frost Bomb', ['Short Fuse I', 'Potent Exposure']),
        S('Elemental Weakness', ['Magnified Area I', 'Prolonged Duration I'], T('Bosams.', 'For bosses.'), 22),
        S('Arctic Armour'),
      ],
      gear: [
        G(T('Lazdelė ir focus', 'Wand and focus'), 'Wand,Focus', T('+ Spell lygiai, Spell Damage, Cast Speed', '+ Spell levels, Spell Damage, Cast Speed')),
        G(RINGS, 'Ring', T('Atsparumai, mana', 'Resistances, mana')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), 'Body Armour:int,Helmet:int', T('Life, Lightning Resistance', 'Life, Lightning Resistance'), T('Žaibo atsparumas – prieš Jamanra.', 'The lightning resistance is for Jamanra.')),
      ],
      notes: T('Pasistenk pasiekti 31 lygį prieš Jamanra: su Incinerate kova daug lengvesnė.', 'Try to reach level 31 before Jamanra: the fight is much easier with Incinerate.'),
    },
    {
      fromLevel: 31, toLevel: 40, title: T('Act 3: Incinerate įsijungia', 'Act 3: Incinerate arrives'),
      skills: [
        S('Incinerate', ['Burgeon I', 'Concentrated Area', 'Searing Flame II'], T('Bosams. Kai bosas užšąla, laikyk iki kuro pabaigos.', 'For bosses. Once the boss freezes, hold it until the fuel is gone.')),
        S('Ice Nova', ['Magnified Area I', 'Ice Bite I', 'Freeze']),
        S('Snap', ['Rapid Casting I', 'Unleash'], T('Bosui nenaudok, kol degini: Snap suvartoja užšalimą.', 'Do not use it on a boss while you burn it: Snap eats the freeze.')),
        S('Ember Fusillade', ['Concentrated Area', 'Rapid Casting I']),
        S('Orb of Storms', ['Rapid Casting I']),
        S('Frost Bomb', ['Short Fuse I', 'Potent Exposure']),
        S('Elemental Weakness', ['Magnified Area I', 'Prolonged Duration I'], T('Prieš bosą kartok: mažina atsparumus ir pildo kurą.', 'Repeat it before a boss: lowers resistances and fills your fuel.')),
        S('Arctic Armour'),
        S('Siphon Elements', [], T('Po antro +30 Spirit. Deginimas palieka Fire Infusions.', 'After the second +30 Spirit. Burning enemies leave Fire Infusions.'), 40),
      ],
      gear: [
        G(T('Lazda', 'Staff'), 'Staff', T('+ Fire arba Spell lygiai, Spell Damage', '+ Fire or Spell levels, Spell Damage'), T('Incinerate lygis svarbiausias: kiekvienas prideda apie 15%.', 'Incinerate levels matter most: each one adds about 15%.')),
        G(T('Šarvai', 'Armour'), 'Body Armour:int,Helmet:int', T('Life, atsparumai', 'Life, resistances')),
        G(AMULET, 'Amulet', T('+ Spell Skill lygiai', '+ Spell Skill levels')),
      ],
      notes: T('Trial of Chaos: Phased Form.', 'Trial of Chaos: Phased Form.'),
    },
    {
      fromLevel: 41, toLevel: 64, title: T('Act 4–6: Tornado ir Frostflame Nova', 'Act 4–6: Tornado and Frostflame Nova'),
      skills: [
        S('Incinerate', ['Burgeon II', 'Concentrated Area', 'Searing Flame III'], T('Bosams – pilnas laikymas. Būriams – tik spustelėk, kad užsidegtų žemė.', 'On bosses hold it fully. For packs just tap it to set the ground on fire.')),
        S('Tornado', ['Magnified Area II', 'Acrimony'], T('Žemo lygio: žalą pasiima iš degančios žemės. Nekelk jo lygio.', 'Keep it at a low level: it takes its damage from the burning ground.')),
        S('Living Bomb', ['Rapid Casting I', 'Magnified Area I'], T('Duoda Fire Infusion degančiai žemei.', 'Gives the Fire Infusion you need for burning ground.')),
        S('Ice Nova', ['Magnified Area I', 'Ice Bite I', 'Freeze']),
        S('Snap', ['Rapid Casting I', 'Unleash']),
        S('Frostflame Nova', ['Magnified Area I', 'Efficiency I'], T('Kai gausi. Užtenka pirmo lygio ir trupučio Runic Ward.', 'Once you find it. Level one and a little Runic Ward are enough.')),
        S('Frost Bomb', ['Short Fuse I', 'Potent Exposure']),
        S('Elemental Weakness', ['Magnified Area I', 'Prolonged Duration I']),
        S('Sigil of Power', ['Rapid Casting I', 'Prolonged Duration II'], T('Duoda Chiming Staff. Stovėk viduje, kai degini.', 'Granted by Chiming Staff. Stand in it while you burn.')),
        S('Siphon Elements', ['Harmonic Remnants II']),
      ],
      gear: [
        G(T('Lazda', 'Staff'), 'Staff', T('Chiming Staff, + Fire arba Spell lygiai', 'Chiming Staff, + Fire or Spell levels')),
        G(T('Batai arba pirštinės', 'Boots or gloves'), 'Boots,Gloves', T('Runeforged su Runic Ward', 'Runeforged with Runic Ward'), T('Bent vienas toks daiktas – Frostflame Nova.', 'At least one such item, for Frostflame Nova.')),
        G(RINGS, 'Ring', T('Atsparumai, mana, Cast Speed', 'Resistances, mana, Cast Speed')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), 'Body Armour:int,Helmet:int', T('Energy Shield, life, atsparumai', 'Energy Shield, life, resistances')),
      ],
      notes: T('Blackflame Covenant medyje imk tik apie 65 lygį, kai pereini prie kito etapo: jis ugnį paverčia chaos žala.', 'Take Blackflame Covenant on the tree only around level 65, when you move to the next stage: it turns your fire into chaos damage.'),
    },
    {
      fromLevel: 65, toLevel: 79, title: T('Pirmi žemėlapiai: chaos ugnis', 'First maps: chaos fire'),
      skills: [
        S('Incinerate', ['Scouring Flame', 'Considered Casting', 'Concentrated Area', 'Burgeon II'], T('1 set. Neturi Runic Ward – vietoj Scouring Flame dėk Searing Flame III. Abu kartu netelpa, jų kategorija ta pati.', 'Set 1. No Runic Ward? Use Searing Flame III instead of Scouring Flame. You cannot use both, they share a category.')),
        S('Tornado', ["Morgana's Tempest", 'Acrimony', 'Magnified Area II', 'Rapid Casting II'], T("Su Morgana's Tempest jis skrenda pirmyn, o ne stovi vietoje.", "With Morgana's Tempest it flies forward instead of standing still.")),
        S('Powered by Verisium', ['Efficiency II', 'Rapid Casting II'], T('Duoda Infusions žemėlapio pradžiai. Per brangu – naudok Living Bomb.', 'Gives Infusions at the start of a map. Too expensive? Use Living Bomb.')),
        S('Despair', ['Magnified Area II', 'Heightened Curse', 'Prolonged Duration II'], T('Pildo kurą ir mažina Chaos Resistance.', 'Fills your fuel and lowers Chaos Resistance.')),
        S('Frostflame Nova', ['Rapid Casting I', 'Freeze'], T('Pabaigai. Nekelk lygio.', 'As the finisher. Do not level it.')),
        S('Sigil of Power', ['Magnified Area II', 'Prolonged Duration II', 'Efficiency I']),
        S('Time Snap', ['Rapid Casting II', 'Cooldown Recovery II'], T('Po trečio ascendancy.', 'After the third ascendancy.'), 66),
        S('Time Freeze', ['Prolonged Duration II', 'Magnified Area II', 'Second Wind I', 'Rapid Casting II'], T('Po ketvirto ascendancy; 72 lygis – mano spėjimas.', 'After the fourth ascendancy; level 72 is my estimate.'), 72),
        S('Blasphemy', ['Slow Potency'], T('Viduje – Temporal Chains: priešai aplink vos juda.', 'Temporal Chains goes inside: enemies around you barely move.')),
        S('Withering Presence', ['Prolonged Duration I']),
        S('Siphon Elements', ['Harmonic Remnants II', 'Abundant Remnants II'], T('Kai iš įrangos turi dar 20 Spirit.', 'Once gear gives you 20 more Spirit.')),
      ],
      gear: [
        G(STAFF, 'Staff', T('Chiming Staff: + lygiai, more Spell Damage', 'Chiming Staff: + levels, more Spell Damage'), T("Tik Incinerate ir Sigil of Power.", 'Only for Incinerate and Sigil of Power.')),
        G(SWAP, 'Wand,Targe', T("Lazdelė su Cast Speed ir Arvil's Wheel", "A wand with Cast Speed and Arvil's Wheel"), T("Visiems kitiems skill'ams: ilgiau veikia Time Freeze ir Despair.", 'For every other skill: Time Freeze and Despair last longer.')),
        G(AMULET, 'Amulet', T('Fireflower (52 lygis), kuo daugiau + Fire lygių', 'Fireflower (level 52) with as many + Fire levels as you can get'), T('Pigiausias būdas pakelti Incinerate.', 'The cheapest way to raise Incinerate.')),
        G(RINGS, 'Ring', T('Blackflame (20 lygis) ir vienas su atsparumais', 'Blackflame (level 20) and one with resistances'), T('Ieškok kuo mažesnio Ignite trukmės minuso.', 'Look for the smallest penalty to Ignite duration.')),
        G(T('Šarvai', 'Body armour'), 'Body Armour:str_int', T('Sacrosanctum (67 lygis)', 'Sacrosanctum (level 67)'), T('Dalis gautos žalos grįžta kaip life ir Energy Shield.', 'Part of the damage you take comes back as life and Energy Shield.')),
      ],
      notes: T("65 lygyje išimk Ice Nova ir Snap: visa tavo ugnis dabar chaos, tad šaltis nebetinka. Visus skill'us, išskyrus Incinerate ir Sigil of Power, priskirk 2 set'ui.", 'At level 65 take out Ice Nova and Snap: all your fire is chaos now, so cold no longer fits. Assign every skill except Incinerate and Sigil of Power to set 2.'),
    },
    {
      fromLevel: 80, toLevel: 100, title: T('T15 ir pinnacle bosai', 'T15 and pinnacle bosses'),
      skills: [
        S('Incinerate', ['Scouring Flame', 'Considered Casting', 'Fire Mastery', 'Concentrated Area', 'Burgeon II'], T('Kiekvienas papildomas lygis čia vertingesnis už beveik viską kitą.', 'Every extra level here is worth more than almost anything else.')),
        S('Time Freeze', ['Prolonged Duration II', 'Magnified Area II', 'Second Wind I', 'Rapid Casting II'], T('Iškart bosui atsiradus.', 'As soon as the boss appears.')),
        S('Time Snap', ['Rapid Casting II', 'Cooldown Recovery II'], T('Jei boso neužteko vieno kuro bako.', 'If one tank of fuel was not enough.')),
        S('Frostflame Nova', ['Rapid Casting II', 'Freeze'], T('Prieš pat baigiantis degimui.', 'Right before the burn ends.')),
        S('Despair', ['Magnified Area II', 'Heightened Curse', 'Prolonged Duration II', 'Chaos Mastery']),
        S('Sigil of Power', ['Magnified Area II', 'Prolonged Duration II', 'Efficiency II'], T('Pilna krauna 56% daugiau spell žalos.', 'Fully stacked it gives 56% more spell damage.')),
        S('Tornado', ["Morgana's Tempest", 'Acrimony', 'Magnified Area II', 'Rapid Casting II', 'Swift Affliction II']),
        S('Thunderstorm', ['Stormfire', 'Prolonged Duration II', 'Withering Touch'], T('Krauna Withered ant boso.', 'Stacks Withered on the boss.')),
        S('Powered by Verisium', ['Efficiency II', 'Rapid Casting II']),
        S('Blasphemy', ['Slow Potency', 'Ritualistic Curse'], T('Viduje – Temporal Chains. Heightened Curse čia dėk tik turėdamas daug Spirit: jis pabrangina Blasphemy.', 'Temporal Chains goes inside. Add Heightened Curse only with plenty of Spirit: it makes Blasphemy cost more.')),
        S('Withering Presence', ['Prolonged Duration II', 'Chaos Mastery']),
        S('Siphon Elements', ['Abundant Remnants II', 'Harmonic Remnants II']),
      ],
      gear: [
        G(STAFF, 'Staff', T('Chiming Staff: + Fire ir Spell lygiai, more Spell Damage', 'Chiming Staff: + Fire and Spell levels, more Spell Damage')),
        G(SWAP, 'Wand,Targe', T("Lazdelė su Cast Speed ir Arvil's Wheel", "A wand with Cast Speed and Arvil's Wheel")),
        G(T('Jewel', 'Jewels'), '', T('Magnitude of Damaging Ailments, Ignite Magnitude', 'Magnitude of Damaging Ailments, Ignite Magnitude'), T('Sapphire bazė tinka.', 'A Sapphire base works.')),
        G(T('Diržas', 'Belt'), 'Belt', T('Atsparumai, recoup', 'Resistances, recoup'), T('Blood of the Warrior flask prideda dar recoup.', 'The Blood of the Warrior flask adds more recoup.')),
        G(T('Batai, pirštinės, šalmas', 'Boots, gloves, helmet'), 'Boots:int,Gloves:int,Helmet:int', T('Energy Shield, 75% atsparumai', 'Energy Shield, 75% resistances')),
      ],
      notes: T("Pilnas 5 sekundžių kuras – apie 66 vienas ant kito kraunami uždegimai. Searing Flame III suteikia 150% Ignite Magnitude, Scouring Flame – 50%, bet pirmasis atima 40% smūgio žalos. Jei tas minusas galioja ir degimui, jie lygūs, jei ne – Searing Flame III gerokai stipresnis. Patikrink skaičių žaidime.", 'A full 5-second tank is about 66 ignites stacked on each other. Searing Flame III gives 150% Ignite Magnitude and Scouring Flame 50%, but the first one takes away 40% of hit damage. If that penalty also counts for the burn they are equal, if not Searing Flame III is much stronger. Compare the numbers in game.'),
    },
  ],
};
