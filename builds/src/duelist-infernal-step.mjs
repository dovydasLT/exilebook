// Duelist: Infernal Step from Oro's Sacrifice, Master at Arms. Charged Slash until the sword can be worn (level 54).
// Authoring file – `node tools/make-build.mjs` turns it into builds/duelist-infernal-step.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// Which game item each (Lithuanian) slot name means: the app shows that item's picture and the base that fits the level.
const ITEMS = {
  'Kardas': 'Two Hand Sword',
  'Skydas': 'TowerShield',
  'Šarvai': 'Body Armour:str',
  'Šarvai, šalmas': 'Body Armour:str,Helmet:str',
  'Batai': 'Boots:str',
  'Pirštinės': 'Gloves:str',
  'Žiedai': 'Ring',
  'Amuletas': 'Amulet',
};
const G = (slot, want, note = '') => ({ slot, want, note, ...(ITEMS[slot.lt] ? { item: ITEMS[slot.lt] } : {}) });

const SWORD = T('Kardas', 'Sword');

export default {
  id: 'duelist-infernal-step',
  name: 'Infernal Step – Master at Arms',
  class: 'Duelist',
  ascendancy: 'Master at Arms',
  checkedOn: '2026-12-20',
  revision: 2,
  style: 'clear',
  ratings: { boss: 3, clear: 5, safety: 4, ease: 4, budget: 3 },
  bossNote: T(
    'Infernal Step pats prilimpa prie boso ir degina jį ugnies smūgiais. Medieval Marty įraše The Arbiter of Ash juosta ištuštėja maždaug per 9 sekundes; jis sako, kad ir Arbiter of Divinity krito iš pirmo karto.',
    'Infernal Step sticks to the boss and burns it with fire hits. In Medieval Marty\'s video the life bar of The Arbiter of Ash empties in about 9 seconds; he says Arbiter of Divinity also died on his first try.',
  ),
  summary: T(
    'Greitam žemėlapių valymui: laikai vieną mygtuką ir šokinėji per visą ekraną degindamas priešus. Tam reikia unikalaus kardo Oro\'s Sacrifice (54 lygis). Iki jo – Charged Slash, kuris irgi nušluoja ekraną.',
    'For fast map clearing: hold one button and flicker across the screen, burning everything. It needs the unique sword Oro\'s Sacrifice (level 54). Until then you use Charged Slash, which also sweeps the screen.',
  ),
  playstyle: [
    T('Iki 54 lygio: palaikyk Bloodied Blade, kol kardas pakeltas, tada Charged Slash. Kartok – ir būriams, ir bosams.', 'Before level 54: hold Bloodied Blade until the sword is readied, then Charged Slash. Repeat, for packs and bosses alike.'),
    T('Nuo 54 lygio: laikyk Infernal Step. Kiekvienas panaudojimas prideda Sacrificial Flame (iki 3) – daugiau smūgių ir daugiau žalos.', 'From level 54: hold Infernal Step. Every use adds a Sacrificial Flame (up to 3): more strikes and more damage.'),
    T('Kai pilna Glory: Sandblast (laužo armour) arba Ancestral Cry (visi smūgiai sustiprinti).', 'When Glory is full: Sandblast (breaks armour) or Ancestral Cry (all your strikes are boosted).'),
    T('Bosai: Blade Conduit, kad bosas stovėtų Shocked Ground, tada Glory skill\'ai ir laikyk Infernal Step.', 'Bosses: Blade Conduit so the boss stands in Shocked Ground, then your Glory skills, then hold Infernal Step.'),
    T('Pavojus? Žemėlapiuose Sand Scour atšoka atgal ir apakina priešus.', 'In danger? In maps, Sand Scour hops back and blinds enemies.'),
  ],
  weakPoints: [
    T('Keli žaidėjai po Medieval Marty gidu rašo, kad prieš T15 bosus žalos ima trūkti. Video rezultatas – su jo daiktais, ne su pigiausiais.', 'Several players commenting on Medieval Marty\'s guide say damage falls short on T15 bosses. The video shows his gear, not the cheapest one.'),
    T('Be Oro\'s Sacrifice šito build\'o nėra. Jei kardo dar neįperki, lik su Charged Slash: Drelvak su juo jau žaidė 10 tier žemėlapius.', 'There is no build without Oro\'s Sacrifice. If you cannot afford it yet, stay on Charged Slash: Drelvak was already playing tier 10 maps with it.'),
    T('Infernal Step degina ir tave: 400 Fire Damage už kiekvieną Sacrificial Flame, dar prieš atsparumus. Pirma 75% Fire Resistance, tik tada laikyk mygtuką.', 'Infernal Step burns you too: 400 Fire Damage per Sacrificial Flame, before resistances. Get 75% Fire Resistance first, then hold the button.'),
    T('Su Oro\'s Sacrifice negalima laikyti antro kardo – Infernal Step išsijungia. Antroje rankoje tinka skydas, bet tik su Giant\'s Blood.', 'You cannot hold a second sword with Oro\'s Sacrifice, it turns Infernal Step off. A shield works in the off hand, but only with Giant\'s Blood.'),
    T('Kardas neturi fizinės žalos, todėl leech veikia su Vaal Artefacts; vienas žaidėjas mini ir šalmą Corona of the Red Sun. Iki trečio ascendancy saugok gyvybes flask\'u.', 'The sword has no physical damage, so leech needs Vaal Artefacts; one player also names the helmet Corona of the Red Sun. Until your third ascendancy, rely on your life flask.'),
    T('Pirmas smūgis lėtas. Chill ar kitas sulėtinimas labai jaučiasi.', 'The first strike is slow. Chill or any other slow hurts a lot.'),
    T('phaedrad parodė, kad Infernal Step gali užstrigti ties Temple durimis.', 'phaedrad showed that Infernal Step can get stuck at Temple doorways.'),
    T('Kainos kyla: Ulfhednar pigų variantą surinko už maždaug 3–4 Divine (įrašas gruodžio 14 d.).', 'Prices are rising: Ulfhednar put the budget version together for about 3–4 Divine (video from December 14).'),
  ],
  credits: [
    { who: 'Medieval Marty', what: T('Infernal Step endgame: gem\'ai, ascendancy, daiktai, bosų įrašas', 'Infernal Step endgame: gems, ascendancy, gear, boss footage'), url: 'https://www.youtube.com/watch?v=Q51mSgK7qEE' },
    { who: 'Ulfhednar', what: T('pigus variantas ir pasyvų kryptis', 'the budget version and direction of the tree'), url: 'https://www.youtube.com/watch?v=_3CJj4UtYic' },
    { who: 'Ulfhednar', what: T('brangus variantas, kodėl Abundance', 'the expensive version, why Abundance'), url: 'https://www.youtube.com/watch?v=vZw13JHNwSc' },
    { who: 'Drelvak', what: T('kampanija su Charged Slash', 'the campaign with Charged Slash'), url: 'https://www.youtube.com/watch?v=jzwjRNG16tA' },
    { who: 'phaedrad', what: T('silpnos vietos ir Ngamahu\'s Chosen', 'weak spots and Ngamahu\'s Chosen'), url: 'https://www.youtube.com/watch?v=Kqbx5gR_M_M' },
  ],
  sourceNote: T(
    'Sudėta iš dviejų dalių: Drelvak kampanija (Charged Slash) ir Medieval Marty bei Ulfhednar endgame (Infernal Step). Būtent tokio perėjimo 54 lygyje nė vienas iš jų neparodė – jis sugalvotas čia. Taškų kelias medyje apskaičiuotas šios programos, tekstai parašyti iš naujo. Weapon Set taškai sudėti į vieną bendrą eilę.',
    'Put together from two parts: Drelvak\'s campaign (Charged Slash) and the endgame of Medieval Marty and Ulfhednar (Infernal Step). None of them showed this exact switch at level 54, it was worked out here. This app computed the path through the tree, and the texts were written from scratch. Weapon Set points are folded into one line.',
  ),

  targets: [
    'Guts and Glory', 'Armed to the Teeth', 'Overwhelm', 'Colossal Weapon', 'Prolonged Fury',
    'Devastation', 'Singular Purpose', 'Mass Hysteria', 'Battle Trance', 'For Battle',
    'Tempered Defences', 'Blazing Arms', "Ichlotl's Inferno", 'Ripping Blade', 'Heavy Blade',
    'Polished Iron', 'Thrill of the Fight', "Giant's Blood", 'Lay Siege',
  ],
  ascendancyTargets: ['Formative Years', 'Manifold Master', 'Traditions of Combat', 'Defensive Styles'],
  ascendancySteps: [
    { node: 'Formative Years', choice: T('Slumborn Cunning', 'Slumborn Cunning'), when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Duoda Sand of the Dunes: kai priešą ištinka Heavy Stun, iš jo išlekia smėlio diskas.', 'Grants Sand of the Dunes: when an enemy is Heavy Stunned, a sand disk flies out.') },
    { node: 'Manifold Master', choice: T('Determination (set\'ui su Charged Slash), Ruin (set\'ui, kuriame vėliau bus Oro\'s Sacrifice)', 'Determination (the Charged Slash set), Ruin (the set that will hold Oro\'s Sacrifice)'), when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Determination kas 6 s sustiprina smūgį, o nužudymai uždeda Intimidate. Ruin – smūgiai kliudo šalia stovinčius, o nužudymai duoda Glory.', 'Determination boosts a strike every 6 s and your kills Intimidate enemies around you. Ruin makes strikes splash and gives Glory on kills.') },
    { node: 'Traditions of Combat', choice: T('Vaal Artefacts', 'Vaal Artefacts'), when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Life Leech pradeda skaičiuoti ir ugnies žalą, o kardas prašo 30% mažiau atributų. Imk iškart, kai turi Oro\'s Sacrifice.', 'Life Leech starts counting fire damage too, and the sword needs 30% fewer attributes. Take it as soon as you have Oro\'s Sacrifice.') },
    { node: 'Defensive Styles', choice: T('Abundance', 'Abundance'), when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Leech pakelia gyvybes virš maksimumo. Jei miršti nuo vieno didelio smūgio, Restraint saugiau, bet silpnina Rage.', 'Leech pushes your life above the maximum. If single big hits kill you, Restraint is safer but weakens Rage.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Strength. Oro\'s Sacrifice prašo 62 Strength ir 44 Dexterity, o su Giant\'s Blood tai patrigubėja – prieš imdamas keystone pasitikrink.',
    'Take Strength on attribute points. Oro\'s Sacrifice needs 62 Strength and 44 Dexterity, and Giant\'s Blood triples that, so check before you take the keystone.',
  ),

  rewardChoices: {
    'a2-relic-altar': 0,
    'a3-venom-draught': 0,
    'a4-tribal-medicine': 1,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 1,
    'a4-goddess-of-justice': 0,
  },
  areaNotes: {
    G1_12: T('Nukauk The King in the Mists: +30 Spirit. Įsijunk War Banner.', 'Kill The King in the Mists: +30 Spirit. Turn on War Banner.'),
    G2_2: T('Balbala čia duoda Barya – su ja eik į Trial of the Sekhemas.', 'Balbala gives a Barya here. Use it for the Trial of the Sekhemas.'),
    G2_13: T('Pirmas ascendancy: Formative Years, pasirink Slumborn Cunning.', 'First ascendancy: Formative Years, choose Slumborn Cunning.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo eisi į Trial of Chaos.', 'Xyclucian gives an Ultimatum. It opens the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Įjunk Herald of Ash šalia War Banner.', 'Ignagduk: +30 Spirit. Turn on Herald of Ash next to War Banner.'),
    G3_10: T('Antras ascendancy: Manifold Master. Determination – set\'ui su Charged Slash.', 'Second ascendancy: Manifold Master. Determination for the Charged Slash set.'),
    G5_1: T('54 lygis: ieškok Oro\'s Sacrifice. Rinkis ne corrupted, kad vėliau galėtum kelti Infernal Step lygį ir lizdus.', 'Level 54: look for Oro\'s Sacrifice. Pick one that is not corrupted, so you can raise the level and sockets of Infernal Step later.'),
    G5_8_2: T('Blighted Revulsion: +40 Spirit. Nuo 58 lygio vietoj War Banner įjunk Berserk.', 'Blighted Revulsion: +40 Spirit. From level 58 swap War Banner for Berserk.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: Bloodied Blade ir Charged Slash', 'Act 1: Bloodied Blade and Charged Slash'),
      skills: [
        S('Charged Slash', ['Lightning Attunement', 'Elemental Armament I'], T('Iš Ready Stance – sukinys su žaibais, kurie šokinėja tarp priešų.', 'From Ready Stance: a spin with lightning that chains between enemies.')),
        S('Bloodied Blade', ['Rapid Attacks I', 'Rage I'], T('Tik tam, kad pakeltum kardą. Jo žala nesvarbi.', 'Only there to ready the sword. Its damage does not matter.')),
        S('Intimidate', ['Tireless'], T('Šūksnis prieš bosą.', 'Warcry before a boss.'), 6),
        S('War Banner', [], T('Reikia 30 Spirit iš Freythorn. Statyk prie boso.', 'Needs 30 Spirit from Freythorn. Place it at bosses.'), 11),
      ],
      gear: [
        G(SWORD, T('Dvirankis, kuo didesnis fizinis DPS', 'Two-handed, highest physical DPS'), T('Charged Slash didžiąją fizinės žalos dalį paverčia žaibu.', 'Charged Slash turns most of the physical damage into lightning.')),
        G(T('Šarvai', 'Body armour'), T('Life ir atsparumai', 'Life and resistances')),
        G(T('Batai', 'Boots'), T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Visa kampanija – du mygtukai: palaikyk Bloodied Blade, spausk Charged Slash.', 'The whole campaign is two buttons: hold Bloodied Blade, press Charged Slash.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: smėlio diskai', 'Act 2: sand disks'),
      skills: [
        S('Charged Slash', ['Lightning Attunement', 'Elemental Armament I', 'Stun I'], T('Stun čia tam, kad dažniau iššoktų diskai.', 'Stun is here so disks come out more often.')),
        S('Bloodied Blade', ['Rapid Attacks I', 'Rage I', 'Stun I'], T('Kuo greičiau pakeli kardą, tuo greičiau valai.', 'The faster you ready the sword, the faster you clear.')),
        S('Sand of the Dunes', ['Prolonged Duration I', 'Magnified Area I'], T('Veikia pats. Gauni su pirmu ascendancy.', 'Works on its own. Comes with your first ascendancy.'), 22),
        S('Intimidate', ['Raging Cry', 'Tireless'], T('Raging Cry iškart duoda Rage.', 'Raging Cry gives you Rage at once.')),
        S('War Banner', ['Prolonged Duration I'], T('Bosams, kai pilna Glory.', 'For bosses, when Glory is full.')),
      ],
      gear: [
        G(SWORD, T('Dvirankis; fizinis DPS ir Attack Speed', 'Two-handed; physical DPS and Attack Speed')),
        G(T('Pirštinės', 'Gloves'), T('Attack Speed, Life', 'Attack Speed, life')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), T('Armour bazė, Life, atsparumai', 'Armour base, life, resistances')),
        G(T('Batai', 'Boots'), T('15%+ Movement Speed', '15%+ Movement Speed')),
      ],
      notes: T('Trial of the Sekhemas: Formative Years → Slumborn Cunning.', 'Trial of the Sekhemas: Formative Years → Slumborn Cunning.'),
    },
    {
      fromLevel: 31, toLevel: 53, title: T('Act 3–4: nuolatinis Onslaught', 'Act 3–4: constant Onslaught'),
      skills: [
        S('Charged Slash', ['Lightning Attunement', 'Elemental Armament II', 'Stun II'], T('Dėk į set\'ą su Determination.', 'Put it in the Determination set.')),
        S('Bloodied Blade', ['Rapid Attacks II', 'Rage II', 'Cleaving Stance'], T('Cleaving Stance platina Charged Slash.', 'Cleaving Stance makes Charged Slash wider.')),
        S('Sand of the Dunes', ['Prolonged Duration II', 'Magnified Area II'], ''),
        S('Blade Conduit', ['Innervate', 'Prolonged Duration II', 'Lightning Exposure'], T('Bosams: Shocked Ground ir papildoma žaibo žala.', 'For bosses: Shocked Ground and extra lightning damage.')),
        S('Intimidate', ['Raging Cry', 'Tireless', 'Cooldown Recovery I'], ''),
        S('War Banner', ['Prolonged Duration II'], ''),
        S('Herald of Ash', [], T('Po antro +30 Spirit (The Azak Bog). Jei Spirit neužtenka, support\'ų nedėk.', 'After the second +30 Spirit (The Azak Bog). If you are short on Spirit, leave the supports out.'), 36),
      ],
      gear: [
        G(SWORD, T('Dvirankis, apie 300–400 fizinio DPS', 'Two-handed, about 300–400 physical DPS'), T('Drelvak: jei Act 3–4 žala krenta, pirk kardą – daugiau niekas taip nepadės.', 'Drelvak: if damage drops off in Act 3–4, buy a sword. Nothing else helps as much.')),
        G(T('Pirštinės', 'Gloves'), T('Attack Speed, Life', 'Attack Speed, life')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), T('Life, atsparumai', 'Life, resistances')),
        G(T('Žiedai', 'Rings'), T('Atsparumai, Fire Resistance kaupk iš anksto', 'Resistances, start collecting Fire Resistance early')),
      ],
      notes: T('Trial of Chaos: Manifold Master. Kai paimsi pasyvą For Battle, su Determination kiekvienas sustiprintas nužudymas duos Onslaught – greitis laikysis beveik visada.', 'Trial of Chaos: Manifold Master. Once you have the passive For Battle, every boosted kill with Determination gives Onslaught, so you are fast almost all the time.'),
    },
    {
      fromLevel: 54, toLevel: 65, title: T('Act 5–6: Oro\'s Sacrifice', 'Act 5–6: Oro\'s Sacrifice'),
      skills: [
        S('Infernal Step', ['Elemental Armament II', 'Rapid Attacks II', 'Close Combat I', 'Momentum'], T('Skill\'ą duoda pats kardas. Laikyk mygtuką.', 'The sword itself grants the skill. Hold the button.'), 54),
        S('Sandblast', ['Eroding Sands', 'Rapid Attacks II', 'Armour Explosion'], T('Už pilną Glory: diskas sukasi aplink tave ir laužo armour.', 'For full Glory: a disk spins around you and breaks armour.')),
        S('Ancestral Cry', ['Prolonged Duration II', 'Magnified Area II', 'Fire Exposure'], T('Už Glory, kurią gauni degindamas. Visi smūgiai sustiprinti.', 'Uses Glory you get from igniting. All your strikes are boosted.')),
        S('Blade Conduit', ['Innervate', 'Prolonged Duration II'], T('Bosų pradžia.', 'Boss opener.')),
        S('Sand of the Dunes', ['Magnified Area II', 'Prolonged Duration II'], ''),
        S('Herald of Ash', ['Fire Attunement', 'Magnified Area I'], T('Stiprus nužudymas padega šalia stovinčius.', 'A hard kill ignites everyone standing nearby.')),
        S('War Banner', ['Prolonged Duration II'], T('Iki 58 lygio, vėliau jo Spirit atiduok Berserk.', 'Until level 58, then give its Spirit to Berserk.')),
        S('Berserk', ['Vitality I'], T('Stiprina Rage, bet kainuoja gyvybes. Vitality tai atsveria.', 'Makes Rage stronger but costs life. Vitality makes up for it.'), 58),
        S('Charged Slash', ['Lightning Attunement', 'Elemental Armament II', 'Stun II'], T('Kol neturi Oro\'s Sacrifice (kartu su Bloodied Blade).', 'Until you have Oro\'s Sacrifice (together with Bloodied Blade).')),
        S('Bloodied Blade', ['Rapid Attacks II', 'Rage II', 'Cleaving Stance'], T('Išimk, kai pereini prie Infernal Step.', 'Take it out when you switch to Infernal Step.')),
      ],
      gear: [
        G(SWORD, T('Oro\'s Sacrifice: Infernal Step lygis, Attack Speed, Fire Damage', 'Oro\'s Sacrifice: Infernal Step level, Attack Speed, Fire Damage'), T('Skill\'o lygį riboja tavo paties lygis, todėl pradžiai užtenka pigiausio.', 'The skill level is capped by your own level, so the cheapest one is fine to start.')),
        G(T('Atsparumai', 'Resistances'), T('Pirma 75% Fire, tada Cold ir Lightning', '75% Fire first, then Cold and Lightning'), T('Infernal Step degina ir tave.', 'Infernal Step burns you too.')),
        G(T('Pirštinės', 'Gloves'), T('Physical Attack Damage Leeched as Life, Attack Speed', 'Physical Attack Damage Leeched as Life, Attack Speed'), T('Leech pradės veikti su Vaal Artefacts.', 'The leech starts working with Vaal Artefacts.')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), T('Armour, Life, „Armour also applies to Elemental Damage"', 'Armour, life, "Armour also applies to Elemental Damage"')),
        G(T('Charm', 'Charm'), T('Ngamahu\'s Chosen', 'Ngamahu\'s Chosen'), T('Gavus ugnies žalos duoda pilną Rage, o Infernal Step tave degina pats.', 'Gives full Rage when you take fire damage, and Infernal Step burns you by itself.')),
      ],
      notes: T('Pereik tik turėdamas kardą ir 75% Fire Resistance. Oro\'s Sacrifice laikyk set\'e su Ruin. Pirma išbandyk lengvoje zonoje ir žiūrėk, kaip krenta gyvybės.', 'Switch only once you have the sword and 75% Fire Resistance. Keep Oro\'s Sacrifice in the Ruin set. Try it in an easy zone first and watch your life.'),
    },
    {
      fromLevel: 66, toLevel: 100, title: T('Žemėlapiai: vienas mygtukas', 'Maps: one button'),
      skills: [
        S('Infernal Step', ['Elemental Armament II', 'Rapid Attacks II', 'Close Combat II', 'Momentum', 'Ancestral Call II'], T('Ancestral Call II – penktam lizdui: sustiprina smūgį, todėl veikia ir For Battle.', 'Ancestral Call II is for the fifth socket: it boosts a strike, which also turns on For Battle.')),
        S('Sandblast', ['Eroding Sands', 'Rapid Attacks II', 'Armour Explosion', 'Prolonged Duration II'], T('Spausk, kai tik pilna Glory.', 'Press it whenever Glory is full.')),
        S('Ancestral Cry', ['Prolonged Duration II', 'Magnified Area II', 'Fire Exposure', 'Close Combat II'], T('Bosams ir tankiems būriams.', 'For bosses and dense packs.')),
        S('Blade Conduit', ['Innervate', 'Prolonged Duration II', 'Lightning Exposure'], T('Prieš bosą.', 'Before a boss.')),
        S('Sand Scour', ['Rapid Attacks II', 'Stun II', 'Rage III'], T('Atsitraukimas, kai prie boso stovėti negalima.', 'A way out when you cannot stay on the boss.')),
        S('Echoing Strikes', ['Heightened Charges', 'Perpetual Charge'], T('Neprivalomas: išleidžia Frenzy Charges, kurias duoda kardas, ir pakartoja Infernal Step.', 'Optional: spends the Frenzy Charges the sword gives you and repeats Infernal Step.')),
        S('Sand of the Dunes', ['Magnified Area II', 'Prolonged Duration II'], ''),
        S('Herald of Ash', ['Fire Attunement', 'Magnified Area II', 'Fire Exposure'], ''),
        S('Berserk', ['Vitality II'], T('Pas Medieval Marty Berserk su Vitality ir Herald of Ash kartu užima visą 100 Spirit.', 'In Medieval Marty\'s setup Berserk with Vitality plus Herald of Ash take all 100 Spirit.')),
      ],
      gear: [
        G(SWORD, T('Oro\'s Sacrifice su aukštesniu Infernal Step lygiu', 'Oro\'s Sacrifice with a higher Infernal Step level'), T('Lygį ir lizdus gali kelti tik jei kardas ne corrupted.', 'You can raise its level and sockets only if the sword is not corrupted.')),
        G(T('Skydas', 'Shield'), T('Chernobog\'s Pillar arba bet koks geras Tower Shield', 'Chernobog\'s Pillar or any good Tower Shield'), T('Tik su Giant\'s Blood. Chernobog\'s Pillar už kiekvieną block procentą prideda ugnies žalos.', 'Only with Giant\'s Blood. Chernobog\'s Pillar adds fire damage for every percent of block.')),
        G(T('Pirštinės', 'Gloves'), T('Life leech, Attack Speed, Life', 'Life leech, Attack Speed, life')),
        G(T('Amuletas', 'Amulet'), T('+ melee skill lygiai, Armour, Life', '+ melee skill levels, armour, life')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), T('Armour, Life, „Armour also applies to Elemental Damage"', 'Armour, life, "Armour also applies to Elemental Damage"')),
        G(T('Batai', 'Boots'), T('Movement Speed, apsauga nuo Chill', 'Movement Speed, Chill protection')),
      ],
      notes: T('Giant\'s Blood ir Lay Siege imk tik po Vaal Artefacts ir tik turėdamas skydą – be jo jie nieko neduoda. Neturi skydo? Tuos taškus dėk į Sturdy Metal.', 'Take Giant\'s Blood and Lay Siege only after Vaal Artefacts and only once you have a shield, they do nothing without one. No shield? Put those points into Sturdy Metal.'),
    },
  ],
};
