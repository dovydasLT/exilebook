// Warrior: Shield Wall shattered by warcries that have no cooldown, Warbringer.
// Authoring file – `node tools/make-build.mjs` turns it into builds/warrior-shield-wall.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// `item` is the game item class (and armour kind) whose picture and base the app shows for the row.
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const SHIELD = T('Skydas', 'Shield');
const MACE = T('Vienarankė kuoka', 'One-handed mace');
const RINGS = T('Žiedai', 'Rings');
const GLOVES = T('Pirštinės', 'Gloves');
const BOOTS = T('Batai', 'Boots');
const AMULET = T('Amuletas', 'Amulet');
const ARMOUR = T('Šarvai, šalmas', 'Body armour, helmet');

export default {
  id: 'warrior-shield-wall',
  name: 'Shield Wall – Warbringer',
  class: 'Warrior',
  ascendancy: 'Warbringer',
  checkedOn: '2026-12-20',
  revision: 1,
  style: 'clear',
  ratings: { boss: 3, clear: 4, safety: 4, ease: 3, budget: 5 },
  bossNote: T(
    'Bosams tas pats ritmas: siena, šūksnis, siena, šūksnis. Žaidėjas Faithful su 97 lygio Shield Wall Warbringer hardcore režime nukovė Sevira; pagal jo įrašo skyrius kova trunka apie 50 sekundžių. Patikima, bet ne akimirksniu: Earthshatter Titan bosus muša greičiau.',
    'The same rhythm works on bosses: wall, warcry, wall, warcry. The player Faithful killed Sevira in hardcore with a level 97 Shield Wall Warbringer; by the chapters of his video the fight takes about 50 seconds. Reliable, but not instant: Earthshatter Titan kills bosses faster.',
  ),
  summary: T(
    'Pastatai žemės sieną ir šūksniu ją susprogdini. Warbringer šūksniai neturi cooldown, todėl gali tai kartoti be pertraukos. Žala ateina iš skydo armour, todėl brangaus ginklo nereikia.',
    'You raise a wall of earth and shatter it with a warcry. Warbringer warcries have no cooldown, so you can repeat that without a break. The damage comes from the armour on your shield, so you do not need an expensive weapon.',
  ),
  playstyle: [
    T('Iki 22 lygio: pirmas Rolling Slam smūgis, tada iškart Boneshatter.', 'Before level 22: the first hit of Rolling Slam, then Boneshatter at once.'),
    T('Nuo 22 lygio: Shield Wall → Infernal Cry → Shield Wall → Infernal Cry.', 'From level 22: Shield Wall → Infernal Cry → Shield Wall → Infernal Cry.'),
    T('Sieną statyk prieš būrį, ne už jo: ji sprogsta į priekį ir aplink save.', 'Raise the wall in front of the pack, not behind it: it explodes forward and around itself.'),
    T('Bosai: War Banner, tada pakaitom Shield Wall ir Fortifying Cry. Kai bosas neteko armour, vienas Sunder.', 'Bosses: War Banner, then alternate Shield Wall and Fortifying Cry. Once the boss has lost its armour, one Sunder.'),
    T('Leap Slam ir Shield Charge irgi susprogdina sienas. Naudok juos ir judėti, ir sprogdinti.', 'Leap Slam and Shield Charge also shatter walls. Use them both to move and to detonate.'),
  ],
  weakPoints: [
    T('Iki 22 lygio Shield Wall neturi, žaidi paprastą kuokos build\'ą.', 'No Shield Wall before level 22, you play an ordinary mace build.'),
    T('Vėliau žala auga lėčiau nei kitų build\'ų. Apie tai įspėja cArn_ ir lundburgerr (pasak jo, nuo maždaug 90 lygio).', 'Later on, damage grows more slowly than in other builds. cArn_ and lundburgerr both warn about this (the latter says from about level 90).'),
    T('Du mygtukai visą laiką. Siena be tavo šūksnio ar slam\'o daro mažai.', 'Two buttons all the time. A wall without your warcry or slam does little.'),
    T('Shield Wall ir šūksniai suryja daug manos. Reikia mana leech arba manos ant žiedų.', 'Shield Wall and warcries eat a lot of mana. You need mana leech or mana on rings.'),
    T('Senas variantas su Nebuloch ir garantuotais kritais 1.0 nebeveikia. Nekopijuok senų gidų.', 'The old version with Nebuloch and guaranteed crits no longer works in 1.0. Do not copy old guides.'),
  ],
  credits: [
    { who: 'cArn_ (Maxroll)', what: T('rotacija, ascendancy tvarka, endgame kryptis', 'rotation, ascendancy order, endgame direction'), url: 'https://maxroll.gg/poe2/build-guides/shield-wall-warbringer-build-guide' },
    { who: 'kingkongor', what: T('Warbringer kampanija su Shield Wall ir Infernal Cry', 'Warbringer campaign with Shield Wall and Infernal Cry'), url: 'https://mobalytics.gg/poe-2/builds/stampede-warrior-kingkongor' },
    { who: 'lundburgerr', what: T('1.0 pakeitimai, pasyvų kryptis, support\'ai pagal aktus', '1.0 changes, direction of the passives, supports by act'), url: 'https://mobalytics.gg/poe-2/builds/warrior-league-start-lundburgerr' },
    { who: 'Chrix (RaidDex)', what: T('žaidimo stilius ir silpnos vietos', 'playstyle and weak points'), url: 'https://raiddex.com/en/path-of-exile-2/builds/shield-wall-warbringer' },
    { who: 'Faithful', what: T('Sevira kova hardcore režime', 'the Sevira fight in hardcore'), url: 'https://www.youtube.com/watch?v=F7bokIQ4blU' },
  ],
  sourceNote: T(
    'Rotacija ir ascendancy – iš cArn_ gido, kampanija – iš kingkongor ir lundburgerr. Pasyvų kelią suskaičiavo ši programa, tekstai parašyti iš naujo, žaidime build\'as netikrintas. Weapon Set taškai sudėti į vieną eilę.',
    'The rotation and ascendancy come from cArn_\'s guide, the campaign from kingkongor and lundburgerr. This app computed the passive path, the texts were written from scratch, and the build has not been tested in game. Weapon Set points are folded into one line.',
  ),

  targets: [
    'Brutal', 'Smash', 'Relentless', 'Vocal Empowerment', 'Admonisher', 'Reverberating Impact', 'Impact Force',
    'Behemoth', 'Cacophony', 'Mighty Tower', 'Colossal Shield', 'Tempered Defences', 'Bolstering Yell', 'Urgent Call',
    'Made to Last', 'Heavy Armour', 'Impact Area', 'Greatest Defence', 'Pile On', 'Crushing Judgement', 'Roaring Cries',
  ],
  ascendancyTargets: ["Warcaller's Bellow", "Anvil's Weight", 'Imploding Impacts', 'Jade Heritage'],
  ascendancySteps: [
    { node: "Warcaller's Bellow", when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Šūksniai nebeturi cooldown ir sprogdina lavonus. Ant šito laikosi visas build\'as.', 'Warcries no longer have a cooldown and they explode corpses. The whole build rests on this.') },
    { node: "Anvil's Weight", when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Kiekvienas smūgis laužo armour, atskiro support\'o nereikia.', 'Every hit breaks armour, no support gem needed.') },
    { node: 'Imploding Impacts', when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Priešo armour nukrenta žemiau nulio, todėl fizinė žala dar didesnė.', 'Enemy armour goes below zero, so physical damage is even higher.') },
    { node: 'Jade Heritage', when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Kaupi Jade ir gali trumpam apsišarvuoti su Encase in Jade.', 'You gather Jade and can cover yourself with Encase in Jade for a moment.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Strength. Dexterity ir Intelligence – tik tiek, kiek prašo support gem\'ai.',
    'Take Strength on attribute points. Dexterity and Intelligence only as much as support gems ask for.',
  ),

  rewardChoices: {
    'a2-relic-altar': 1,
    'a3-venom-draught': 0,
    'a4-tribal-medicine': 0,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 1,
    'a4-goddess-of-justice': 0,
  },
  areaNotes: {
    G1_12: T('Nukauk The King in the Mists: +30 Spirit. Įsijunk Herald of Ash.', 'Kill The King in the Mists: +30 Spirit. Turn on Herald of Ash.'),
    G2_2: T('Balbala čia duoda Barya – su ja eik į Trial of the Sekhemas.', 'Balbala gives a Barya here. Use it for the Trial of the Sekhemas.'),
    G2_13: T('Pirmas ascendancy: Warcaller\'s Bellow. 22 lygyje pjauk Shield Wall ir užsidėk skydą su daug armour.', 'First ascendancy: Warcaller\'s Bellow. At level 22 cut Shield Wall and put on a shield with a lot of armour.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo eisi į Trial of Chaos.', 'Xyclucian gives an Ultimatum. It opens the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Įjunk War Banner.', 'Ignagduk: +30 Spirit. Turn on War Banner.'),
    G3_10: T('Antras ascendancy: Anvil\'s Weight.', 'Second ascendancy: Anvil\'s Weight.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 21, title: T('Iki Shield Wall: Rolling Slam ir Boneshatter', 'Before Shield Wall: Rolling Slam and Boneshatter'),
      skills: [
        S('Rolling Slam', ['Brink I', 'Rapid Attacks I'], T('Tik pirmas smūgis, kad priešai būtų paruošti Boneshatter.', 'Only the first hit, so enemies are primed for Boneshatter.')),
        S('Boneshatter', ['Impact Shockwave', 'Magnified Area I'], T('Spausk, kai priešas pažymėtas baltai.', 'Press it when the enemy has the white mark.')),
        S('Infernal Cry', ['Tireless'], T('Prieš didelį būrį ar bosą.', 'Before a big pack or a boss.'), 6),
        S('Herald of Ash', ['Magnified Area I'], T('Po Freythorn (+30 Spirit).', 'After Freythorn (+30 Spirit).'), 11),
        S('Perfect Strike', ['Window of Opportunity I', 'Fire Attunement'], T('Bosams. Paleisk, kai kuoka sužimba.', 'For bosses. Release when the mace flashes.'), 14),
      ],
      gear: [
        G(T('Dvirankė kuoka', 'Two-handed mace'), 'Two Hand Mace', T('Fizinė žala', 'Physical damage'), T('Skydo dar nereikia, bet gerą pasidėk į Stash.', 'You do not need a shield yet, but put a good one in your stash.')),
        G(T('Šarvai', 'Body armour'), 'Body Armour:str', T('Life ir atsparumai', 'Life and resistances')),
        G(BOOTS, 'Boots:str', T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Nuo 18 lygio ieškok skydo, kurio armour kuo didesnis. Nuo jo priklausys visa žala.', 'From level 18 look for a shield with as much armour as possible. All your damage will depend on it.'),
    },
    {
      fromLevel: 22, toLevel: 40, title: T('Act 2–3: siena ir šūksnis', 'Act 2–3: wall and warcry'),
      skills: [
        S('Shield Wall', ['Rapid Attacks I', 'Brutality I', 'Magnified Area I'], T('Pagrindinis skill\'as ir būriams, ir bosams.', 'The main skill for both packs and bosses.')),
        S('Infernal Cry', ['Raging Cry', 'Tireless'], T('Susprogdina sieną ir sustiprina kitą ataką.', 'Shatters the wall and empowers your next attack.')),
        S('Fortifying Cry', ['Raging Cry', 'Brutality I'], T('Antras šūksnis: duoda Guard ir pats daro žalą.', 'The second warcry: gives Guard and deals damage itself.'), 31),
        S('Leap Slam', ['Rapid Attacks I'], T('Judėjimas, taip pat sprogdina sieną.', 'Movement, also shatters the wall.')),
        S('Resonating Shield', ['Armour Demolisher I'], T('Bosams: laikyk ir laužyk armour, tuo metu blokuoji.', 'For bosses: hold it to break armour, you block meanwhile.')),
        S('Herald of Ash', ['Magnified Area I'], ''),
        S('War Banner', [], T('Po antro +30 Spirit. Statyk bosams.', 'After the second +30 Spirit. Place it for bosses.'), 36),
      ],
      gear: [
        G(SHIELD, 'TowerShield', T('Kuo daugiau armour', 'As much armour as possible'), T('Svarbiausias daiktas. Keisk, kai tik randi su didesniu armour.', 'The most important item. Change it whenever you find one with more armour.')),
        G(MACE, 'One Hand Mace', T('Attack Speed', 'Attack Speed'), T('Jos žala Shield Wall nerūpi.', 'Its damage does not matter for Shield Wall.')),
        G(RINGS, 'Ring', T('Mana, mana leech, atsparumai', 'Mana, mana leech, resistances')),
        G(ARMOUR, 'Body Armour:str,Helmet:str', T('Armour, Life, atsparumai', 'Armour, life, resistances')),
      ],
      notes: T('Daug gidų čia siūlo Fire Attunement. Pagal skaičius jis ir Brutality I duoda po +25%, bet su Brutality I viskas lieka fizinė žala, o ją stiprina sulaužytas armour.', 'Many guides suggest Fire Attunement here. By the numbers it and Brutality I both give +25%, but with Brutality I everything stays physical, and broken armour boosts that.'),
    },
    {
      fromLevel: 41, toLevel: 65, title: T('Act 4–6: greitesnės sienos', 'Act 4–6: faster walls'),
      skills: [
        S('Shield Wall', ['Rapid Attacks II', 'Brutality II', 'Heavy Swing', 'Magnified Area II'], T('Gali pastatyti dvi sienas iš eilės ir susprogdinti abi vienu šūksniu.', 'You can raise two walls in a row and shatter both with one warcry.')),
        S('Infernal Cry', ['Raging Cry', 'Tireless', 'Cooldown Recovery I'], T('Kas kelis šūksnius, kad atakos liktų sustiprintos.', 'Every few warcries, to keep your attacks empowered.')),
        S('Fortifying Cry', ['Raging Cry', 'Heavy Swing', 'Brutality II'], T('Visą kitą laiką.', 'The rest of the time.')),
        S('Sunder', ['Rage II', 'Rapid Attacks II'], T('Bosui, kai armour jau sulaužytas. Taip pat sprogdina sieną.', 'On a boss once its armour is broken. Also shatters the wall.')),
        S('Leap Slam', ['Rapid Attacks II', 'Rage II'], ''),
        S('Herald of Ash', ['Magnified Area II'], ''),
        S('War Banner', ['Prolonged Duration II', 'Magnified Area II'], T('Bosams, kai pilna Glory.', 'For bosses, when Glory is full.')),
      ],
      gear: [
        G(SHIELD, 'TowerShield', T('Armour, Life, atsparumai', 'Armour, life, resistances')),
        G(MACE, 'One Hand Mace', T('Attack Speed, + melee skill lygiai', 'Attack Speed, + melee skill levels')),
        G(GLOVES, 'Gloves:str', T('Attack Speed, Life', 'Attack Speed, life')),
        G(ARMOUR, 'Body Armour:str,Helmet:str', T('Armour, Life, artėk prie 75% atsparumų', 'Armour, life, get close to 75% resistances')),
      ],
      notes: T('Blighted Crypt (Act 5) duoda +40 Spirit: įjunk Magma Barrier, jis prideda block chance.', 'Blighted Crypt (Act 5) gives +40 Spirit: turn on Magma Barrier, it adds block chance.'),
    },
    {
      fromLevel: 66, toLevel: 100, title: T('Žemėlapiai', 'Maps'),
      skills: [
        S('Shield Wall', ['Rapid Attacks II', 'Magnified Area II', 'Brutality II', 'Pure Brutality', 'Heavy Swing'], T('Su mažiau lizdų išmesk Heavy Swing. Pure Brutality čia nieko neatima, nes visa žala fizinė.', 'With fewer sockets drop Heavy Swing. Pure Brutality costs nothing here, because all the damage is physical.')),
        S('Fortifying Cry', ['Raging Cry', 'Heavy Swing', 'Brutality II', 'Magnified Area II'], T('Pagrindinis sprogdiklis.', 'The main detonator.')),
        S('Infernal Cry', ['Raging Cry', 'Tireless', 'Cooldown Recovery II'], T('Kai baigiasi sustiprintos atakos.', 'When you run out of empowered attacks.')),
        S('Sunder', ['Prolonged Duration II', 'Rapid Attacks II', 'Rage III'], T('Vieną kartą bosui be armour.', 'Once on a boss without armour.')),
        S('Leap Slam', ['Rapid Attacks II', 'Holy Descent', 'Rage III'], ''),
        S('Shield Charge', ['Rapid Attacks II', 'Rage III'], T('Atviroje vietoje: bėgdamas blokuoji.', 'In the open: you block while running.')),
        S('Herald of Ash', ['Magnified Area II'], T('30 Spirit.', '30 Spirit.')),
        S('War Banner', ['Prolonged Duration II', 'Magnified Area II'], T('30 Spirit. Bosams.', '30 Spirit. For bosses.')),
        S('Magma Barrier', [], T('30 Spirit. Daugiau block chance.', '30 Spirit. More block chance.')),
      ],
      gear: [
        G(SHIELD, 'TowerShield', T('Didžiausias armour, Life', 'The highest armour, life')),
        G(MACE, 'One Hand Mace', T('+ melee skill lygiai, Attack Speed', '+ melee skill levels, Attack Speed')),
        G(GLOVES, 'Gloves:str', T('Attack Speed, + melee skill lygiai, Life', 'Attack Speed, + melee skill levels, life')),
        G(AMULET, 'Amulet', T('+ melee skill lygiai, Life, Armour', '+ melee skill levels, life, armour')),
        G(ARMOUR, 'Body Armour:str,Helmet:str', T('Armour, Life, „Armour also applies to Elemental Damage"', 'Armour, life, "Armour also applies to Elemental Damage"')),
      ],
      notes: T('Didysis tobulinimas – du lineage gem\'ai kartu: Ahn\'s Citadel paverčia sieną fissure, o tada Kaom\'s Madness prideda dar tris, ir sprogimai uždengia didelę ekrano dalį. Vienas Kaom\'s Madness be Ahn\'s Citadel į Shield Wall netinka.', 'The big upgrade is two lineage gems together: Ahn\'s Citadel turns the wall into a fissure, then Kaom\'s Madness adds three more, and the explosions cover a large part of the screen. Kaom\'s Madness alone, without Ahn\'s Citadel, does not fit Shield Wall.'),
    },
  ],
};
