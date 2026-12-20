// Mercenary: Incendiary Shot lights Oil Grenade ground and the fire is carried across the map. Gemling Legionnaire.
// Authoring file – `node tools/make-build.mjs` turns it into builds/mercenary-oil-ignite.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// `item` is the game item class (and armour kind) whose picture and base the app shows for the row.
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const CROSSBOW = T('Arbaletas', 'Crossbow');
const RINGS = T('Žiedai', 'Rings');
const GLOVES = T('Pirštinės', 'Gloves');
const BOOTS = T('Batai', 'Boots');
const AMULET = T('Amuletas', 'Amulet');
const CHEST = T('Šarvai', 'Body armour');
const ARMOUR = T('Šarvai, šalmas', 'Body armour, helmet');

export default {
  id: 'mercenary-oil-ignite',
  name: 'Oil Grenade Ignite – Gemling Legionnaire',
  class: 'Mercenary',
  ascendancy: 'Gemling Legionnaire',
  checkedOn: '2026-12-20',
  revision: 2,
  style: 'clear',
  ratings: { boss: 4, clear: 5, safety: 4, ease: 4, budget: 5 },
  bossNote: T(
    'Apipili bosą alyva, padegi su Incendiary Shot ir mėtai granatas toliau. Redviles rodo žiūrovo Arbiter kovą, kur Oil Grenade daro, jo žodžiais, 4–5 mln. DPS, nors Incendiary Shot šaunamas arbaletu iš Act 1. Tai jo skaičiai, nepriklausomai nepatikrinti. josiahyeet perspėja, kad geras ignite ne visada pavyksta iš pirmo karto – tada kartok viską iš naujo.',
    'You cover the boss in oil, light it with Incendiary Shot and keep throwing grenades. Redviles shows a viewer\'s Arbiter fight where Oil Grenade does, in his words, 4–5 million DPS, even though Incendiary Shot is fired from an Act 1 crossbow. Those are his figures, not independently checked. josiahyeet warns that a good ignite does not always happen on the first try: then repeat the whole thing.',
  ),
  bugNote: T(
    'Dalis žalos ateina iš keistos sąveikos. Pirma, Oil Grenade su Elemental Focus pagal aprašymą negali padegti, bet jos alyva vis tiek dega (apie tai rašo phandrel, tą patį naudoja josiahyeet ir RaidDex). Antra, Incendiary Shot ignite support\'ai persiduoda ir degančiai alyvai; Redviles tai vadina labai keista sąveika ir pats iki galo nežino, kaip ji skaičiuojama. GGG to nepavadino bug\'u, o pataisose iki 1.0.0c Hotfix 5 nieko apie tai nėra. Paskutinis įrašas, kur tai veikia, – gruodžio 19 d. Gruodžio 20 d. Redviles savo gide Elemental Focus iš Oil Grenade išėmė (vietoj jo – Multishot II), josiahyeet tebenaudoja; kodėl Redviles pakeitė, tekste nerašo. Jei GGG pakeis, liks tas pats build\'as su mažesne žala: Incendiary Shot ignite ir alyva veiks, tik bosai kris lėčiau.',
    'Part of the damage comes from an odd interaction. First, by its text Oil Grenade with Elemental Focus cannot ignite, yet its oil still burns (phandrel writes about it, josiahyeet and RaidDex use the same thing). Second, the ignite supports on Incendiary Shot carry over to the burning oil; Redviles calls it a very odd interaction and says he does not know exactly how it is calculated. GGG has not called it a bug, and patches up to 1.0.0c Hotfix 5 say nothing about it. The latest video where it works is from 19 December. On 20 December Redviles took Elemental Focus out of Oil Grenade in his guide (Multishot II instead), while josiahyeet still uses it; the guide does not say why. If GGG changes it, the same build remains with less damage: the Incendiary Shot ignite and the oil still work, bosses just take longer.',
  ),
  summary: T(
    'Numeti alyvos, padegi ir bėgi toliau mėtydamas granatas: ugnis keliauja kartu su tavimi per visą žemėlapį. Pigus, tvirtas ir greitas. Iki 45 lygio žaidi su šaltais šoviniais, nes granatoms dar trūksta atsikrovimo.',
    'You drop oil, light it and run on throwing grenades: the fire travels with you across the whole map. Cheap, sturdy and fast. Until level 45 you play with cold bolts, because the grenades do not recharge fast enough yet.',
  ),
  playstyle: [
    T('Iki 45 lygio: sušaldyk su Permafrost Bolts, susprogdink su Fragmentation Rounds.', 'Before level 45: freeze with Permafrost Bolts, blow up with Fragmentation Rounds.'),
    T('Nuo 45 lygio: Oil Grenade į būrį → prieik arti ir iššauk Incendiary Shot → tolyn mėtyk tik Oil Grenade, kad alyva liestų ugnį.', 'From level 45: Oil Grenade into the pack → walk up close and fire Incendiary Shot → after that throw only Oil Grenades so the oil touches the fire.'),
    T('Po granatos iškart daryk dodge roll: taip nesustoji.', 'Dodge roll right after a grenade: that way you do not slow down.'),
    T('Bosai: Elemental Weakness → Oil Grenade → Incendiary Shot iš labai arti → dar kelios Oil Grenade.', 'Bosses: Elemental Weakness → Oil Grenade → Incendiary Shot from point-blank range → a few more Oil Grenades.'),
    T('Jei ugnis silpna, palauk, kol užges, ir padek iš naujo. Silpnas ignite persiduoda visai alyvai.', 'If the fire is weak, let it go out and light it again. A weak ignite spreads to all the oil.'),
  ],
  weakPoints: [
    T('Skraidantys priešai alyvos neliečia. Šauk į juos tiesiai su Incendiary Shot arba įdėk Wildfire.', 'Flying enemies do not touch the oil. Shoot them directly with Incendiary Shot or add Wildfire.'),
    T('Iki 45 lygio tai dar ne šis build\'as. Kai kurie pereina apie 31–33 lygį, bet tada granatų dažnai trūksta.', 'Before level 45 this is not the real build yet. Some switch around level 31–33, but then you often run out of grenades.'),
    T('Jei priešas padega tave, tavo alyva gali užsidegti nuo silpnos ugnies. Tam ir reikia Crystallised Immunities su daugiausia raudonų support\'ų.', 'If an enemy ignites you, your oil can catch that weak fire. That is why you need Crystallised Immunities with mostly red supports.'),
    T('Prieš ugniai atsparius bosus kartais reikia padegti du kartus.', 'Against fire-resistant bosses you sometimes have to light it twice.'),
    T('Berserk didina žalą, bet atima gyvybes. Junk jį tik turėdamas pakankamai regeneration.', 'Berserk raises your damage but drains life. Turn it on only with enough regeneration.'),
    T('Senas Gemling triukas, kai Cluster Grenade sprogdavo akimirksniu, 1.0 nebeveikia.', 'The old Gemling trick with instantly exploding Cluster Grenades no longer works in 1.0.'),
  ],
  credits: [
    { who: 'josiahyeet', what: T('build\'o idėja, gem\'ai, patarimai bosams', 'the idea of the build, gems, boss tips'), url: 'https://mobalytics.gg/poe-2/profile/josiahyeet/builds/1-0-incendiary-gemling-cheapest-and-strongest-starter-ever' },
    { who: 'josiahyeet (video)', what: T('kodėl svarbus Oil Grenade ginklas, kaip gauti gerą ignite', 'why the Oil Grenade weapon matters, how to get a good ignite'), url: 'https://www.youtube.com/watch?v=3LyR1r8Qao4' },
    { who: 'Redviles', what: T('žalos bandymai, Arbiter įrašas', 'damage tests, Arbiter footage'), url: 'https://www.youtube.com/watch?v=sAtE28mheuk' },
    { who: 'Redviles (Mobalytics)', what: T('pasyvai ir versijos pagal biudžetą', 'passives and versions by budget'), url: 'https://mobalytics.gg/poe-2/builds/redviles-ignite-grenade-gemling' },
    { who: 'phandrel', what: T('pastaba apie Elemental Focus, tvirtesnė versija', 'the note on Elemental Focus, a tankier version'), url: 'https://mobalytics.gg/poe-2/builds/phandrel-gemling-incendiary-shot' },
    { who: 'Chrix (RaidDex)', what: T('kampanijos kelias ir kada pereiti', 'the campaign route and when to switch'), url: 'https://raiddex.com/en/path-of-exile-2/builds/gemling-incendiary-shot' },
  ],
  sourceNote: T(
    'Kryptis paimta iš josiahyeet, Redviles ir RaidDex. Pasyvų kelias ir skaičiai suskaičiuoti iš žaidimo duomenų, tekstai parašyti iš naujo, žaidime build\'as netikrintas. Dviejose vietose nusukau nuo gidų: vietoj Short Fuse II siūlau Short Fuse I (II versija atima 30% žalos, o į priešą pataikiusi granata ir taip sprogsta iškart) ir neimu Utility Ordnance, nes jis sumažina granatų žalą 80%. Weapon Set taškai sudėti į vieną eilę.',
    'The direction comes from josiahyeet, Redviles and RaidDex. The passive path and the numbers were computed from the game data, the texts were written from scratch, and the build has not been tested in game. I left the guides in two places: I suggest Short Fuse I instead of Short Fuse II (II costs 30% of the damage, and a grenade that hits an enemy bursts at once anyway), and I skip Utility Ordnance, because it lowers grenade damage by 80%. Weapon Set points are folded into one line.',
  ),

  targets: [
    'Overwhelm', 'Grenadier', 'Cluster Bombs', 'Searing Heat', 'Incendiary', 'Blazing Arms', "Ichlotl's Inferno",
    'Battle Trance', 'Arsonist', 'Smoke Inhalation', 'Deterioration', 'Fast Acting Toxins', 'Engineered Blaze',
    'Crystallised Immunities', 'Tempered Defences', 'Made to Last', 'Lasting Trauma',
  ],
  ascendancyTargets: ['Essence of Virtue', 'Advanced Thaumaturgy', 'Implanted Gems', 'Gem Studded'],
  ascendancySteps: [
    { node: 'Essence of Virtue', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Duoda Virtuous Barrier: daugiau gyvybių, armour ir regeneration. Kuo daugiau skirtingų gem\'ų turi, tuo stipriau.', 'Gives Virtuous Barrier: more life, armour and regeneration. The more skill gems you have, the stronger it is.') },
    { node: 'Advanced Thaumaturgy', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Gem\'ų quality duoda antrą efektą. Oil Grenade greičiau atsikrauna.', 'Gem quality gives a second effect. Oil Grenade recharges faster.') },
    { node: 'Implanted Gems', choice: T('Dexterity skill\'ų lygiai', 'Levels for Dexterity skills'), when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Aukštesnis Oil Grenade ir Incendiary Shot lygis – tiesiog daugiau žalos.', 'Higher Oil Grenade and Incendiary Shot levels are simply more damage.') },
    { node: 'Gem Studded', when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Jei daugiausia raudonų support\'ų, kritai tau nebedaro papildomos žalos.', 'With mostly red supports, critical hits deal no extra damage to you.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Strength ir Dexterity pagal tai, ko prašo arbaletas. Intelligence – tik tiek, kiek reikia mėlyniems support\'ams ir Elemental Weakness.',
    'Take Strength and Dexterity on attribute points, whichever your crossbow asks for. Intelligence only as much as blue supports and Elemental Weakness need.',
  ),

  rewardChoices: {
    'a2-relic-altar': 0,
    'a3-venom-draught': 0,
    'a4-tribal-medicine': 0,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 1,
    'a4-goddess-of-justice': 0,
  },
  areaNotes: {
    G1_12: T('Nukauk The King in the Mists: +30 Spirit. Įsijunk Herald of Ice.', 'Kill The King in the Mists: +30 Spirit. Turn on Herald of Ice.'),
    G2_2: T('Balbala čia duoda Barya – su ja eik į Trial of the Sekhemas.', 'Balbala gives a Barya here. Use it for the Trial of the Sekhemas.'),
    G2_13: T('Pirmas ascendancy: Essence of Virtue.', 'First ascendancy: Essence of Virtue.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo eisi į Trial of Chaos.', 'Xyclucian gives an Ultimatum. It opens the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Įjunk Time of Need.', 'Ignagduk: +30 Spirit. Turn on Time of Need.'),
    G3_10: T('Antras ascendancy: Advanced Thaumaturgy.', 'Second ascendancy: Advanced Thaumaturgy.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: šaltis ir pirmos granatos', 'Act 1: cold and the first grenades'),
      skills: [
        S('Permafrost Bolts', ['Ice Bite I', 'Double Barrel I'], T('Šaldo būrius.', 'Freezes packs.')),
        S('Fragmentation Rounds', ['Rapid Attacks I', 'Concentrated Area'], T('Sprogdina sušalusius. Bosą vienas freeze leidžia sprogdinti tris kartus.', 'Blows up frozen enemies. On a boss one freeze can be blown up three times.')),
        S('Explosive Grenade', ['Magnified Area I', 'Fire Attunement'], T('Kietiems priešams.', 'For tough enemies.')),
        S('Frost Bomb', [], T('Bosams: mažina atsparumą.', 'For bosses: lowers resistance.')),
        S('Herald of Ice', ['Magnified Area I'], T('Po Freythorn (+30 Spirit).', 'After Freythorn (+30 Spirit).'), 11),
      ],
      gear: [
        G(CROSSBOW, 'Crossbow', T('Fizinė žala', 'Physical damage'), T('Keisk kas 5–10 lygių.', 'Change it every 5–10 levels.')),
        G(CHEST, 'Body Armour:str', T('Life ir atsparumai', 'Life and resistances')),
        G(BOOTS, 'Boots:str', T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Medyje iškart eini link granatų taškų: jie stiprina ir Explosive Grenade.', 'On the tree you go straight for the grenade points: they help Explosive Grenade too.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: daugiau granatų', 'Act 2: more grenades'),
      skills: [
        S('Permafrost Bolts', ['Ice Bite I', 'Elemental Armament II', 'Double Barrel I'], T('Būriams.', 'For packs.')),
        S('Fragmentation Rounds', ['Elemental Armament II', 'Concentrated Area', 'Rapid Attacks I'], T('Į sušalusius.', 'At frozen enemies.')),
        S('Explosive Grenade', ['Fire Attunement', 'Elemental Armament II', 'Magnified Area I'], T('Su Cluster Bombs viena ataka išmeta dvi, bet sprogsta vėliau.', 'With Cluster Bombs one use throws two, but they explode later.')),
        S('Elemental Weakness', [], T('Bosams.', 'For bosses.'), 22),
        S('Virtuous Barrier', [], T('Iš Essence of Virtue, po pirmo ascendancy.', 'From Essence of Virtue, after the first ascendancy.'), 22),
        S('Herald of Ice', ['Magnified Area I', 'Cold Attunement'], ''),
      ],
      gear: [
        G(CROSSBOW, 'Crossbow', T('Fizinė žala', 'Physical damage')),
        G(RINGS, 'Ring', T('Fizinė žala atakoms, atsparumai', 'Physical damage to attacks, resistances')),
        G(ARMOUR, 'Body Armour:str,Helmet:str', T('Armour, Life, atsparumai', 'Armour, life, resistances')),
      ],
      notes: T('Trial of the Sekhemas: Essence of Virtue.', 'Trial of the Sekhemas: Essence of Virtue.'),
    },
    {
      fromLevel: 31, toLevel: 44, title: T('Act 3: alyva šalia šalčio', 'Act 3: oil next to cold'),
      skills: [
        S('Permafrost Bolts', ['Ice Bite II', 'Elemental Armament II', 'Double Barrel I'], T('Vis dar pagrindinis ginklas prieš būrius.', 'Still the main weapon against packs.')),
        S('Fragmentation Rounds', ['Elemental Armament II', 'Elemental Focus', 'Concentrated Area'], ''),
        S('Oil Grenade', ['Elemental Focus', 'Short Fuse I', 'Nova Projectiles'], T('Jau mesk bosams: mažina atsparumus 30% ir lėtina. Mokykis nešti ugnį.', 'Already throw it at bosses: it lowers resistances by 30% and slows. Practise carrying the fire.')),
        S('Incendiary Shot', ['Searing Flame II', 'Swift Affliction II', 'Fire Attunement'], T('Padega alyvą. Šauk iš labai arti.', 'Lights the oil. Shoot from point-blank range.')),
        S('Elemental Weakness', ['Prolonged Duration II'], T('Bosams.', 'For bosses.')),
        S('Virtuous Barrier', [], ''),
        S('Herald of Ice', ['Magnified Area II', 'Cold Attunement'], ''),
        S('Time of Need', [], T('Po antro +30 Spirit.', 'After the second +30 Spirit.'), 36),
      ],
      gear: [
        G(CROSSBOW, 'Crossbow', T('Fizinė ir ugnies žala', 'Physical and fire damage'), T('Nuo 33 lygio ieškok Bombard Crossbow: granatos išmeta vieną daugiau.', 'From level 33 look for a Bombard Crossbow: grenades fire one more.')),
        G(GLOVES, 'Gloves:str', T('Fizinė žala, Life, mana', 'Physical damage, life, mana')),
        G(BOOTS, 'Boots:str', T('20%+ Movement Speed', '20%+ Movement Speed')),
      ],
      notes: T('Jei granatų užtenka, gali pereiti prie ugnies anksčiau. Jei nuolat laukiesi, palauk 45 lygio.', 'If you have enough grenades you can move to fire earlier. If you keep waiting for them, hold on until level 45.'),
    },
    {
      fromLevel: 45, toLevel: 65, title: T('Act 4–6: ugnis per visą zoną', 'Act 4–6: fire across the whole zone'),
      skills: [
        S('Oil Grenade', ['Elemental Focus', 'Short Fuse I', 'Nova Projectiles', 'Magnified Area II'], T('Vienas Weapon Set. Elemental Focus būtinas, kad granata pati neuždegtų silpnos ugnies.', 'One weapon set. Elemental Focus is a must, so the grenade does not start a weak fire by itself.')),
        S('Incendiary Shot', ['Searing Flame III', 'Swift Affliction II', 'Ignite II', 'Fire Attunement'], T('Kitas Weapon Set. Vienas geras šūvis iš arti.', 'The other weapon set. One good shot from close range.')),
        S('Elemental Weakness', ['Prolonged Duration II', 'Cursed Ground'], T('Bosams, prieš alyvą.', 'For bosses, before the oil.')),
        S('Emergency Reload', ['Efficiency II'], T('Bosams, prieš pat Incendiary Shot.', 'For bosses, right before Incendiary Shot.')),
        S('Virtuous Barrier', [], ''),
        S('Time of Need', [], T('30 Spirit.', '30 Spirit.')),
        S('Herald of Ash', ['Magnified Area II'], T('30 Spirit, kol neturi Eternal Rage.', '30 Spirit, until you have Eternal Rage.')),
      ],
      gear: [
        G(CROSSBOW, 'Crossbow', T('Fizinė ir ugnies žala, + projectile skill lygiai', 'Physical and fire damage, + projectile skill levels'), T('Užrakink jį abiem Weapon Set. Šaltis ir žaibas čia nepadeda.', 'Lock it to both weapon sets. Cold and lightning do not help here.')),
        G(AMULET, 'Amulet', T('+ projectile skill lygiai, Spirit, Life', '+ projectile skill levels, Spirit, life')),
        G(ARMOUR, 'Body Armour:str,Helmet:str', T('Armour, Life, atsparumai', 'Armour, life, resistances')),
        G(GLOVES, 'Gloves:str', T('Ugnies ar fizinė žala atakoms, Life', 'Fire or physical damage to attacks, life')),
      ],
      notes: T('45 lygyje išimk šaltus šovinius. Pasyvų keisti nereikia.', 'At level 45 take out the cold ammo. You do not have to refund passives.'),
    },
    {
      fromLevel: 66, toLevel: 100, title: T('Žemėlapiai: Rage ir ugnis', 'Maps: Rage and fire'),
      skills: [
        S('Oil Grenade', ['Elemental Focus', 'Short Fuse I', 'Nova Projectiles', 'Magnified Area II', 'Encroaching Ground'], T('Čia svarbiausia kelti gem\'o lygį: Redviles bandymuose daugiausia žalos darė būtent alyva.', 'This is the gem to level first: in Redviles\' tests most of the damage came from the oil.')),
        S('Incendiary Shot', ['Searing Flame III', 'Swift Affliction II', 'Ignite III', 'Wildfire', 'Fire Attunement'], T('Wildfire perduoda ugnį ir skraidantiems. Su mažiau lizdų išmesk Fire Attunement.', 'Wildfire spreads the fire to flying enemies too. With fewer sockets drop Fire Attunement.')),
        S('Elemental Weakness', ['Heightened Curse', 'Efficiency II'], T('Bosams.', 'For bosses.')),
        S('Intimidate', ['Raging Cry', 'Tireless', 'Cooldown Recovery II'], T('Iškart pasirodžius bosui: priešas gauna daugiau žalos, o tu – Rage.', 'As soon as the boss appears: it takes more damage and you get Rage.')),
        S('Emergency Reload', ['Cooldown Recovery II', 'Efficiency II'], ''),
        S('Virtuous Barrier', [], ''),
        S('Eternal Rage', [], T('100 Spirit. Iš Rage gauni ugnies žalos per Ichlotl\'s Inferno.', '100 Spirit. Rage turns into fire damage through Ichlotl\'s Inferno.')),
        S('Berserk', [], T('Tik kai amuletas ar šarvai duoda dar 30 Spirit. Laikyk tame set\'e, kur Oil Grenade.', 'Only when your amulet or armour gives another 30 Spirit. Keep it in the set with Oil Grenade.')),
      ],
      gear: [
        G(CROSSBOW, 'Crossbow', T('Fizinė ir ugnies žala, + projectile skill lygiai', 'Physical and fire damage, + projectile skill levels'), T('Geras ginklas svarbesnis Oil Grenade pusėje. Vėliau ten tinka unikalus Redemption.', 'A good weapon matters more on the Oil Grenade side. Later the unique Redemption fits there.')),
        G(AMULET, 'Amulet', T('Spirit, + projectile skill lygiai', 'Spirit, + projectile skill levels'), T('Tvirtesnė versija: Defiance of Destiny, gydo prieš pat smūgį.', 'The tankier version: Defiance of Destiny, which heals you right before a hit.')),
        G(ARMOUR, 'Body Armour:str,Helmet:str', T('Armour, Life, „Armour also applies to Elemental Damage"', 'Armour, life, "Armour also applies to Elemental Damage"')),
        G(RINGS, 'Ring', T('Ugnies ar fizinė žala atakoms, atsparumai, Life', 'Fire or physical damage to attacks, resistances, life')),
        G(BOOTS, 'Boots:str', T('Movement Speed, atsparumai', 'Movement Speed, resistances')),
      ],
      notes: T('75% atsparumai prieš pirmą žemėlapį. Suskaičiuok support\'us: raudonų turi būti daugiausia, kad Crystallised Immunities saugotų nuo ignite.', '75% resistances before your first map. Count your supports: red must be the most common, so that Crystallised Immunities protects you from ignite.'),
    },
  ],
};
