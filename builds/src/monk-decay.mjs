// Monk: Acolyte of Chayula that stacks Decay with many dagger hits and detonates it all at once (Herald of Chayula).
// Authoring file – `node tools/make-build.mjs` turns it into builds/monk-decay.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const DAGGERS = T('Durklai', 'Daggers');
const RINGS = T('Žiedai', 'Rings');
const GLOVES = T('Pirštinės', 'Gloves');
const BOOTS = T('Batai', 'Boots');
const AMULET = T('Amuletas', 'Amulet');
const BELT = T('Diržas', 'Belt');
const ARMOUR = T('Šalmas, šarvai, batai', 'Helmet, body armour, boots');

export default {
  id: 'monk-decay',
  name: 'Decay Detonation – Acolyte of Chayula',
  class: 'Monk',
  ascendancy: 'Acolyte of Chayula',
  checkedOn: '2026-12-20',
  revision: 2,
  style: 'boss',
  ratings: { boss: 5, clear: 4, safety: 3, ease: 2, budget: 3 },
  bossNote: T(
    'Kiekvienas pataikymas palieka Decay, o Dreamer\'s Wrath jį visą susprogdina vienu kartu. Jungroan sako, kad jo brangi versija vienu sprogimu nuima net šešių žaidėjų bosus, Moxsy – kad bosai krenta nuo vienos detonacijos. Tai pačių autorių teiginiai, nepriklausomai išmatuoto laiko neradau.',
    'Every hit leaves Decay, and Dreamer\'s Wrath blows all of it up at once. Jungroan says his expensive version one-shots even six-player bosses, and Moxsy says bosses fall to a single detonation. These are the authors\' own claims; I found no independent kill times.',
  ),
  summary: T(
    'Apmėtai bosą peiliais, prikaupi Decay ir viską susprogdini vienu mygtuku. Svarbu ne durklo žala, o kiek kartų pataikai, todėl pradėti gali pigiai. Build\'as atsiveria po pirmo ascendancy, o tikra jėga ateina 22 lygyje su Whirling Blades.',
    'You pelt the boss with knives, stack Decay and blow it all up with one button. What counts is how often you hit, not how hard the dagger hits, so starting is cheap. The build opens up after the first ascendancy, and the real power comes at level 22 with Whirling Blades.',
  ),
  playstyle: [
    T('Iki pirmo bandymo: Shroud, tada Viper Strike iš Stealth. Bosams pridėk Ethereal Knives.', 'Before the first trial: Shroud, then Viper Strike from Stealth. Add Ethereal Knives for bosses.'),
    T('Po bandymo: Shroud ir Whirling Blades per būrį. Pirmas miręs priešas susprogdina kitus.', 'After the trial: Shroud, then Whirling Blades through the pack. The first enemy to die blows up the rest.'),
    T('Priešas tvirtesnis? Kelis kartus Whirling Blades ir Dreamer\'s Wrath – tai Herald of Chayula mygtukas.', 'A tougher enemy? A few Whirling Blades, then Dreamer\'s Wrath: that is the button of Herald of Chayula.'),
    T('Bosai: Despair → War Banner → Eclipse, kai pilna Glory → Whirling Blades → Dreamer\'s Wrath.', 'Bosses: Despair → War Banner → Eclipse when Glory is full → Whirling Blades → Dreamer\'s Wrath.'),
    T('Jei Eclipse dar neužpildytas, pirma kelis kartus mesk Ethereal Knives.', 'If Eclipse is not charged yet, throw Ethereal Knives a few times first.'),
    T('Susprogdinai per anksti? Nieko baisaus, kaupk iš naujo.', 'Detonated too early? No harm done, stack it again.'),
  ],
  weakPoints: [
    T('Daug mygtukų: boso rotacijoje jų penki ar šeši.', 'Many buttons: the boss rotation has five or six.'),
    T('Trapus, kol neturi Energy Shield. Apostle of Decay dar atima 10% life ir 10% Energy Shield.', 'Fragile until you have Energy Shield. Apostle of Decay also takes 10% of your life and 10% of your Energy Shield.'),
    T('Iki pirmo ascendancy tai paprastas durklų build\'as, Decay dar nėra.', 'Until the first ascendancy this is a plain dagger build with no Decay.'),
    T('Autorių įrašuose – brangūs daiktai: Jungroan turi Mageblood, Moxsy – Winter\'s Bite ir Benevolence. Pigi versija bosų vienu sprogimu iškart nenuims.', 'The authors\' videos use expensive items: Jungroan has Mageblood, Moxsy has Winter\'s Bite and Benevolence. A cheap version will not one-shot bosses right away.'),
    T('Archon of Chayula atsirakina tik endgame, pabaigus Breach užduotį.', 'Archon of Chayula only unlocks in the endgame, after the Breach questline.'),
    T('Chaos Inoculation neimk per anksti. Moxsy perėjo turėdamas apie 4000 Energy Shield, ramiai jautėsi nuo 5500.', 'Do not take Chaos Inoculation too early. Moxsy switched at about 4,000 Energy Shield and felt safe from 5,500.'),
  ],
  credits: [
    { who: 'Jungroan', what: T('Acolyte of Decay endgame: gem\'ai, medis, boso rotacija', 'Acolyte of Decay endgame: gems, tree, boss rotation'), url: 'https://mobalytics.gg/poe-2/builds/acolyte-of-decay-whirling-blades' },
    { who: 'Moxsy (KamiLabs)', what: T('kampanija, perėjimas prie Decay, Herald of Chayula support\'ai', 'campaign, the switch to Decay, Herald of Chayula supports'), url: 'https://kami-labs.fr/en/path-of-exile-2/builds-path-of-exile-2/build-moine-decay-stacking-chayula-saison-1-0/' },
    { who: 'Jungroan (KamiLabs)', what: T('Wildfire Crit versija, jos kaina ir teiginiai apie bosus', 'the Wildfire Crit version, its cost and boss claims'), url: 'https://kami-labs.fr/en/path-of-exile-2/builds-path-of-exile-2/build-moine-acolyte-of-decay-saison-1-0/' },
    { who: 'CaptainLance9', what: T('kampanija su durklais žaidžiant Monk, Archon of Chayula užduotis', 'the campaign with daggers as a Monk, the Archon of Chayula quest'), url: 'https://mobalytics.gg/poe-2/builds/chaos-dagger-chayula-shade-master' },
    { who: 'ARPG Meta', what: T('Acolyte of Chayula vieta tarp 1.0 build\'ų', 'where Acolyte of Chayula stands among 1.0 builds'), url: 'https://arpgmeta.com/poe-2-builds-tier-list' },
    { who: 'poe.ninja', what: T('kiek žmonių žaidžia šią ascendancy (apie 14%)', 'how many people play this ascendancy (about 14%)'), url: 'https://poe.ninja/poe2/builds' },
  ],
  sourceNote: T(
    'Decay skaičiai – iš žaidimo duomenų: 20 lygio Herald of Chayula duoda 108 Decay už pataikymą, o sprogimas daro 1 žalos už kiekvieną Decay. Su šito medžio Decay taškais išeina apie 318 už pataikymą. Bosams pakeičiau Herald of Chayula support\'us: kai sąlygos tenkinamos, mano rinkinys duoda ×3,4, Moxsy – ×2,8, ir nereikia Lineage gem\'o. Ignite dalį išėmiau, nes jai reikia Blackflame. Nuo Act 3 vietoj Jagged Edge dedu War Banner: Jagged Edge stiprina tik melee smūgius. Nuo 1.0.0c Dreamer\'s Wrath turi 0,6 s atakos laiką (maxdps.com). Žaidime build\'as netikrintas.',
    'The Decay numbers come from the game data: Herald of Chayula at level 20 gives 108 Decay per hit, and the explosion deals 1 damage per Decay. With the Decay points in this tree that is about 318 per hit. I changed the Herald of Chayula supports for bosses: when the conditions are met my set gives ×3.4 against ×2.8 for Moxsy\'s, and it needs no Lineage gem. I left out the Ignite part because it needs Blackflame. From Act 3 I use War Banner instead of Jagged Edge, which only boosts melee hits. Since 1.0.0c Dreamer\'s Wrath has a 0.6 s attack time (maxdps.com). The build has not been tested in game.',
  ),

  targets: [
    'Flow Like Water', 'Flow State', 'Mindful Awareness', 'Step Like Mist', 'Killer Instinct',
    // Numbers are the small "increased Decay inflicted" points: they share one name, so they are listed by id.
    'Apostle of Decay', '8480', '21377', '53756', '45922', '46643', 'Necrolyte', '42064', '56176', '33104', '3437',
    'Perandus Heirloom', 'Sharpened Storm', 'Dark Entries', 'Ingenuity', 'Melding', 'The Soul Meridian', 'Shimmering',
    'Dampening Shield', 'Pure Energy', 'Rapid Recharge', 'Patient Barrier', 'Tenfold Attacks', 'Deep Trance',
    'Chaos Inoculation', 'Remnant Attraction', 'Lingering Horror',
  ],
  ascendancyTargets: ['Herald of the Dreamer', 'Waking Dream', 'Lucid Dreaming', 'Archon of Chayula'],
  ascendancySteps: [
    { node: 'Herald of the Dreamer', choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Duoda Herald of Chayula. Nuo čia prasideda tikras build\'as.', 'Grants Herald of Chayula. The real build starts here.') },
    { node: 'Waking Dream', choice: '', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Into the Breach: aplink tave atsiranda liepsnos. Violetinės duoda papildomos Chaos žalos.', 'Into the Breach: flames appear around you. The purple ones give extra Chaos damage.') },
    { node: 'Lucid Dreaming', choice: T('Choice of Power: tik violetinės liepsnos', 'Choice of Power: purple flames only'), when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Liepsnos 50% stipresnės ir pasiimamos iš toliau.', 'The flames are 50% stronger and you pick them up from further away.') },
    { node: 'Archon of Chayula', choice: '', when: T('Bandymas po kampanijos, kai pabaigta Breach užduotis', 'A trial after the campaign, once the Breach questline is done'),
      why: T('20% daugiau Chaos žalos ir viesulai, kurie patys uždeda Decay.', '20% more Chaos damage and tornadoes that apply Decay on their own.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Intelligence, o Dexterity – kiek prašo durklai. Strength tik tiek, kiek trūksta support\'ams. (Mano išvada iš gem\'ų reikalavimų.)',
    'Take Intelligence on attribute points, and Dexterity as much as daggers ask for. Strength only for supports you cannot socket. (My conclusion from the gem requirements.)',
  ),

  rewardChoices: {
    'a2-relic-altar': 1,
    'a3-venom-draught': 0,
    'a4-tribal-medicine': 0,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 1,
    'a4-goddess-of-justice': 1,
  },
  areaNotes: {
    G1_12: T('The King in the Mists: +30 Spirit. Įsijunk Jagged Edge.', 'The King in the Mists: +30 Spirit. Turn on Jagged Edge.'),
    G2_2: T('Balbala čia duoda Barya. Trial of the Sekhemas šitam build\'ui svarbiausias: be jo nėra Decay.', 'Balbala gives a Barya here. The Trial of the Sekhemas matters most for this build: no trial, no Decay.'),
    G2_13: T('Pirmas ascendancy: Chaos Damage → Herald of the Dreamer. Iškart įsijunk Herald of Chayula.', 'First ascendancy: Chaos Damage → Herald of the Dreamer. Turn on Herald of Chayula right away.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo eisi į Trial of Chaos.', 'Xyclucian drops an Ultimatum. It opens the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Įsijunk Ghost Dance.', 'Ignagduk: +30 Spirit. Turn on Ghost Dance.'),
    G3_10: T('Antras ascendancy: Skill Speed → Waking Dream.', 'Second ascendancy: Skill Speed → Waking Dream.'),
    G5_8_2: T('The Blighted: +40 Spirit. Įsijunk Convalescence.', 'The Blighted: +40 Spirit. Turn on Convalescence.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: durklai ir Stealth', 'Act 1: daggers and Stealth'),
      skills: [
        S('Viper Strike', ['Lightning Attunement', 'Innervate'], T('Pagrindinis smūgis. Iš Stealth nušoki prie taikinio.', 'Your main hit. From Stealth you dash to the target.')),
        S('Shroud', ['Conceal', 'Volatile Shades'], T('Judėjimas ir Stealth.', 'Movement and Stealth.')),
        S('Ethereal Knives', ['Rapid Attacks I', 'Retreat I'], T('Bosams, iš Stealth.', 'For bosses, from Stealth.')),
        S('Blade of Night', ['Magnified Area I', 'Lightning Attunement'], T('Būriams, iš Stealth.', 'For packs, from Stealth.'), 6),
        S('Jagged Edge', ['Prolonged Duration I'], T('Nuolatinis, 30 Spirit iš Freythorn.', 'Persistent, 30 Spirit from Freythorn.'), 11),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Du durklai su pridėtine žala', 'Two daggers with added damage'), T('Monk durklų pradžioje negauna: pirk iš prekeivio arba atsinešk iš Shadow per stash.', 'A Monk does not start with daggers: buy them or bring them from a Shadow through the stash.')),
        G(RINGS, 'Ring', T('Pridėtinė žala atakoms', 'Added damage to attacks')),
        G(BOOTS, 'Boots:dex_int', T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Čia durklo žala dar svarbi, nes Decay neturi.', 'Dagger damage still matters here because you have no Decay yet.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: pirmas ascendancy ir Decay', 'Act 2: first ascendancy and Decay'),
      skills: [
        S('Ethereal Knives', ['Rapid Attacks I', 'Ricochet I'], T('Po ascendancy krauk Decay su juo, kol gausi Whirling Blades.', 'After the ascendancy stack Decay with this until you get Whirling Blades.')),
        S('Viper Strike', ['Lightning Attunement', 'Innervate'], T('Kol neturi Herald of Chayula.', 'Until you have Herald of Chayula.')),
        S('Herald of Chayula', ['Deadly Herald', 'Magnified Area I'], T('Iš Herald of the Dreamer. Jo mygtukas Dreamer\'s Wrath susprogdina Decay.', 'From Herald of the Dreamer. Its button, Dreamer\'s Wrath, detonates the Decay.'), 22),
        S('Whirling Blades', ['Rapid Attacks I', 'Ricochet I', 'Chain I'], T('Nuo 22 lygio pagrindinis. Su dviem durklais išmeta 27 peilius.', 'Your main skill from level 22. With two daggers it throws 27 knives.'), 22),
        S('Shroud', ['Conceal', 'Volatile Shades']),
        S('Jagged Edge', ['Prolonged Duration I'], T('Stiprina tik melee smūgius, tokius kaip Viper Strike. Whirling Blades ir Decay jis nieko neduoda.', 'Only boosts melee hits such as Viper Strike. It does nothing for Whirling Blades or Decay.')),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Attack Speed ir + Level of all Attack Skills', 'Attack Speed and + Level of all Attack Skills'), T('Po ascendancy paties durklo žala beveik nebesvarbi.', 'After the ascendancy the damage on the dagger hardly matters.')),
        G(GLOVES, 'Gloves:dex_int', T('Attack Speed, life', 'Attack Speed, life')),
        G(T('Šarvai', 'Body armour'), 'Body Armour:dex_int', T('Life ir atsparumai', 'Life and resistances')),
      ],
      notes: T('Whirling Blades tau duoda pataikymus, ne žalą. Nedėk į jį support\'ų, kurie tik didina žalą.', 'Whirling Blades gives you hits, not damage. Do not put supports on it that only raise damage.'),
    },
    {
      fromLevel: 31, toLevel: 51, title: T('Act 3–5: Despair ir liepsnos', 'Act 3–5: Despair and flames'),
      skills: [
        S('Whirling Blades', ['Rapid Attacks II', 'Ricochet II', 'Chain II']),
        S('Herald of Chayula', ['Deadly Herald', 'Close Combat II', 'Magnified Area II'], T('Nuo 1.0.0c Close Combat II turėtų veikti ir šitą sprogimą.', 'Since 1.0.0c Close Combat II should work on this explosion too.')),
        S('Despair', ['Heightened Curse', 'Prolonged Duration II'], T('Prieš bosą: mažina jo Chaos Resistance.', 'Before a boss: lowers its Chaos Resistance.')),
        S('Ethereal Knives', ['Rapid Attacks II', 'Ricochet II'], T('Kai bosas toli.', 'When the boss is far away.')),
        S('Whispers of the Damned', ['Tireless', 'Echoing Cry'], T('Prieš didelį būrį. Stealth nenutraukia.', 'Before a big pack. Does not break Stealth.')),
        S('Shroud', ['Conceal', 'Cooldown Recovery I']),
        S('War Banner', ['Prolonged Duration I'], T('30 Spirit vietoj Jagged Edge, kuris stiprina tik melee smūgius. Statyk prieš bosą: 25% Attack Speed reiškia daugiau peilių.', '30 Spirit, replaces Jagged Edge, which only boosts melee hits. Place it before a boss: 25% Attack Speed means more knives.')),
        S('Ghost Dance', ['Cooldown Recovery I'], T('30 Spirit po The Azak Bog. Grąžina Energy Shield.', '30 Spirit after The Azak Bog. Brings Energy Shield back.'), 36),
        S('Into the Breach', ['Harmonic Remnants I', 'Abundant Remnants I'], T('Iš antro ascendancy. Rink violetines liepsnas.', 'From the second ascendancy. Pick up the purple flames.'), 38),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Attack Speed, + Level of all Attack Skills', 'Attack Speed, + Level of all Attack Skills')),
        G(ARMOUR, 'Helmet:dex_int,Body Armour:dex_int,Boots:dex_int', T('Evasion/Energy Shield bazės su life ir atsparumais', 'Evasion/Energy Shield bases with life and resistances')),
        G(AMULET, 'Amulet', T('Skill\'ų lygiai, Energy Shield', 'Skill levels, Energy Shield')),
        G(T('Žiedas', 'Ring'), 'Ring', T('Mana leech', 'Mana leech'), T('Whirling Blades suryja daug manos.', 'Whirling Blades eats a lot of mana.')),
      ],
      notes: T('Herald of Chayula lygis labai svarbus: 11 lygyje – 34 Decay už pataikymą, 20 lygyje – 108.', 'The level of Herald of Chayula matters a lot: 34 Decay per hit at level 11, 108 at level 20.'),
    },
    {
      fromLevel: 52, toLevel: 72, title: T('Act 6 ir pirmi žemėlapiai: Eclipse', 'Act 6 and first maps: Eclipse'),
      skills: [
        S('Whirling Blades', ['Rapid Attacks II', 'Ricochet II', 'Chain III', 'Fork']),
        S('Herald of Chayula', ['Deadly Herald', 'Close Combat II', 'Execute III', 'Magnified Area II']),
        S('Eclipse', ['Glorious Carnage', 'Mobility', 'Rapid Casting II'], T('Kol veikia, kiekviena ataka skaitosi iš Stealth, o Whirling Blades meta daug daugiau peilių.', 'While it lasts every attack counts as made from Stealth, and Whirling Blades throws far more knives.')),
        S('Despair', ['Heightened Curse', 'Prolonged Duration II', 'Expand']),
        S('War Banner', ['Prolonged Duration II'], T('30 Spirit. Statyk prieš bosą.', '30 Spirit. Place it before a boss.')),
        S('Into the Breach', ['Harmonic Remnants II', 'Abundant Remnants II']),
        S('Ethereal Knives', ['Rapid Attacks II', 'Ricochet II', 'Chain III'], T('Padeda greičiau užpildyti Eclipse.', 'Helps to charge Eclipse faster.')),
        S('Shroud', ['Conceal', 'Cooldown Recovery II']),
        S('Ghost Dance', ['Cooldown Recovery II']),
        S('Convalescence', ['Cooldown Recovery II'], T('30 Spirit po Act 5. Spausk, kai baigiasi Energy Shield.', '30 Spirit after Act 5. Press it when Energy Shield runs low.'), 58),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Attack Speed, + Level of all Attack Skills, Critical Hit Chance', 'Attack Speed, + Level of all Attack Skills, Critical Hit Chance')),
        G(ARMOUR, 'Helmet:dex_int,Body Armour:int,Boots:dex_int', T('Energy Shield ir 75% Fire, Cold, Lightning', 'Energy Shield and 75% Fire, Cold, Lightning')),
        G(BELT, 'Belt', T('Shavronne\'s Satchel', 'Shavronne\'s Satchel'), T('Moxsy jį nešioja, kol build\'as dar trapus.', 'Moxsy wears it while the build is still fragile.')),
        G(RINGS, 'Ring', T('Mana leech, Chaos Damage, atsparumai', 'Mana leech, Chaos Damage, resistances')),
      ],
      notes: T('War Banner, Ghost Dance ir Convalescence kartu ima 90 Spirit.', 'War Banner, Ghost Dance and Convalescence take 90 Spirit together.'),
    },
    {
      fromLevel: 73, toLevel: 100, title: T('Žemėlapiai: viena detonacija', 'Maps: one detonation'),
      skills: [
        S('Whirling Blades', ['Rapid Attacks II', 'Ricochet II', 'Chain III', 'Fork', 'Living Lightning II'], T('Living Lightning II prideda pataikymų, bet reikia Lightning žalos ant žiedo ar pirštinių.', 'Living Lightning II adds hits, but you need Lightning damage on a ring or gloves.')),
        S('Herald of Chayula', ['Deadly Herald', 'Close Combat II', 'Execute III', 'Deliberation', 'Concentrated Area'], T('Rinkinys bosams. Žemėlapiuose vietoj Concentrated Area dėk Magnified Area II, kad sprogimai pasiektų kitus.', 'The boss set. In maps use Magnified Area II instead of Concentrated Area so the explosions reach others.')),
        S('Eclipse', ['Glorious Carnage', 'Mobility', 'Rapid Casting II']),
        S('Archon of Chayula', ['Magnified Area II', 'Prolonged Duration II', 'Execute III'], T('Po ketvirto ascendancy.', 'After the fourth ascendancy.'), 78),
        S('Despair', ['Heightened Curse', 'Prolonged Duration II', 'Expand']),
        S('War Banner', ['Prolonged Duration II', 'Reprieve']),
        S('Into the Breach', ['Harmonic Remnants II', 'Abundant Remnants II', 'Remnant Resonance']),
        S('Ethereal Knives', ['Rapid Attacks II', 'Ricochet II', 'Chain III', 'Living Lightning II']),
        S('Shroud', ['Conceal', 'Cooldown Recovery II', 'Reprieve']),
        S('Ghost Dance', ['Cooldown Recovery II']),
        S('Convalescence', ['Cooldown Recovery II']),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Attack Speed, + Level of all Attack Skills, Critical Hit Chance', 'Attack Speed, + Level of all Attack Skills, Critical Hit Chance'), T('Moxsy pirmą durklą keičia į Winter\'s Bite: jis užšaldo bosą.', 'Moxsy swaps the first dagger for Winter\'s Bite: it freezes the boss.')),
        G(ARMOUR, 'Helmet:dex_int,Body Armour:int,Boots:dex_int', T('Kuo daugiau Energy Shield, atsparumai', 'As much Energy Shield as possible, resistances')),
        G(GLOVES, 'Gloves:dex_int', T('Attack Speed, Critical Hit Chance, Lightning žala', 'Attack Speed, Critical Hit Chance, Lightning damage')),
        G(AMULET, 'Amulet', T('Maximum Energy Shield, „Gain Darkness on Hit with Chaos Skills"', 'Maximum Energy Shield, "Gain Darkness on Hit with Chaos Skills"'), T('Darkness greičiau užpildo Eclipse.', 'Darkness charges Eclipse faster.')),
        G(BELT, 'Belt', T('Coward\'s Legacy', 'Coward\'s Legacy'), T('Laiko tave Low Life, todėl Execute III veikia visada. Tik kai jau esi tvirtas.', 'Keeps you on Low Life, so Execute III always works. Only once you are sturdy.')),
      ],
      notes: T('Tolesnis žingsnis – Jungroan Wildfire Crit versija: Ignite su Blackflame, vietoj Archon of Chayula – Weaving Fire, kitas medis. Ji brangi. Moxsy gruodžio 17 d. versijoje (pagal KamiLabs) po vieno Whirling Blades laikomas Blade Vortex, bet jai reikia Winter\'s Bite.', 'The next step is Jungroan\'s Wildfire Crit version: Ignite with Blackflame, Weaving Fire instead of Archon of Chayula, and a different tree. It is expensive. Moxsy\'s December 17 version (per KamiLabs) holds Blade Vortex after one Whirling Blades pass, but it needs Winter\'s Bite.'),
    },
  ],
};
