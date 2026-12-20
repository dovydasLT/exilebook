// Shadow: Eclipse burst with Shadow Assault, Assassin. The same two daggers in both weapon sets.
// Authoring file – `node tools/make-build.mjs` turns it into builds/shadow-eclipse.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// `item` is the game item class (and armour kind) whose picture and base the app shows for the row.
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const DAGGERS = T('Durklai', 'Daggers');
const RINGS_GLOVES = T('Žiedai, pirštinės', 'Rings, gloves');
const BOOTS = T('Batai', 'Boots');
const AMULET = T('Amuletas', 'Amulet');
const BELT = T('Diržas', 'Belt');

export default {
  id: 'shadow-eclipse',
  name: 'Eclipse Shadow Assault – Assassin',
  class: 'Shadow',
  ascendancy: 'Assassin',
  checkedOn: '2026-12-20',
  revision: 2,
  style: 'boss',
  ratings: { boss: 5, clear: 5, safety: 2, ease: 2, budget: 3 },
  bossNote: T(
    'Prisikviesi Shades, įjungi Eclipse ir laikai Shadow Assault – visa žala sukrenta per kelias sekundes: Scorpius taip nurodo nužudęs Arbiter of Ash ir Arbiter of Divinity, o Lazy Exile – daugumą žemėlapių bosų. Tai greitas burst, ne vienas smūgis; tikslaus laiko su tikslia įranga niekas nepaskelbė.',
    'You gather Shades, cast Eclipse and hold Shadow Assault, so all your damage lands within a few seconds: Scorpius reports killing Arbiter of Ash and Arbiter of Divinity this way, and Lazy Exile most map bosses. It is a fast burst, not a single hit; nobody has published an exact time with exact gear.',
  ),
  summary: T(
    'Du durklai ir puolimas iš Stealth. Blade of Night išvalo būrius, Shadow Assault skirtas bosams, o nuo 52 lygio Eclipse kiekvieną smūgį paverčia ambush\'u. Greitas ir labai stiprus prieš bosus, bet trapus ir reikalauja gerų durklų.',
    'Two daggers and attacks out of Stealth. Blade of Night clears packs, Shadow Assault is for bosses, and from level 52 Eclipse turns every hit into an ambush. Fast and very strong against bosses, but fragile and hungry for good daggers.',
  ),
  playstyle: [
    T('Shroud į šoną nuo būrio, ne į jo vidurį: turi likti vietos įsibėgėti.', 'Shroud to the side of a pack, not into the middle: you need room to dash back in.'),
    T('Blade of Night iš Stealth – šoki į būrį ir smogi visiems aplink.', 'Blade of Night from Stealth: you dash in and hit everything around the target.'),
    T('Bloodstalker (po pirmo ascendancy) – antras įėjimas į Stealth. Toliau vėl Blade of Night.', 'Bloodstalker (after the first ascendancy) is your second way into Stealth. Then Blade of Night again.'),
    T('Nužudytas priešas atstato Shroud. Žudyk kitu skill\'u, ne pačiu Shroud.', 'A kill resets Shroud. Make the kill with another skill, not with Shroud itself.'),
    T('Bosai iki 52 lygio: Blade of Night → Shroud → Ethereal Knives iš Stealth → Shadow Assault.', 'Bosses before level 52: Blade of Night → Shroud → Ethereal Knives from Stealth → Shadow Assault.'),
    T('Bosai nuo 52 lygio: Shroud → Shadow Assault → Bloodstalker → Shadow Assault → Blade of Night → Nightmare → Eclipse, tada laikyk Shadow Assault.', 'Bosses from level 52: Shroud → Shadow Assault → Bloodstalker → Shadow Assault → Blade of Night → Nightmare → Eclipse, then hold Shadow Assault.'),
    T('Jei bosas atlaikė, atsitrauk į Stealth, vėl užpildyk Eclipse ir kartok.', 'If the boss survives, go back into Stealth, refill Eclipse and repeat.'),
  ],
  weakPoints: [
    T('Be Stealth ar Eclipse žalos beveik nėra. Jei tave pastebėjo, pirma pasislėpk.', 'Outside Stealth or Eclipse you deal almost no damage. If you get spotted, hide first.'),
    T('Trapus: kovoji iš arti, o gynyba ateina vėlai. Hardcore šito nesirink.', 'Fragile: you fight up close and the defences come late. Not a pick for hardcore.'),
    T('Pradžia lėta. Tikroji jėga – nuo 52 lygio, kai atsiranda Eclipse.', 'Slow start. The real power comes at level 52 with Eclipse.'),
    T('Viskas priklauso nuo durklų. Jei smūgis būrio nebeužmuša, pirma keisk durklus.', 'Everything depends on the daggers. If one hit no longer kills a pack, replace the daggers first.'),
    T('Kiek trunka Eclipse, gidai nesutaria: Scorpius rodo beveik nuolatinį, Lazy Exile po nerf\'ų mini apie 4 sekundes. Planuok trumpą langą.', 'Guides disagree on how long Eclipse lasts: Scorpius shows it nearly permanent, Lazy Exile says about 4 seconds after the nerfs. Plan for a short window.'),
    T('Keli bosai vienu metu – silpnoji vieta.', 'Several bosses at once are the weak spot.'),
    T('GGG ruošia Assassin balanso pakeitimus (ypač Prospero\'s Coins), bet detalių dar nėra. Po pataisos šį build\'ą reikės peržiūrėti.', 'GGG is preparing Assassin balance changes (Prospero\'s Coins above all) but has given no details yet. This build needs another look after that patch.'),
  ],
  credits: [
    { who: 'Scorpius', what: T('3 mygtukų Assassin: skill\'ai, bosų rotacija, Arbiter of Ash ir Divinity', '3-button Assassin: skills, boss rotation, Arbiter of Ash and Divinity'), url: 'https://www.youtube.com/watch?v=NFAXOcs_6qE' },
    { who: 'Kami Labs', what: T('Scorpius build\'o etapai, support\'ai ir Spirit skaičiavimas', 'stages, supports and Spirit budget of the Scorpius build'), url: 'https://kami-labs.fr/path-of-exile-2/builds-path-of-exile-2/build-ombre-blade-of-night-assassin-saison-1-0/' },
    { who: 'Lazy Exile', what: T('pasyvų medis pagal aktus', 'passive tree by act'), url: 'https://mobalytics.gg/poe-2/builds/lazy-exile-shadow-eclipse-assassin-league-starter' },
    { who: 'Game8', what: T('Lazy Exile 90 lygio versija: durklų bazės, Eclipse langas, silpnybės', 'Lazy Exile\'s level 90 version: dagger bases, Eclipse window, weaknesses'), url: 'https://game8.co/games/Path-of-Exile-2/archives/650314' },
    { who: 'ConquestCapped', what: T('kampanijos atlygiai ir įrangos kainos', 'campaign rewards and gear prices'), url: 'https://conquestcapped.com/guides/path-of-exile-2/eclipse-assassin-build/' },
    { who: 'PoExile', what: T('GGG paskelbtų pakeitimų santrauka', 'summary of the changes GGG announced'), url: 'https://poexile.com/news/2026-12-16-official-what-we-are-working-on/' },
  ],
  sourceNote: T(
    'Skill\'ai paimti iš Scorpius build\'o, medžio kryptis – iš Lazy Exile. Pats Lazy Exile vėliau perėjo į Eviscerate su kardu. Taškų kelią apskaičiavo ši programa, tekstai parašyti iš naujo, žaidime build\'as netikrintas. Weapon Set taškai sudėti į bendrą eilę: tai 1 set\'as.',
    'Skills come from the Scorpius build, the direction of the tree from Lazy Exile. Lazy Exile himself later moved to Eviscerate with a sword. This app computed the path, the texts were written from scratch, and the build has not been tested in game. Weapon Set points are folded into one line: that is set 1.',
  ),

  targets: [
    'Nimble Hands', 'Weak Points', 'Concussive Attack', 'From the Shadows', 'Eye for Trouble', 'Killer Instinct',
    'A Debt to Darkness', 'Dissimulation', 'Deceptive Coin', 'Mindful Awareness', 'Perandus Heirloom', 'Spectral Ward',
    'Dizzying Sweep', 'Tenfold Attacks', 'Distracted Target', 'Oath of the Brotherhood', 'Finish the Job', 'Silent Steps',
    'Stylebender', 'Material Solidification', 'Honed Blade', 'Assassinate', 'First Principle of the Hollow', 'Immaterial',
  ],
  ascendancyTargets: ['First Blood', 'Dark Fortune', "Prospero's Blade", "Reaper's Touch"],
  ascendancySteps: [
    { node: 'First Blood', choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Duoda Bloodstalker – antrą įėjimą į Stealth. Be jo build\'as neveikia.', 'Grants Bloodstalker, your second way into Stealth. The build does not work without it.') },
    { node: 'Dark Fortune', choice: '', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('3 Darkness per sekundę: stipresni ambush\'ai, o vėliau greičiau prisipildo Eclipse.', '3 Darkness per second: stronger ambushes, and later Eclipse fills faster.') },
    { node: "Prospero's Blade", choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Bosai meta Prospero\'s Coins, gali užsidėti dvi. Ieškok „Strikes deal Splash Damage".', 'Bosses drop Prospero\'s Coins and you can wear two. Look for "Strikes deal Splash Damage".') },
    { node: "Reaper's Touch", choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('15% daugiau žalos Rare ir Unique priešams, taigi ir bosams.', '15% more damage against Rare and Unique enemies, bosses included.') },
  ],
  attributeRule: T(
    'Attribute taškuose dažniausiai imk Dexterity. Intelligence – kai prašo durklai ar gem\'ai, Strength – tik tiek, kiek reikia Brutality ir Heft.',
    'Take Dexterity on most attribute points. Intelligence when daggers or gems ask for it, Strength only as much as Brutality and Heft need.',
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
    G1_5: T('Ginklo pagerinimo atlygiuose rinkis durklą.', 'Pick the dagger in the weapon upgrade rewards.'),
    G1_12: T('The King in the Mists: +30 Spirit. Iškart įsijunk Jagged Edge. Charm atlygiui rinkis apsaugą nuo šalčio.', 'The King in the Mists: +30 Spirit. Turn on Jagged Edge right away. Take the cold protection charm as the reward.'),
    G2_2: T('Balbala čia duoda Barya – su ja Trial of the Sekhemas. Rinkis Assassin ir First Blood.', 'Balbala gives you the Barya here, the key to the Trial of the Sekhemas. Choose Assassin and First Blood.'),
    G2_13: T('Pirmas ascendancy: Darkness Effect → First Blood.', 'First ascendancy: Darkness Effect → First Blood.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo Trial of Chaos. Imk Ambush Damage → Dark Fortune.', 'Xyclucian drops the Ultimatum for the Trial of Chaos. Take Ambush Damage → Dark Fortune.'),
    G3_7: T('Ignagduk: +30 Spirit. Vietoj Jagged Edge įsijunk Grim Bargain: jis ima visus 60.', 'Ignagduk: +30 Spirit. Swap Jagged Edge for Grim Bargain, which takes all 60.'),
    G3_10: T('Antras ascendancy: Dark Fortune.', 'Second ascendancy: Dark Fortune.'),
    G5_8_2: T('The Blighted: +40 Spirit. Grąžink Jagged Edge šalia Grim Bargain.', 'The Blighted: +40 Spirit. Bring Jagged Edge back next to Grim Bargain.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: mokaisi slėptis', 'Act 1: learning to hide'),
      skills: [
        S('Viper Strike', ['Brutality I', 'Escalating Poison'], T('Pagrindinis smūgis ir bosų skill\'as iki Shadow Assault.', 'Your main hit and boss skill until Shadow Assault.')),
        S('Shroud', ['Conceal', 'Rapid Attacks I'], T('Judėjimas ir Stealth. Nešok tiesiai į būrio vidurį.', 'Movement and Stealth. Do not dash straight into the pack.')),
        S('Blade of Night', ['Brutality I', 'Vampirism'], T('Nuo 6 lygio – būriams, visada iš Stealth.', 'From level 6, for packs, always from Stealth.')),
        S('Ethereal Knives', ['Brutality I', 'Retreat I'], T('Iš Stealth uždeda Impale ir tavęs neišduoda.', 'From Stealth it applies Impales without giving you away.')),
        S('Jagged Edge', [], T('Nuolatinis, 30 Spirit. Reikia Freythorn atlygio.', 'Persistent, 30 Spirit. Needs the Freythorn reward.'), 11),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Du durklai su kuo didesne fizine žala', 'Two daggers with as much physical damage as you can find'), T('Antrą dėkis vos radęs. Naujos bazės – 5 ir 10 lygyje.', 'Equip a second one as soon as you find it. New bases at levels 5 and 10.')),
        G(RINGS_GLOVES, 'Ring,Gloves:dex', T('Pridėtinė žala atakoms, geriausia fizinė', 'Added damage to attacks, physical first')),
        G(T('Šarvai', 'Body armour'), 'Body Armour:dex', T('Life ir atsparumai', 'Life and resistances'), T('Bazė kol kas nesvarbi.', 'The base does not matter yet.')),
      ],
      notes: T('Act 1 silpniausias. Jei žalos trūksta, pirma pažiūrėk naujų durklų pas prekeivį.', 'Act 1 is the weakest part. If damage feels low, check the vendor for new daggers first.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: Shadow Assault ir Bloodstalker', 'Act 2: Shadow Assault and Bloodstalker'),
      skills: [
        S('Blade of Night', ['Brutality II', 'Vampirism', 'Rapid Attacks I'], T('Pagrindinis būrių skill\'as.', 'Main skill for packs.')),
        S('Shadow Assault', ['Crescendo I', 'Concentrated Area', 'Rapid Attacks I'], T('Nuo šiol – pagrindinis bosų skill\'as. Trečias smūgis sukuria šešėlį.', 'Your main boss skill from now on. The third strike makes a Shade.')),
        S('Shroud', ['Conceal', 'Rapid Attacks I', 'Magnified Area I']),
        S('Ethereal Knives', ['Brutality I', 'Retreat I'], T('Bosams: kelis kartus iš Stealth prieš Shadow Assault.', 'For bosses: a few times from Stealth before Shadow Assault.')),
        S('Bloodstalker', ['Conceal', 'Retreat I'], T('Ascendancy skill\'as – atsiranda po First Blood.', 'Ascendancy skill, available after First Blood.'), 22),
        S('Jagged Edge', ['Prolonged Duration I']),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('16 lygio bazė, vėliau 27 lygio; fizinė žala', 'Level 16 base, then the level 27 one; physical damage'), T('Labai gerai, jei yra „+ Level of all Melee Skills".', '"+ Level of all Melee Skills" is a great bonus.')),
        G(BOOTS, 'Boots:dex', T('15% Movement Speed', '15% Movement Speed')),
        G(RINGS_GLOVES, 'Ring,Gloves:dex', T('Pridėtinė žala atakoms ir atsparumai', 'Added attack damage and resistances')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), 'Body Armour:dex,Helmet:dex', T('Life ir atsparumai', 'Life and resistances'), T('Prieš Jamanra susirink Lightning Resistance.', 'Stack Lightning Resistance before Jamanra.')),
      ],
      notes: T('Trial of the Sekhemas: Assassin → First Blood.', 'Trial of the Sekhemas: Assassin → First Blood.'),
    },
    {
      fromLevel: 31, toLevel: 45, title: T('Act 3: daugiau Darkness', 'Act 3: more Darkness'),
      skills: [
        S('Blade of Night', ['Brutality II', 'Vampirism', 'Rapid Attacks I']),
        S('Shadow Assault', ['Crescendo I', 'Concentrated Area', 'Rapid Attacks I']),
        S('Shroud', ['Conceal', 'Rapid Attacks I', 'Magnified Area I']),
        S('Bloodstalker', ['Conceal', 'Retreat II', 'Brutality II']),
        S('Ethereal Knives', ['Brutality II', 'Retreat II', 'Chain I']),
        S('Duplicity', ['Conceal', 'Steadfast I'], T('Laikyk prieš didelį boso smūgį: jį gauna šešėlis, o tu atsiduri už nugaros.', 'Hold it before a big boss hit: a Shade takes it and you appear behind the boss.')),
        S('Jagged Edge', ['Prolonged Duration I'], T('Tik iki Grim Bargain, abiem Spirit neužteks.', 'Only until Grim Bargain, there is not enough Spirit for both.')),
        S('Grim Bargain', [], T('60 Spirit. Crit\'ai grąžina Darkness. Įsijunk po The Azak Bog.', '60 Spirit. Crits bring Darkness back. Turn it on after The Azak Bog.'), 36),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('33 lygio bazė su didele fizine žala', 'Level 33 base with high physical damage')),
        G(T('Šalmas, šarvai', 'Helmet, body armour'), 'Helmet:dex_int,Body Armour:dex_int', T('Evasion/Energy Shield bazės su life', 'Evasion/Energy Shield bases with life')),
        G(RINGS_GLOVES, 'Ring,Gloves:dex_int', T('Pridėtinė fizinė žala, atsparumai', 'Added physical damage, resistances')),
        G(AMULET, 'Amulet', T('+1 to Level of all Melee Skills', '+1 to Level of all Melee Skills')),
      ],
      notes: T('Trial of Chaos: Dark Fortune.', 'Trial of Chaos: Dark Fortune.'),
    },
    {
      fromLevel: 46, toLevel: 60, title: T('Act 4–5: atsiranda Eclipse', 'Act 4–5: Eclipse arrives'),
      skills: [
        S('Blade of Night', ['Brutality II', 'Vampirism', 'Rapid Attacks II', 'Heavy Swing']),
        S('Shadow Assault', ['Concentrated Area', 'Crescendo II', 'Rapid Attacks II', 'Brutality II']),
        S('Shroud', ['Conceal', 'Rapid Attacks II', 'Magnified Area II']),
        S('Bloodstalker', ['Conceal', 'Brutality II', 'Retreat II']),
        S('Ethereal Knives', ['Brutality II', 'Retreat II', 'Chain I'], T('Iki 52 lygio. Tada Impale už tave kraus Nightmare.', 'Until level 52. After that Nightmare stacks Impales for you.')),
        S('Eclipse', ['Glorious Carnage', 'Efficiency I'], T('Pirmas 13 lygio gem\'as – šitam. Kol veikia, kiekvienas smūgis yra ambush\'as.', 'Your first level 13 gem goes here. While it runs, every hit is an ambush.'), 52),
        S('Nightmare', ['Impale', 'Glorious Carnage', 'Rapid Attacks I'], T('Tik bosams, priskirk 2 set\'ui. Būriuose ištraukia tave iš Stealth.', 'Bosses only, bind it to weapon set 2. In packs it pulls you out of Stealth.'), 52),
        S('Duplicity', ['Conceal', 'Steadfast II']),
        S('Grim Bargain', [], T('60 Spirit, lieka įjungtas visada.', '60 Spirit, always on.')),
        S('Jagged Edge', ['Prolonged Duration I'], T('Grįžta po +40 Spirit Act 5.', 'Comes back after the +40 Spirit in Act 5.'), 58),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('45 lygio Mail Breaker arba 49 lygio Phantom Kris', 'Level 45 Mail Breaker or level 49 Phantom Kris'), T('Pirmas laužo šarvus, antras duoda daugiau Darkness.', 'The first breaks armour, the second gives more Darkness.')),
        G(T('Žiedas', 'Ring'), 'Ring', T('Fizinė žala ir „Leech Physical Attack Damage as Mana"', 'Physical damage and "Leech Physical Attack Damage as Mana"'), T('Vienas toks žiedas išsprendžia mana bėdas.', 'One such ring solves most mana trouble.')),
        G(T('Kiekvienas šarvas', 'Every armour piece'), 'Body Armour:dex_int', T('Evasion/Energy Shield, life, atsparumai', 'Evasion/Energy Shield, life, resistances')),
        G(AMULET, 'Amulet', T('Melee Skills lygiai, life', 'Melee Skill levels, life')),
      ],
      notes: T('Tuos pačius du durklus priskirk abiem weapon set\'ams. 2 set\'o pasyvus leisk Impale mazgams: Vivisection, Sharpened Storm.', 'Put the same two daggers in both weapon sets. Spend set 2 passives on Impale nodes: Vivisection, Sharpened Storm.'),
    },
    {
      fromLevel: 61, toLevel: 74, title: T('Act 6 ir pirmi žemėlapiai', 'Act 6 and first maps'),
      skills: [
        S('Blade of Night', ['Brutality II', 'Close Combat II', 'Rapid Attacks II', 'Heavy Swing'], T('Žemėlapiuose užtenka Shroud, Bloodstalker ir šito.', 'In maps you only need Shroud, Bloodstalker and this.')),
        S('Shadow Assault', ['Concentrated Area', 'Ancestral Crescendo', 'Rapid Attacks II', 'Close Combat II']),
        S('Shroud', ['Conceal', 'Cooldown Recovery II', 'Rapid Attacks II', 'Beguiling Shades']),
        S('Bloodstalker', ['Conceal', 'Retreat III', 'Cooldown Recovery II', 'Brutality II']),
        S('Eclipse', ['Glorious Carnage', 'Rapid Casting II', 'Efficiency II']),
        S('Nightmare', ['Impale', 'Rapid Attacks II', 'Heavy Swing', 'Close Combat II'], T('2 set\'as, tik bosams.', 'Weapon set 2, bosses only.')),
        S('Duplicity', ['Conceal', 'Steadfast II'], T('Atsarginis: dideliems bosų smūgiams.', 'Backup for big boss hits.')),
        S('Grim Bargain', ['Precision I']),
        S('Jagged Edge', ['Prolonged Duration II']),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('58–67 lygio bazės, 80%+ increased Physical Damage', 'Level 58–67 bases, 80%+ increased Physical Damage'), T('Pigiausias būdas tapti daug stipresniam.', 'The cheapest way to get much stronger.')),
        G(T('Atsparumai', 'Resistances'), '', T('75% Fire, Cold, Lightning', '75% Fire, Cold, Lightning'), T('Pirma šito, tik tada brangių durklų.', 'This first, expensive daggers later.')),
        G(T('Šarvai', 'Body armour'), 'Body Armour:dex_int', T('Evasion + Energy Shield, jei pavyks – Spirit', 'Evasion + Energy Shield, Spirit if you can get it')),
        G(BELT, 'Belt', T('Life ir atsparumai', 'Life and resistances')),
      ],
      notes: T('Lizdų eilė su Jeweller\'s Orb: Shadow Assault, Blade of Night, Shroud, Bloodstalker. (Eilė mano, gidai jos neduoda.)', 'Socket order for Jeweller\'s Orbs: Shadow Assault, Blade of Night, Shroud, Bloodstalker. (My order, the guides do not give one.)'),
    },
    {
      fromLevel: 75, toLevel: 100, title: T('Žemėlapiai ir pinnacle bosai', 'Maps and pinnacle bosses'),
      skills: [
        S('Blade of Night', ['Brutality II', 'Close Combat II', 'Momentum', 'Inner Rage', 'Rapid Attacks II']),
        S('Shadow Assault', ['Concentrated Area', 'Ancestral Crescendo', 'Rapid Attacks II', 'Close Combat II', 'Heft'], T('Po Eclipse tiesiog laikyk šitą.', 'After Eclipse, just hold this.')),
        S('Shroud', ['Conceal', 'Cooldown Recovery II', 'Rapid Attacks II', 'Efficiency II']),
        S('Bloodstalker', ['Conceal', 'Retreat III', 'Brutality II', 'Culling Strike II', 'Rapid Casting II']),
        S('Eclipse', ['Glorious Carnage', 'Rapid Casting II', 'Efficiency II', 'Reprieve']),
        S('Nightmare', ['Impale', 'Rapid Attacks II', 'Heavy Swing', 'Close Combat II'], T('2 set\'as, tik bosams.', 'Weapon set 2, bosses only.')),
        S('Grim Bargain', ['Precision I']),
        S('Jagged Edge', ['Prolonged Duration II']),
        S('Cloak of Darkness', ['Clarity I'], T('Su Clarity I rezervuoja 70 Spirit (be jo – 60), o kampanijos 100 jau užima Grim Bargain ir Jagged Edge. Tiek turi duoti šarvai ar amuletas; kol neduoda, praleisk. Scorpius tai vadina geriausia gynyba šitam build\'ui.', 'With Clarity I it reserves 70 Spirit (60 without), and Grim Bargain and Jagged Edge already use the 100 from the campaign. Body armour or amulet has to supply that much; skip it until they do. Scorpius rates it the best defence for this build.')),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Plate Piercer (75) ir Ornate Knife (77)', 'Plate Piercer (75) and Ornate Knife (77)'), T('Plate Piercer laužo šarvus, Ornate Knife ambush žala yra Lucky.', 'Plate Piercer breaks armour, Ornate Knife makes ambush damage Lucky.')),
        G(RINGS_GLOVES, 'Ring,Gloves:dex_int', T('Pridėtinė fizinė žala, mana leech', 'Added physical damage, mana leech')),
        G(T('Šarvai', 'Body armour'), 'Body Armour:dex_int', T('Reckoner Jacket: Tailwind įeinant į Stealth', 'Reckoner Jacket: Tailwind when you enter Stealth'), T('Arba šarvai su Spirit, kad tilptų Cloak of Darkness.', 'Or one with Spirit to fit Cloak of Darkness.')),
        G(T('Diržas (vėliau)', 'Belt (later)'), 'Belt', T('Ryslatha\'s Coil', 'Ryslatha\'s Coil'), T('Neprivaloma. Dera su Ornate Knife ir Heft.', 'Optional. Works well with Ornate Knife and Heft.')),
        G(AMULET, 'Amulet', T('Melee Skills lygiai ir Spirit', 'Melee Skill levels and Spirit')),
      ],
      notes: T('Jei žemėlapiuose trūksta mana ar life, vietoj Dark Fortune imk Soul Collector. Jis eina po Reaper\'s Touch.', 'If you lack mana or life in maps, take Soul Collector instead of Dark Fortune. It sits behind Reaper\'s Touch.'),
    },
  ],
};
