// Sorceress: Ice Nova and Snap in the campaign, Spark with automatic Comets in maps, Stormweaver.
// Authoring file – `node tools/make-build.mjs` turns it into builds/sorceress-spark-comet.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// `item` is the game item class (and armour kind) whose picture and base the app shows for the row.
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const STAFF = T('Lazda', 'Staff');
const RINGS = T('Žiedai', 'Rings');
const AMULET = T('Amuletas', 'Amulet');
const BOOTS = T('Batai', 'Boots');

export default {
  id: 'sorceress-spark-comet',
  name: 'Ice Nova into Spark Comet – Stormweaver',
  class: 'Sorceress',
  ascendancy: 'Stormweaver',
  checkedOn: '2026-12-20',
  revision: 2,
  style: 'clear',
  ratings: { boss: 3, clear: 5, safety: 4, ease: 3, budget: 2 },
  bossNote: T(
    'Bosui uždedi Elemental Weakness, Frost Bomb ir Firestorm, o Spark visą laiką kviečia Comet. animeprincess video sako, kad su pilna įranga bosai krenta nuo vieno smūgio, bet tai jos pačios teiginys: kovos laiko nepatikrinau. Gido komentaruose gruodžio 19–20 d. vaizdas kuklesnis: vienas žaidėjas su vidutine įranga nepraeina T8, kitas po 50 Divine build\'ą vertina 6 iš 10. Todėl bosams čia 3, ne 4.',
    'You put Elemental Weakness, Frost Bomb and Firestorm on the boss while Spark keeps calling Comets. In her video animeprincess says that with full gear bosses die in one hit, but that is her own claim: I could not check a fight time. The guide comments of December 19–20 are more modest: one player on mid gear cannot get past T8, another rates the build 6 out of 10 after spending 50 Divines. That is why bosses get a 3 here, not a 4.',
  ),
  summary: T(
    'Nuo Act 1 užšaldai būrį su Ice Nova ir susprogdini su Snap. Žemėlapiuose Spark užšaldo priešus dar už ekrano, o Comet ant jų krenta pati. Greičiausia Sorceress žemėlapiams, tik pilnai versijai reikia brangių daiktų.',
    'From Act 1 on you freeze a pack with Ice Nova and blow it up with Snap. In maps Spark freezes enemies before you see them and Comets fall on them by themselves. The fastest Sorceress for maps, but the full version needs expensive items.',
  ),
  playstyle: [
    T('Kampanija: įbėk į būrį, Ice Nova, tada Snap į užšalusius. Snap palieka Cold Infusion, su ja kita Ice Nova daug didesnė.', 'Campaign: run into the pack, Ice Nova, then Snap on the frozen ones. Snap leaves a Cold Infusion that makes the next Ice Nova much bigger.'),
    T('Kampanijos bosai: Frost Bomb ir Elemental Weakness, tada Frost Wall po bosu ir Snap, kai jis užšąla.', 'Campaign bosses: Frost Bomb and Elemental Weakness, then Frost Wall under the boss and Snap once it freezes.'),
    T('Žemėlapiai: kaitaliok Orb of Storms ir Spark. Spark skrenda priekyje ir šaldo, Comet krenta pati.', 'Maps: alternate Orb of Storms and Spark. Spark flies ahead and freezes, Comet falls on its own.'),
    T('Dideliems būriams trumpam padėk Mana Tempest: Spark šakojasi, bet mana greitai tirpsta.', 'For big packs drop Mana Tempest for a moment: Spark splits, but your mana melts.'),
    T('Žemėlapių bosai, prieš pasirodant: Elemental Weakness ir Sigil of Power. Po to: Frost Bomb, Firestorm, Orb of Storms, Spark ir vėl Orb bei Spark.', 'Map bosses, before they appear: Elemental Weakness and Sigil of Power. After that: Frost Bomb, Firestorm, Orb of Storms, Spark, then repeat Orb and Spark.'),
  ],
  weakPoints: [
    T('Kampanijoje turi būti arti priešų. Pirma užšaldyk, tik tada stovėk vietoje.', 'In the campaign you have to be close to enemies. Freeze first, stand still second.'),
    T("Du skirtingi build'ai: 65 lygyje keiti pagrindinius gem'us ir kelis pasyvus.", 'Two builds in one: at level 65 you change your main gems and some passives.'),
    T('Cast on Elemental Ailment kainuoja 100 Spirit. Su Mana Remnants ir Atmospheric Mana reikia 160, tad be Spirit ant šarvų ir amuleto neišeis.', 'Cast on Elemental Ailment costs 100 Spirit. With Mana Remnants and Atmospheric Mana you need 160, so you must have Spirit on body armour and amulet.'),
    T('Su vidutine įranga žala maža: komentaruose vienas žaidėjas rašo, kad kiti build\'ai su puse tiek investicijų padaro dvigubai daugiau. Bosams pigiau ir stipriau – Incinerate.', 'On mid gear the damage is low: one commenter writes that other builds do twice as much for half the investment. For bosses Incinerate is cheaper and stronger.'),
    T('Chaos Inoculation palieka 1 life. Imk ją tik su dideliu Energy Shield, todėl ji medyje paskutinė.', 'Chaos Inoculation leaves you with 1 life. Take it only with a big Energy Shield, which is why it is last on the tree.'),
    T('Elemental Weakness ir Frost Bomb nebeveikia per aukšto lygio priešų. Jų lygį kelk kartu su savo.', 'Elemental Weakness and Frost Bomb stop working on enemies of too high a level. Keep raising their gem level.'),
  ],
  credits: [
    { who: 'animeprincess', what: T("žemėlapių versija: gem'ai, medis, bosų rotacija, Atmospheric Mana", 'the map version: gems, tree, boss rotation, Atmospheric Mana'), url: 'https://mobalytics.gg/poe-2/builds/spark-comet-stormweaver-endgame-guide' },
    { who: 'animeprincess (YouTube)', what: T('video ir teiginys apie bosus', 'video and the claim about bosses'), url: 'https://www.youtube.com/watch?v=B3SowxFTZvo' },
    { who: 'animeprincess (starter)', what: T('perėjimas prie Spark po kampanijos', 'the switch to Spark after the campaign'), url: 'https://mobalytics.gg/poe-2/builds/animeprincess-stormweaver-sorc-league-starter' },
    { who: 'Mordarim', what: T('kampanija su Ice Nova, Snap ir Frost Wall', 'the campaign with Ice Nova, Snap and Frost Wall'), url: 'https://mobalytics.gg/poe-2/builds/mordarim-sorceress-ice-nova-snap' },
  ],
  sourceNote: T(
    "Kampanija – Mordarim, žemėlapiai – animeprincess; abu žaidžia Stormweaver, bet jų dalis sujungiau pats. Taškų kelią apskaičiavo programa, Weapon Set taškai sudėti į vieną eilę, tekstai parašyti iš naujo, žaidime build'as netikrintas.",
    'The campaign is from Mordarim, the maps from animeprincess. Both play Stormweaver, but I joined the two parts myself. This app computed the path, Weapon Set points are folded into one line, the texts were written from scratch, and the build has not been tested in game.',
  ),

  targets: [
    'Raw Power', 'Elemental Force', 'Potent Incantation', 'Climate Change', 'Inescapable Cold', 'Endless Blizzard', 'Overexposure',
    'Stormbreaker', 'Everlasting Infusions', 'Secrets of the Orb', 'Practiced Signs', 'Pure Energy', 'Enhanced Barrier',
    'Dampening Shield', 'Melding', 'Efficient Casting', 'Insightfulness', 'Heavy Frost', 'Thin Ice', 'Glaciation', 'Echoing Frost',
    'Echoing Thunder', 'Elemental Equilibrium', 'All Natural', 'Stormcharged', 'Breaking Point', 'Stripped Defences', 'Effervescent',
    'Chaos Inoculation',
  ],
  ascendancyTargets: ["Storm's Recollection", 'Refracted Infusion', 'Strike Twice', 'Shaper of Storms'],
  ascendancySteps: [
    { node: "Storm's Recollection", choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Remnants surenki iš toliau, o surinkti po 3 sekundžių atsiranda dar kartą.', 'You collect Remnants from further away, and they reappear once, 3 seconds after you take them.') },
    { node: 'Refracted Infusion', choice: '', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Surinkęs vieną Infusion gauni ir kitą. Jų niekada netrūks.', 'Every Infusion you collect brings another one. You never run out.') },
    { node: 'Strike Twice', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Priešas gali turėti du tavo Shock vienu metu.', 'An enemy can carry two of your Shocks at once.') },
    { node: 'Shaper of Storms', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Shock uždeda bet kokia tavo žala, taip pat ir šaltis. Tai kviečia Comet.', 'Any damage you deal can Shock, cold included. That is what calls your Comets.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Intelligence. Dexterity ir Strength – tik po kelis taškus, kai support\'as jų prašo.',
    'Take Intelligence on attribute points. Dexterity and Strength only a few points, when a support asks for them.',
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
    G1_5: T('The Rust King duoda Uncut Skill Gem – pjauk Snap.', 'The Rust King drops an Uncut Skill Gem: cut Snap.'),
    G1_12: T('The King in the Mists: +30 Spirit. Įsijunk Mana Remnants.', 'The King in the Mists: +30 Spirit. Turn on Mana Remnants.'),
    G2_2: T('Balbala čia duoda Barya – su ja Trial of the Sekhemas.', 'Balbala gives you the Barya here, the key to the Trial of the Sekhemas.'),
    G2_13: T("Pirmas ascendancy: Stormweaver → Storm's Recollection.", "First ascendancy: Stormweaver → Storm's Recollection."),
    G3_5: T('Xyclucian duoda Ultimatum – su juo Trial of Chaos.', 'Xyclucian drops the Ultimatum for the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Įsijunk Siphon Elements.', 'Ignagduk: +30 Spirit. Turn on Siphon Elements.'),
    G3_10: T('Antras ascendancy: Refracted Infusion.', 'Second ascendancy: Refracted Infusion.'),
    G5_8_2: T('The Blighted: +40 Spirit. Jų prireiks Cast on Elemental Ailment.', 'The Blighted: +40 Spirit. You will need them for Cast on Elemental Ailment.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: Ice Nova ir Snap', 'Act 1: Ice Nova and Snap'),
      skills: [
        S('Ice Nova', ['Ice Bite I', 'Magnified Area I'], T('Pagrindinis. Užšaldo viską aplink.', 'Your main skill. Freezes everything around you.')),
        S('Snap', ['Magnified Area I'], T('Ant užšalusių: sprogimas persimeta kitiems.', 'On frozen enemies: the blast jumps to the others.'), 6),
        S('Frost Bomb', ['Spell Cascade'], T('Bosams: mažina atsparumus ir duoda Cold Infusion.', 'For bosses: lowers resistances and gives a Cold Infusion.')),
        S('Spark', ['Unleash'], T('Iš tolo, kol pavojinga prieiti.', 'From range while it is not safe to go close.')),
        S('Mana Remnants', [], T('Nuolatinis, 30 Spirit. Išsprendžia manos bėdas.', 'Persistent, 30 Spirit. Solves your mana problems.'), 11),
      ],
      gear: [
        G(T('Lazdelė ir focus', 'Wand and focus'), 'Wand,Focus', T('+ Cold arba Spell lygiai, Spell Damage', '+ Cold or Spell levels, Spell Damage')),
        G(BOOTS, 'Boots:int', T('Movement Speed', 'Movement Speed')),
        G(T('Šarvai', 'Body armour'), 'Body Armour:int', T('Life, Energy Shield, Cold Resistance', 'Life, Energy Shield, Cold Resistance')),
      ],
      notes: T('Nuo 6 lygio turi visą ritmą: Ice Nova, Snap, ir toliau.', 'From level 6 you have the whole rhythm: Ice Nova, Snap, move on.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: prakeiksmai bosams', 'Act 2: curses for bosses'),
      skills: [
        S('Ice Nova', ['Ice Bite I', 'Freeze', 'Rapid Casting I']),
        S('Snap', ['Magnified Area I', 'Rising Tempest', 'Efficiency I']),
        S('Frost Bomb', ['Potent Exposure', 'Short Fuse I', 'Cooldown Recovery I']),
        S('Orb of Storms', [], T('Duoda Lightning Infusion.', 'Gives a Lightning Infusion.')),
        S('Elemental Weakness', ['Prolonged Duration I', 'Efficiency I'], T('Bosams kartu su Frost Bomb.', 'For bosses, together with Frost Bomb.'), 22),
        S('Mana Remnants', ['Harmonic Remnants I']),
      ],
      gear: [
        G(STAFF, 'Staff', T('+ Cold Spell lygiai, extra Lightning Damage', '+ Cold Spell levels, extra Lightning Damage'), T('Papildomas žaibas uždeda Shock.', 'The extra lightning applies Shock.')),
        G(AMULET, 'Amulet', T('+ Spell Skill lygiai', '+ Spell Skill levels')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), 'Body Armour:int,Helmet:int', T('Energy Shield, life, Lightning Resistance', 'Energy Shield, life, Lightning Resistance')),
      ],
      notes: T("Trial of the Sekhemas: Storm's Recollection.", "Trial of the Sekhemas: Storm's Recollection."),
    },
    {
      fromLevel: 31, toLevel: 45, title: T('Act 3: Frost Wall bosams', 'Act 3: Frost Wall for bosses'),
      skills: [
        S('Ice Nova', ['Ice Bite I', 'Freeze', 'Rapid Casting I', 'Magnified Area II']),
        S('Snap', ['Magnified Area I', 'Rising Tempest', 'Efficiency I']),
        S('Frost Wall', ['Spell Cascade', 'Rising Tempest', 'Considered Casting'], T('Po pačiu bosu, tada Snap: visi kristalai sprogsta kartu.', 'Right under the boss, then Snap: all the crystals blow up together.')),
        S('Frost Bomb', ['Potent Exposure', 'Short Fuse I', 'Cooldown Recovery I']),
        S('Elemental Weakness', ['Prolonged Duration I', 'Efficiency I']),
        S('Orb of Storms', ['Overabundance I'], T('Lightning Infusion sustiprina Frost Wall.', 'A Lightning Infusion makes Frost Wall stronger.')),
        S('Mana Remnants', ['Harmonic Remnants II']),
        S('Siphon Elements', [], T('Po antro +30 Spirit.', 'After the second +30 Spirit.'), 40),
      ],
      gear: [
        G(STAFF, 'Staff', T('+ Cold Spell lygiai, more Spell Damage', '+ Cold Spell levels, more Spell Damage'), T('Svarbiausias daiktas visoje kampanijoje.', 'The most important item of the campaign.')),
        G(BOOTS, 'Boots:int', T('20%+ Movement Speed', '20%+ Movement Speed')),
        G(RINGS, 'Ring', T('Atsparumai, mana', 'Resistances, mana')),
      ],
      notes: T('Trial of Chaos: Refracted Infusion.', 'Trial of Chaos: Refracted Infusion.'),
    },
    {
      fromLevel: 46, toLevel: 64, title: T('Act 4–6: viskas sprogsta', 'Act 4–6: everything explodes'),
      skills: [
        S('Ice Nova', ['Ice Bite II', 'Freeze', 'Rapid Casting II', 'Magnified Area II'], T('Dažnai užtenka vienos.', 'Often one cast is enough.')),
        S('Snap', ['Magnified Area I', 'Rising Tempest', 'Efficiency I', 'Elemental Focus']),
        S('Frost Wall', ['Spell Cascade', 'Rising Tempest', 'Considered Casting', 'Cooldown Recovery II']),
        S('Frost Bomb', ['Potent Exposure', 'Short Fuse I', 'Cooldown Recovery II']),
        S('Elemental Weakness', ['Prolonged Duration II', 'Efficiency II']),
        S('Orb of Storms', ['Compressed Duration II', 'Overabundance I']),
        S('Mana Tempest', ['Arcane Surge', 'Efficiency II'], T('Neprivalomas. Trumpam, prieš stiprų būrį.', 'Optional. For a moment before a strong pack.')),
        S('Mana Remnants', ['Harmonic Remnants II', 'Abundant Remnants II']),
        S('Siphon Elements', ['Harmonic Remnants II']),
      ],
      gear: [
        G(STAFF, 'Staff', T('+ Cold arba Spell lygiai, more Spell Damage, Cast Speed', '+ Cold or Spell levels, more Spell Damage, Cast Speed')),
        G(T('Šarvai', 'Body armour'), 'Body Armour:int', T('400+ Energy Shield, atsparumai', '400+ Energy Shield, resistances'), T('Toks užtenka iki pirmų žemėlapių.', 'That is enough until the first maps.')),
        G(T('Šalmas, pirštinės', 'Helmet, gloves'), 'Helmet:int,Gloves:int', T('Energy Shield, atsparumai', 'Energy Shield, resistances')),
      ],
      notes: T('Nusipirk Call of the Brotherhood iš anksto: su juo Spark tampa šaltu.', 'Buy Call of the Brotherhood in advance: it turns Spark into a cold skill.'),
    },
    {
      fromLevel: 65, toLevel: 79, title: T('Pirmi žemėlapiai: Spark', 'First maps: Spark'),
      skills: [
        S('Spark', ['Controlled Destruction', 'Considered Casting', 'Rapid Casting II', 'Freeze'], T('Pagrindinis. Su Call of the Brotherhood šaldo iš toli.', 'Your main skill. With Call of the Brotherhood it freezes from far away.')),
        S('Orb of Storms', ['Overabundance II', 'Unleash', 'Considered Casting', 'Arcane Surge'], T('Prieš kiekvieną Spark seriją.', 'Before every round of Spark.')),
        S('Firestorm', ['Rising Tempest', 'Controlled Destruction', 'Considered Casting', 'Deliberation'], T('Bosams ir stipriems priešams.', 'For bosses and tough enemies.')),
        S('Snap', ['Magnified Area I', 'Rising Tempest', 'Elemental Focus']),
        S('Frost Bomb', ['Potent Exposure', 'Rapid Casting II', 'Spell Cascade']),
        S('Elemental Weakness', ['Prolonged Duration II', 'Heightened Curse', 'Focused Curse']),
        S('Mana Tempest', ['Efficiency II', 'Mobility']),
        S('Mana Remnants', ['Harmonic Remnants II', 'Remnant Potency']),
        S('Siphon Elements', ['Harmonic Remnants II']),
        S('Convalescence', ['Cooldown Recovery II', 'Prolonged Duration II'], T('Pavojuje atstato Energy Shield.', 'Restores Energy Shield in danger.')),
      ],
      gear: [
        G(STAFF, 'Staff', T('+ Spell lygiai, more Spell Damage, extra Fire Damage', '+ Spell levels, more Spell Damage, extra Fire Damage'), T('Ugnis uždega priešus, o tai vėliau kviečia Comet.', 'The fire ignites enemies, which later calls your Comets.')),
        G(RINGS, 'Ring', T('Call of the Brotherhood (32 lygis) ir vienas su atsparumais', 'Call of the Brotherhood (level 32) and one with resistances')),
        G(T('Šarvai', 'Body armour'), 'Body Armour:int', T('Energy Shield, Spirit', 'Energy Shield, Spirit')),
        G(AMULET, 'Amulet', T('+ Spell lygiai, Spirit, Cast Speed', '+ Spell levels, Spirit, Cast Speed')),
      ],
      notes: T("Elemental Equilibrium medyje sukeičia Infusions: nuo Orb of Storms gauni Cold, nuo Frost Bomb – Fire. Imk jį tik perėjęs prie Spark.", 'Elemental Equilibrium on the tree swaps your Infusions: Orb of Storms gives Cold, Frost Bomb gives Fire. Take it only after you switch to Spark.'),
    },
    {
      fromLevel: 80, toLevel: 100, title: T('Comet lietus', 'Comet rain'),
      skills: [
        S('Spark', ['Shifting Rapid Casting', 'Controlled Destruction', 'Considered Casting', "Vilenta's Propulsion", 'Ice Bite II'], T('Ice Bite II keisk į Freeze, jei trūksta šaldymo.', 'Swap Ice Bite II for Freeze if you need more freeze.')),
        S('Cast on Elemental Ailment', ['Elemental Focus', 'Spell Cascade', "Uhtred's Augury"], T('100 Spirit. Viduje pirma Snap, po jo Comet, būtent tokia tvarka.', '100 Spirit. Put Snap inside first and Comet after it, in exactly that order.')),
        S('Orb of Storms', ['Overabundance II', 'Unleash', 'Considered Casting', 'Arcane Surge', 'Innervate']),
        S('Firestorm', ['Shifting Rapid Casting', 'Rising Tempest', 'Controlled Destruction', 'Considered Casting', 'Fire Mastery']),
        S('Frost Bomb', ['Shifting Rapid Casting', 'Potent Exposure', 'Cooldown Recovery II', 'Abundant Remnants II'], T("2 set'as.", 'Weapon set 2.')),
        S('Elemental Weakness', ['Focused Curse', 'Heightened Curse', 'Cursed Ground', 'Efficiency II', 'Expanse'], T("2 set'as.", 'Weapon set 2.')),
        S('Sigil of Power', ['Prolonged Duration II', 'Magnified Area II'], T('Duoda Chiming Staff antrame set\'e.', 'Granted by a Chiming Staff in set 2.')),
        S('Mana Tempest', ['Shifting Rapid Casting', 'Cooldown Recovery II', 'Efficiency II', 'Reprieve']),
        S('Mana Remnants', ['Harmonic Remnants II', 'Abundant Remnants II', 'Remnant Potency', 'Atmospheric Mana'], T('Atmospheric Mana (+30 Spirit): neseniai nukritęs iki Low Mana, gali burti ir be manos.', 'Atmospheric Mana (+30 Spirit): if you were on Low Mana a moment ago, you can keep casting with no mana.')),
      ],
      gear: [
        G(STAFF, 'Staff', T('+ Spell lygiai, more Spell Damage, extra Fire arba Cold', '+ Spell levels, more Spell Damage, extra Fire or Cold')),
        G(T('Lazda (2 set)', 'Staff (set 2)'), 'Staff', T('Chiming Staff su Exposure Effect', 'Chiming Staff with Exposure Effect')),
        G(T('Šarvai, amuletas', 'Body armour, amulet'), 'Body Armour:int,Amulet', T('Kartu 60+ Spirit, Energy Shield', '60+ Spirit together, Energy Shield'), T('Tiek reikia virš kampanijos 100.', 'That is what you need on top of the 100 from the campaign.')),
        G(RINGS, 'Ring', T('Call of the Brotherhood', 'Call of the Brotherhood')),
        G(T('Mana flask', 'Mana flask'), '', T('Instant Recovery', 'Instant Recovery'), T('Atsarga, jei Mana Remnants nespėja.', 'A backup when Mana Remnants cannot keep up.')),
      ],
      notes: T("Nedėk Elemental Focus į Spark: jis turi šaldyti, o Comet – tik daryti žalą. Cast on Elemental Ailment viduje esantys burtai patys sau energijos neduoda.", 'Do not put Elemental Focus on Spark: Spark has to freeze, while Comet only has to deal damage. Spells inside Cast on Elemental Ailment give it no energy of their own.'),
    },
  ],
};
