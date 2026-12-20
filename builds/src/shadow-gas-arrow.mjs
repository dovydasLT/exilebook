// Shadow: Gas Arrow through Blazing Vortex (The Flame of Hope), Infiltrator. A cold bow until level 50.
// Authoring file – `node tools/make-build.mjs` turns it into builds/shadow-gas-arrow.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// Which game item each (Lithuanian) slot name means: the app shows that item's picture and the base that fits the level.
const ITEMS = {
  'Lankas (1 set)': 'Bow',
  'The Flame of Hope (1 set)': 'Bow',
  'Strėlinė': 'Quiver',
  'Du durklai (2 set)': 'Dagger',
  'Batai': 'Boots:dex',
  'Žiedai, pirštinės': 'Ring,Gloves:dex',
  'Šarvai, šalmas': 'Body Armour:dex,Helmet:dex',
  'Šalmas': 'Helmet:dex_int',
  'Šarvai': 'Body Armour:dex_int',
  'Amuletas': 'Amulet',
  'Diržas': 'Belt',
};
const G = (slot, want, note = '') => ({ slot, want, note, ...(ITEMS[slot.lt] ? { item: ITEMS[slot.lt] } : {}) });

const BOW = T('Lankas (1 set)', 'Bow (set 1)');
const HOPE = T('The Flame of Hope (1 set)', 'The Flame of Hope (set 1)');
const DAGGERS = T('Du durklai (2 set)', 'Two daggers (set 2)');

export default {
  id: 'shadow-gas-arrow',
  name: 'Gas Arrow + Blazing Vortex – Infiltrator',
  class: 'Shadow',
  ascendancy: 'Infiltrator',
  checkedOn: '2026-12-20',
  revision: 1,
  style: 'clear',
  ratings: { boss: 4, clear: 5, safety: 3, ease: 3, budget: 3 },
  bossNote: T(
    'Bosui nuimi atsparumus su Frost Bomb ir Elemental Weakness, pastatai Blazing Vortex ir šaudai Gas Arrow per jį iš arti: sūkurys strėles padaugina, o dujų debesys sprogsta vienas po kito. Tikslaus boso nužudymo laiko neradau. Fubgun šį build\'ą vadina vienu stipriausių žaidime, KamiLabs bosams duoda 4 iš 5. poe.ninja gruodžio 20 d. taip žaidė 6 905 iš 11 778 Infiltrator (85+ lygio) – tai populiariausias Shadow build\'as.',
    'You strip the boss\'s resistances with Frost Bomb and Elemental Weakness, place Blazing Vortex and fire Gas Arrow through it from close range: the vortex multiplies the arrows and the gas clouds explode one after another. I found no exact boss kill time. Fubgun calls this one of the strongest builds in the game and KamiLabs rates it 4 of 5 on bosses. On poe.ninja on December 20, 6,905 of 11,778 Infiltrators (level 85+) played it, which makes it the most played Shadow build.',
  ),
  summary: T(
    'Lankas vietoj durklų. Unikalus lankas The Flame of Hope (50 lygis) duoda Blazing Vortex – ugnies sūkurį, kuris padaugina kiekvieną per jį paleistą strėlę. Gas Arrow debesys sprogsta aplink tave ir išvalo visą ekraną. Iki 50 lygio žaidi paprastu šalčio lanku.',
    'A bow instead of daggers. The unique bow The Flame of Hope (level 50) grants Blazing Vortex, a fire vortex that multiplies every arrow fired through it. The Gas Arrow clouds explode around you and clear the whole screen. Until level 50 you play an ordinary cold bow.',
  ),
  playstyle: [
    T('Iki 14 lygio: įsmeik kelis Lightning Rod, tada šaudyk Lightning Arrow.', 'Before level 14: plant a few Lightning Rods, then shoot Lightning Arrow.'),
    T('14–49 lygis: Ice Shot būriams, Herald of Ice susprogdina sušalusius. Prieš bosą – Frost Bomb.', 'Levels 14–49: Ice Shot for packs, Herald of Ice blows up what is frozen. Frost Bomb before a boss.'),
    T('Nuo 50 lygio, būriai: Blazing Vortex priešais save ir šaudyk Gas Arrow per jį. Daugiau nieko spausti nereikia.', 'From level 50, packs: Blazing Vortex in front of you, then fire Gas Arrow through it. Nothing else to press.'),
    T('Dodge roll iššaukia Projected Mirage – kopiją, kuri pati šaudo Gas Arrow.', 'A dodge roll calls Projected Mirage, a copy that fires Gas Arrow on its own.'),
    T('Bosai: Elemental Weakness → Frost Bomb → Blazing Vortex → Gas Arrow iš arti. Kai sūkurys ir Frost Bomb vėl paruošti, kartok.', 'Bosses: Elemental Weakness → Frost Bomb → Blazing Vortex → Gas Arrow from close range. Repeat when the vortex and Frost Bomb are ready again.'),
  ],
  weakPoints: [
    T('Be The Flame of Hope šito build\'o nėra, o be batų Birth of Fury dujos pačios nesprogsta. Batų lygio ir kainų netikrinau.', 'There is no build without The Flame of Hope, and without the Birth of Fury boots the gas does not explode on its own. I did not check the level of the boots or the prices.'),
    T('Iki 50 lygio tai kitas build\'as. Fubgun kampaniją eina su spąstais ir persimeta 50 lygyje; čia parinktas šalčio lankas, kad nereikėtų keisti pasyvų.', 'Before level 50 this is a different build. Fubgun runs the campaign with traps and switches at level 50; this plan uses a cold bow so you do not have to refund passives.'),
    T('The Flame of Hope visą žalą paverčia ugnimi (Avatar of Fire). Šaltis ir žaibas ant daiktų po 50 lygio nieko neduoda.', 'The Flame of Hope turns all your damage into fire (Avatar of Fire). Cold and lightning on gear do nothing after level 50.'),
    T('Frost Bomb ir Elemental Weakness neveikia priešų, kurių lygis per aukštas gem\'ui. T15 žemėlapiams abiejų reikia 18 lygio, o tam reikia daug Intelligence.', 'Frost Bomb and Elemental Weakness do not work on enemies whose level is too high for the gem. T15 maps need both at level 18, and that takes a lot of Intelligence.'),
    T('Atributų reikia visų trijų ir abiejuose weapon set\'uose. Tai dažniausia bėda komentaruose.', 'You need all three attributes, in both weapon sets. This is the most common problem in the comments.'),
    T('Tai ne vieno šūvio build\'as: žala ateina iš daugybės sprogimų, ne iš vieno smūgio. Pavojus lieka, kol bosas gyvas.', 'This is not a one-shot build: the damage comes from many explosions, not from one hit. You stay in danger while the boss lives.'),
    T('GGG jau kartą pakeitė Blazing Vortex (1.0.0c: nebekopijuoja grįžtančių strėlių). Fubgun sako, kad šitam build\'ui tai nepakenkė, bet sūkurys gali būti keičiamas vėl.', 'GGG already changed Blazing Vortex once (1.0.0c: it no longer copies returning arrows). Fubgun says this build was not hurt, but the vortex may be changed again.'),
  ],
  credits: [
    { who: 'Fubgun', what: T('build\'o idėja, gem\'ai, daiktai, ascendancy eilė', 'the build idea, gems, gear, ascendancy order'), url: 'https://mobalytics.gg/poe-2/builds/gas-arrow-shadow' },
    { who: 'Fubgun (video)', what: T('pilnas gidas su sutvarkytu veikėju', 'the full guide with an optimised character'), url: 'https://youtu.be/zhEqJPoNNBs' },
    { who: 'tsunoken', what: T('pirmasis parodė Gas Arrow per Blazing Vortex', 'first showed Gas Arrow through Blazing Vortex'), url: 'https://www.youtube.com/watch?v=T1He97P44JY' },
    { who: 'Kami (KamiLabs)', what: T('kaip veikia sūkurys ir atsparumų nuėmimas, įvertinimai, silpnos vietos', 'how the vortex and the resistance stripping work, ratings, weak points'), url: 'https://kami-labs.fr/path-of-exile-2/builds-path-of-exile-2/build-ombre-gas-arrow-infiltrator-saison-1-0/' },
    { who: 'poe.ninja', what: T('kiek Infiltrator taip žaidžia ir kokius support\'us deda', 'how many Infiltrators play it and which supports they use'), url: 'https://poe.ninja/poe2/builds/conquerorsofwraeclast?class=Infiltrator&skills=Gas+Arrow' },
    { who: 'Waypost', what: T('1.0.0c pakeitimas: grįžtančios strėlės', 'the 1.0.0c change to returning arrows'), url: 'https://waypost.gg/poe-2/patch-notes' },
  ],
  sourceNote: T(
    'Endgame dalis (nuo 50 lygio) – iš Fubgun gido. Kampanijos su šalčio lanku niekas iš šaltinių nerodė: ji sudėta čia iš įprasto Ice Shot starto, kad pasyvų nereikėtų keisti. Medžio taškus parinkau pats pagal tai, ką Fubgun mini (Spectral Ward, Subterfuge Mask), ir pagal žaidimo duomenis; jo tikslus medis gali skirtis. Weapon Set taškai sudėti į vieną bendrą eilę. Žaidime nebandyta.',
    'The endgame part (from level 50) comes from Fubgun\'s guide. None of the sources showed a campaign with a cold bow: it was put together here from the usual Ice Shot start so that no passives need refunding. I picked the tree points myself from what Fubgun mentions (Spectral Ward, Subterfuge Mask) and from the game data; his exact tree may differ. Weapon Set points are folded into one line. Not tested in game.',
  ),

  targets: [
    'Honed Instincts', 'Clean Shot', 'Mindful Awareness', 'Remorseless', 'Careful Aim', 'Heavy Ammunition',
    'Elemental Force', 'Stripped Defences', 'Primal Sundering', 'Volatile Catalyst', 'Burn Away',
    'Spectral Ward', 'Subterfuge Mask', 'Immaterial', 'Shimmering', 'Killer Instinct', 'Zone of Control', 'Sling Shots',
  ],
  ascendancyTargets: ['Expert Planning', "Target: Cadigan's Forge", 'The Grand Heist', 'Stolen Sight'],
  ascendancySteps: [
    { node: 'Expert Planning', choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('+1 panaudojimas kiekvienam skill\'ui su cooldown. Vėliau tai antras Blazing Vortex – dėl to čia ir reikia Infiltrator.', '+1 use for every skill with a cooldown. Later that means a second Blazing Vortex, which is why this build wants Infiltrator.') },
    { node: "Target: Cadigan's Forge", choice: 'Remnants of Kalguur', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Runic Ward – papildoma gyvybių juosta. Pasirinktas skill\'as nerezervuoja Spirit, todėl į Remnants of Kalguur sudėti Spirit support\'ai nieko nekainuoja.', 'Runic Ward is an extra life bar. The chosen skill reserves no Spirit, so the Spirit supports you put into Remnants of Kalguur cost nothing.') },
    { node: 'The Grand Heist', choice: "Cadigan's Masterwork", when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Sargybinis, kiekvienoje zonoje duodantis atsitiktinių runų stiprinimų.', 'A sentry that gives random runic bonuses in every area.') },
    { node: 'Stolen Sight', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Veikia tik kai šalia yra apakintas priešas. Fubgun tam naudoja jewel\'ą, kuris apakina pataikius – be jo šitą žingsnį palik paskutinį.', 'Only works while a Blinded enemy is near you. Fubgun uses a jewel that blinds on hit for this; without it, leave this step for last.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Dexterity, kol lankas ir gem\'ai tenkina. Nuo Act 3 dėk į Intelligence tiek, kiek prašo Frost Bomb ir Elemental Weakness; Strength – tik kiek reikia daiktams.',
    'Take Dexterity on attribute points while your bow and gems are satisfied. From Act 3 put points into Intelligence as Frost Bomb and Elemental Weakness ask for it; Strength only as much as items need.',
  ),

  rewardChoices: {
    'a2-relic-altar': 0,
    'a3-venom-draught': 2,
    'a4-tribal-medicine': 0,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 1,
    'a4-goddess-of-justice': 0,
  },
  areaNotes: {
    G1_5: T('Ginklo atlygiuose rinkis lanką. Durklas reikalingas tik antram set\'ui (Shroud).', 'Pick the bow in the weapon rewards. A dagger is only needed for the second set (Shroud).'),
    G1_12: T('The King in the Mists: +30 Spirit. Įsijunk Herald of Ice.', 'The King in the Mists: +30 Spirit. Turn on Herald of Ice.'),
    G2_2: T('Balbala čia duoda Barya – su ja Trial of the Sekhemas. Rinkis Infiltrator.', 'Balbala gives you the Barya here for the Trial of the Sekhemas. Choose Infiltrator.'),
    G2_13: T('Pirmas ascendancy: Cooldown Recovery Rate → Expert Planning.', 'First ascendancy: Cooldown Recovery Rate → Expert Planning.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo Trial of Chaos.', 'Xyclucian drops the Ultimatum for the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Įsijunk Wind Dancer šalia Herald of Ice.', 'Ignagduk: +30 Spirit. Turn on Wind Dancer next to Herald of Ice.'),
    G3_10: T('Antras ascendancy: Target: Cadigan\'s Forge, pasirink Remnants of Kalguur. Į jį dėk Clarity ir Vitality – Spirit jie nekainuos.', 'Second ascendancy: Target: Cadigan\'s Forge, choose Remnants of Kalguur. Put Clarity and Vitality into it: they will cost no Spirit.'),
    G5_1: T('50 lygis: pirk The Flame of Hope ir batus Birth of Fury. Tada pereik prie Gas Arrow.', 'Level 50: buy The Flame of Hope and the Birth of Fury boots. Then switch to Gas Arrow.'),
    G5_8_2: T('The Blighted: +40 Spirit. Grąžink Wind Dancer šalia Projected Mirage.', 'The Blighted: +40 Spirit. Bring Wind Dancer back next to Projected Mirage.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: žaibo lankas', 'Act 1: a lightning bow'),
      skills: [
        S('Lightning Arrow', ['Elemental Armament I', 'Innervate'], T('Būriams.', 'For packs.')),
        S('Lightning Rod', ['Concentrated Area', 'Elemental Armament I'], T('Pirma įsmeik kelis: Lightning Arrow žaibai juos susprogdina. Taip muši ir bosus.', 'Plant a few first: the beams of Lightning Arrow set them off. This is how you hit bosses too.')),
        S('Frost Bomb', [], T('Prieš bosą: mažina atsparumus.', 'Before a boss: lowers its resistances.')),
        S('Shroud', ['Conceal', 'Rapid Attacks I'], T('Judėjimas. Reikia durklo antrame set\'e.', 'Movement. Needs a dagger in the second set.')),
        S('Herald of Ice', ['Elemental Armament I'], T('Reikia 30 Spirit iš Freythorn.', 'Needs the 30 Spirit from Freythorn.'), 11),
      ],
      gear: [
        G(BOW, T('Kuo didesnė fizinė žala', 'As much physical damage as you can get'), T('Naujo ieškok kas kelis lygius: beveik visa žala ateina iš lanko.', 'Look for a new one every few levels: almost all your damage comes from the bow.')),
        G(T('Strėlinė', 'Quiver'), T('Pridėta žala atakoms', 'Added damage to attacks')),
        G(DAGGERS, T('Bet kokie', 'Any will do'), T('Tik dėl Shroud. Užtenka ir vieno.', 'Only there for Shroud. One is enough.')),
        G(T('Batai', 'Boots'), T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Shadow pradeda su durklu, bet lanką gali užsidėti iškart. Pirmą pirk pas pardavėją arba pasiimk iš pirmo ginklo atlygio.', 'Shadow starts with a dagger, but you can wear a bow at once. Buy the first one from a vendor or take it from the first weapon reward.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: Ice Shot', 'Act 2: Ice Shot'),
      skills: [
        S('Ice Shot', ['Ice Bite I', 'Elemental Armament I'], T('Pagrindinis skill\'as iki 50 lygio.', 'Your main skill until level 50.')),
        S('Herald of Ice', ['Magnified Area I', 'Elemental Armament I'], T('Sušalę priešai sprogsta.', 'Frozen enemies explode.')),
        S('Frost Bomb', ['Magnified Area I'], T('Prieš bosą.', 'Before a boss.')),
        S('Freezing Mark', ['Prolonged Duration I'], T('Ant boso: greičiau sušąla.', 'On a boss: it freezes faster.'), 22),
        S('Shroud', ['Conceal', 'Rapid Attacks I'], ''),
      ],
      gear: [
        G(BOW, T('Fizinė žala, + projectile skill lygiai', 'Physical damage, + projectile skill levels')),
        G(T('Strėlinė', 'Quiver'), T('Attack Speed, pridėta žala', 'Attack Speed, added damage')),
        G(T('Žiedai, pirštinės', 'Rings, gloves'), T('Pridėta žala atakoms, atsparumai', 'Added damage to attacks, resistances')),
        G(T('Batai', 'Boots'), T('15%+ Movement Speed', '15%+ Movement Speed')),
      ],
      notes: T('Trial of the Sekhemas: Infiltrator → Expert Planning.', 'Trial of the Sekhemas: Infiltrator → Expert Planning.'),
    },
    {
      fromLevel: 31, toLevel: 49, title: T('Act 3–4: ruošiesi lankui', 'Act 3–4: getting ready for the bow'),
      skills: [
        S('Ice Shot', ['Ice Bite II', 'Elemental Armament II', 'Fork', 'Rapid Attacks II'], T('Būriams. Jei bosas šąla lėtai, vietoj Fork dėk Cold Attunement.', 'For packs. If a boss freezes slowly, swap Fork for Cold Attunement.')),
        S('Herald of Ice', ['Magnified Area II', 'Elemental Armament II'], ''),
        S('Frost Bomb', ['Potent Exposure', 'Magnified Area II'], T('Kelk jo lygį: vėliau tai pagrindinis atsparumų nuėmėjas.', 'Keep levelling it: later it is your main resistance stripper.')),
        S('Elemental Weakness', ['Prolonged Duration II'], T('Prakeiksmas bosams. Prašo Intelligence.', 'A curse for bosses. Needs Intelligence.')),
        S('Remnants of Kalguur', ['Clarity I', 'Vitality I'], T('Po antro ascendancy. Spirit nerezervuoja.', 'After the second ascendancy. Reserves no Spirit.'), 36),
        S('Wind Dancer', ['Knockback'], T('Po antro +30 Spirit (The Azak Bog).', 'After the second +30 Spirit (The Azak Bog).'), 36),
        S('Tornado Shot', ['Durability II', 'Overabundance II'], T('Šaudyk per jį: išspjauna strėlių kopijas. Pratybos prieš Blazing Vortex.', 'Shoot through it: it spits out copies of your arrows. Practice for Blazing Vortex.')),
        S('Shroud', ['Conceal', 'Rapid Attacks II'], ''),
      ],
      gear: [
        G(BOW, T('Fizinė žala, + projectile skill lygiai', 'Physical damage, + projectile skill levels')),
        G(DAGGERS, T('Attack Speed ir Intelligence', 'Attack Speed and Intelligence'), T('Jų žala nesvarbi. Šiame set\'e bus Frost Bomb ir Elemental Weakness.', 'Their damage does not matter. Frost Bomb and Elemental Weakness go into this set.')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), T('Evasion, Life, atsparumai', 'Evasion, life, resistances')),
        G(T('Žiedai, pirštinės', 'Rings, gloves'), T('Pridėta žala atakoms, atsparumai', 'Added damage to attacks, resistances')),
      ],
      notes: T('Trial of Chaos: Target: Cadigan\'s Forge. Taupyk valiutą 50 lygiui – tada pirksi The Flame of Hope ir Birth of Fury.', 'Trial of Chaos: Target: Cadigan\'s Forge. Save currency for level 50, when you buy The Flame of Hope and Birth of Fury.'),
    },
    {
      fromLevel: 50, toLevel: 72, title: T('Act 5–6 ir pirmi žemėlapiai: Gas Arrow', 'Act 5–6 and first maps: Gas Arrow'),
      skills: [
        S('Gas Arrow', ['Fire Attunement', 'Elemental Armament II', 'Heavy Projectiles II', 'Fire Mastery'], T('1 set. Šaudyk per Blazing Vortex. Žala ateina iš debesų sprogimų, ne iš strėlės.', 'Set 1. Fire it through Blazing Vortex. The damage comes from the cloud explosions, not from the arrow.')),
        S('Blazing Vortex', ['Multishot II', 'Cooldown Recovery II', 'Concentrated Area', 'Durability II'], T('Skill\'ą duoda pats lankas. Durability II leidžia sūkuriui atlaikyti daugiau strėlių.', 'The bow itself grants the skill. Durability II lets the vortex take more arrows before it vanishes.'), 50),
        S('Projected Mirage', ['Concentrated Area', 'Cooldown Recovery II', 'Elemental Armament II'], T('60 Spirit. Į jo lizdą įdėk antrą Gas Arrow: support\'ai skirti jam.', '60 Spirit. Socket a second Gas Arrow into it: the supports are for that gem.')),
        S('Frost Bomb', ['Potent Exposure', 'Prolonged Duration II', 'Magnified Area II'], T('2 set. Prieš bosą.', 'Set 2. Before a boss.')),
        S('Elemental Weakness', ['Efficiency II', 'Prolonged Duration II', 'Heightened Curse', 'Cursed Ground'], T('2 set. Bosas turi stovėti prakeiktoje vietoje.', 'Set 2. The boss has to stand in the cursed area.')),
        S('Remnants of Kalguur', ['Precision II', 'Herbalism II', 'Vitality II', 'Clarity II'], T('Spirit nekainuoja. Kad įdėtum support\'us, trumpam išjunk Projected Mirage.', 'Costs no Spirit. To socket the supports, turn Projected Mirage off for a moment.')),
        S('Wind Dancer', ['Knockback'], T('Grįžta po +40 Spirit Act 5.', 'Comes back after the +40 Spirit in Act 5.'), 58),
        S('Shroud', ['Conceal', 'Rapid Attacks II'], T('Judėjimas, 2 set.', 'Movement, set 2.')),
      ],
      gear: [
        G(HOPE, T('Svarbus tik Blazing Vortex lygis ir lizdai', 'Only the level and sockets of Blazing Vortex matter'), T('Nuo 50 lygio. 20 lygio skill\'o nereikia – tinka bet koks.', 'From level 50. You do not need a level 20 skill, any level works.')),
        G(DAGGERS, T('Attack Speed ir Intelligence', 'Attack Speed and Intelligence'), T('Tik tam, kad galėtum naudoti Frost Bomb ir Elemental Weakness.', 'Only there so you can use Frost Bomb and Elemental Weakness.')),
        G(T('Batai', 'Boots'), T('Birth of Fury', 'Birth of Fury'), T('Be jų dujos pačios nesprogsta.', 'Without them the gas does not explode on its own.')),
        G(T('Strėlinė', 'Quiver'), T('Žala lankui, projectile skill lygiai, Attack Speed', 'Bow damage, projectile skill levels, Attack Speed')),
        G(T('Žiedai, pirštinės', 'Rings, gloves'), T('Fire Damage atakoms, Life, atsparumai', 'Fire damage to attacks, life, resistances'), T('Attack Speed būna tik ant pirštinių.', 'Attack Speed only comes on gloves.')),
        G(T('Šalmas', 'Helmet'), T('Kuo daugiau Energy Shield (400+), Intelligence', 'As much Energy Shield as possible (400+), Intelligence'), T('Subterfuge Mask jo Energy Shield paverčia Evasion.', 'Subterfuge Mask turns its Energy Shield into Evasion.')),
      ],
      notes: T('Pereik tik turėdamas ir lanką, ir batus. Iki 58 lygio Spirit užtenka tik Projected Mirage; Herald of Ice išimk – po Avatar of Fire jis nebeveikia.', 'Switch only once you have both the bow and the boots. Until level 58 your Spirit only fits Projected Mirage; take out Herald of Ice, it no longer works under Avatar of Fire.'),
    },
    {
      fromLevel: 73, toLevel: 100, title: T('Žemėlapiai: sprogimai per visą ekraną', 'Maps: explosions across the screen'),
      skills: [
        S('Gas Arrow', ['Fire Attunement', 'Elemental Armament II', 'Heavy Projectiles II', 'Fire Mastery', 'Close Combat II'], T('Close Combat II – bosams ir Expedition. Atviruose žemėlapiuose Fubgun vietoj jo deda tolimo šūvio support\'ą (čia tai Longshot II).', 'Close Combat II is for bosses and Expedition. In open maps Fubgun swaps it for a long-range support (Longshot II here).')),
        S('Blazing Vortex', ['Multishot II', 'Cooldown Recovery II', 'Concentrated Area', 'Durability II', 'Rapid Attacks II'], T('Visų lizdų neturėsi iki maždaug 90 lygio.', 'You will not have every socket until around level 90.')),
        S('Projected Mirage', ['Concentrated Area', 'Cooldown Recovery II', 'Elemental Armament II', 'Heavy Projectiles II'], T('60 Spirit. Viduje – antras Gas Arrow.', '60 Spirit. A second Gas Arrow sits inside.')),
        S('Frost Bomb', ['Potent Exposure', 'Prolonged Duration II', 'Magnified Area II'], T('2 set. Bent 18 lygio.', 'Set 2. Level 18 at least.')),
        S('Elemental Weakness', ['Efficiency II', 'Prolonged Duration II', 'Heightened Curse', 'Cursed Ground'], T('2 set. Bent 18 lygio.', 'Set 2. Level 18 at least.')),
        S('Remnants of Kalguur', ['Precision II', 'Herbalism II', 'Vitality II', 'Clarity II', 'Cool Headed'], T('Penki Spirit support\'ai už dyką.', 'Five Spirit supports for free.')),
        S('Wind Dancer', ['Knockback'], T('30 Spirit.', '30 Spirit.')),
        S('Ghost Dance', ['Cooldown Recovery II'], T('30 Spirit. Telpa tik kai amuletas duoda bent 20–30 Spirit.', '30 Spirit. Only fits once your amulet gives 20–30 Spirit.')),
        S('Shroud', ['Conceal', 'Rapid Attacks II'], ''),
        S('Mana Remnants', ['Abundant Remnants II', 'Harmonic Remnants II'], T('Neprivalomas, dar 30 Spirit. Rečiau geri mana flask.', 'Optional, another 30 Spirit. You drink the mana flask less often.')),
      ],
      gear: [
        G(HOPE, T('Blazing Vortex su visais lizdais', 'Blazing Vortex with every socket'), T('Brangesnė versija: retas lankas su dideliu fiziniu DPS 1 set\'e, o The Flame of Hope – 2 set\'e.', 'The expensive version: a rare bow with high physical DPS in set 1 and The Flame of Hope in set 2.')),
        G(T('Strėlinė', 'Quiver'), T('Reta: žala lankui, projectile skill lygiai', 'A rare one: bow damage, projectile skill levels'), T('Vėliau Drillneck.', 'Later Drillneck.')),
        G(DAGGERS, T('Attack Speed ir Intelligence', 'Attack Speed and Intelligence'), T('Frost Bomb, Elemental Weakness ir Shroud.', 'Frost Bomb, Elemental Weakness and Shroud.')),
        G(T('Šarvai', 'Body armour'), T('Labai daug Evasion arba Evasion + Energy Shield', 'Very high Evasion, or Evasion + Energy Shield'), T('Dėl Spectral Ward. Brangus tikslas – Pragmatism: su charm Beira\'s Anguish jis sprogdina dujas be Birth of Fury.', 'For Spectral Ward. The expensive goal is Pragmatism: with the Beira\'s Anguish charm it detonates the gas without Birth of Fury.')),
        G(T('Šalmas', 'Helmet'), T('400–500 Energy Shield, atsparumai, Intelligence', '400–500 Energy Shield, resistances, Intelligence')),
        G(T('Amuletas', 'Amulet'), T('+ projectile skill lygiai, atributai, 30+ Spirit', '+ projectile skill levels, attributes, 30+ Spirit'), T('Fubgun ant jo anoint\'ina Honed Blade.', 'Fubgun anoints Honed Blade on it.')),
        G(T('Diržas', 'Belt'), T('Life, Strength, atsparumai', 'Life, Strength, resistances')),
      ],
      notes: T('75% atsparumai prieš pirmą žemėlapį. Tolesni Fubgun etapai (Pragmatism, Headhunter, lineage gem\'ai) kainuoja šimtus Divine – čia jie tik paminėti.', '75% resistances before your first map. Fubgun\'s later steps (Pragmatism, Headhunter, lineage gems) cost hundreds of Divine and are only mentioned here.'),
    },
  ],
};
