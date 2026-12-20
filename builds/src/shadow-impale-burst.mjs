// Shadow: Whirling Blades fills the boss with Impales, Viper Strike rips them out in one poison hit. Infiltrator, daggers only.
// Authoring file – `node tools/make-build.mjs` turns it into builds/shadow-impale-burst.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// `item` is the game item class (and armour kind) whose picture and base the app shows for the row.
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const DAGGERS = T('Durklai', 'Daggers');
const RINGS = T('Žiedai', 'Rings');
const GLOVES = T('Pirštinės', 'Gloves');
const BOOTS = T('Batai', 'Boots');
const AMULET = T('Amuletas', 'Amulet');

export default {
  id: 'shadow-impale-burst',
  name: T('Whirling Blades + Viper Strike vienas smūgis – Infiltrator', 'Whirling Blades + Viper Strike One-Shot – Infiltrator'),
  class: 'Shadow',
  ascendancy: 'Infiltrator',
  checkedOn: '2026-12-20',
  revision: 1,
  style: 'boss',
  ratings: { boss: 5, clear: 3, safety: 3, ease: 2, budget: 4 },
  bossNote: T(
    'Whirling Blades prismaigsto bosą Impale\'ais, o Viper Strike juos ištraukia vienu nuodų smūgiu. Screamheart rodo taip vienu kirčiu krentančius T15 žemėlapių bosus ir rašo, kad tas pats veikia T16, o vienas žaidėjas jo gido komentaruose rašo vienu smūgiu nužudęs Arbiter. Antras kelias – Viper\'s Bite su Eclipse: KingPinUwU sako vienu pliūpsniu nužudęs Arbiter of Ash: vienas – net su paprastu durklu, o su savo įprastu – ir šešių žaidėjų grupėje. Skaičiai – pačių autorių, nepriklausomai nepatikrinti.',
    'Whirling Blades fills the boss with Impales and Viper Strike rips them out in one poison hit. Screamheart shows T15 map bosses dying to a single blow this way and writes that it works in T16 too, and a player in the comments of his guide writes that he one-shot the Arbiter. The second way is Viper\'s Bite under Eclipse: KingPinUwU says he killed Arbiter of Ash in one burst: solo even with a plain dagger, and with his usual one in a six-player party too. The numbers are the authors\' own, not independently checked.',
  ),
  summary: T(
    'Durklai, jokių spąstų. Būriams suki Whirling Blades, bosui pirma sukrauni Impale\'us, atšoki su Shroud ir grįžti su Viper Strike. Iki T15 užtenka daiktų be unikalų, bet reikia išmokti ritmą.',
    'Daggers, no traps. You spin Whirling Blades through packs; on a boss you stack Impales first, dash away with Shroud and come back with Viper Strike. No unique items needed up to T15, but you have to learn the rhythm.',
  ),
  playstyle: [
    T('Iki 22 lygio: iš Stealth mesk Ethereal Knives, tada šok su Viper Strike.', 'Before level 22: throw Ethereal Knives from Stealth, then jump in with Viper Strike.'),
    T('Būriai nuo 22 lygio: Shroud → Whirling Blades. Jei kas nors mirė, Shroud vėl paruoštas – kartok.', 'Packs from level 22: Shroud → Whirling Blades. If something died, Shroud is ready again, so repeat.'),
    T('Niekas nemirė? Nuo 41 lygio apie 4 sekundes palaikyk Blade Vortex: jis surenka Impale\'us ir apsuka tave ašmenimis. Iki tol pribaik su Viper Strike.', 'Nothing died? From level 41 hold Blade Vortex for about 4 seconds: it collects the Impales and puts blades in orbit around you. Before that, finish with Viper Strike.'),
    T('Bosai: išeik iš Stealth ir mesk Whirling Blades, kol Impale\'ų daugiau nebetelpa. Tada Shroud šalin ir iškart Viper Strike atgal.', 'Bosses: leave Stealth and throw Whirling Blades until no more Impales fit. Then Shroud away and come straight back with Viper Strike.'),
    T('Nuo 52 lygio prieš paskutinį smūgį įsijunk Eclipse. Jis trumpas, todėl spausk tik kai Impale\'ai jau sukrauti.', 'From level 52 cast Eclipse right before the final hit. It is short, so press it only once the Impales are in.'),
    T('Pinnacle bosams (neprivaloma): prisikviesk Shades, Eclipse, vienas Viper Strike, tada spausk tik Viper\'s Bite.', 'For pinnacle bosses (optional): gather Shades, cast Eclipse, one Viper Strike, then press only Viper\'s Bite.'),
  ],
  weakPoints: [
    T('Be Impale\'ų Viper Strike nieko ypatingo nedaro. Pirma krauk, tik tada trauk.', 'Without Impales Viper Strike is nothing special. Stack first, then rip.'),
    T('Paprasti priešai – silpnesnė vieta: vienas žaidėjas rašo, kad su 79 lygio personažu bosai krito, o baltų priešų virš T6 nebeužmušdavo. Jei taip nutiko, keisk durklus.', 'Ordinary monsters are the weaker side: one player writes that at level 79 bosses died, but white monsters above T6 did not. If that happens, replace the daggers.'),
    T('Mana baigiasi greitai. Shroud laikyk 1 lygio, imk Mental Toughness, o ant žiedo ar pirštinių ieškok mana leech.', 'Mana runs out fast. Keep Shroud at level 1, take Mental Toughness and look for mana leech on a ring or gloves.'),
    T('Nuodus stiprina tik fizinė ir chaos žala. Ugnis, šaltis ir žaibas ant durklų čia beveik nieko neduoda.', 'Only physical and chaos damage make the poison stronger. Fire, cold and lightning on daggers do next to nothing here.'),
    T('Shroud pats ištraukia Impale\'ą. Support\'as Impale ant Shroud tą sutvarko.', 'Shroud itself can pull out an Impale. The Impale support on Shroud fixes that.'),
    T('Jei žaidimas lūžta naudojant Blade Vortex, nusiimk kosmetiką – taip pataria Screamheart.', 'If the game crashes when you use Blade Vortex, take off your cosmetics. That is Screamheart\'s advice.'),
    T('Viper\'s Bite su Eclipse trunka apie 5 sekundes pasiruošti. KingPinUwU pats sako, kad tai nepatogu, ir mano, jog GGG šito skill\'o taip naudoti neplanavo. Gali pasikeisti.', 'Viper\'s Bite with Eclipse takes about 5 seconds to set up. KingPinUwU himself calls it clunky and thinks GGG did not plan for the skill to be used like this. It may change.'),
    T('GGG paskelbė, kad keis Blade Vortex ir kitus Shadow skill\'us. 1.0.0c to dar nėra.', 'GGG announced changes to Blade Vortex and other Shadow skills. They are not in 1.0.0c yet.'),
  ],
  credits: [
    { who: 'Screamheart', what: T('build\'o idėja, etapai, support\'ai, ascendancy ir rotacija', 'the build idea, stages, supports, ascendancy and rotation'), url: 'https://mobalytics.gg/poe-2/builds/screamhearts-shadow-daggers-build-guide' },
    { who: 'Screamheart', what: T('T15 bosų įrašas, Impale\'ų ir manos paaiškinimas', 'T15 boss footage, Impales and mana explained'), url: 'https://www.youtube.com/watch?v=RZ63Htg5UqY' },
    { who: 'KingPinUwU', what: T('Viper\'s Bite su Eclipse prieš Arbiter of Ash', 'Viper\'s Bite with Eclipse against Arbiter of Ash'), url: 'https://www.youtube.com/watch?v=0FSJSzHJlJ0' },
    { who: 'Kami Labs', what: T('Screamheart etapų santrauka, durklų gamyba be prekybos', 'summary of Screamheart\'s stages, crafting daggers without trading'), url: 'https://kami-labs.fr/en/path-of-exile-2/builds-path-of-exile-2/build-ombre-whirling-vortex-infiltrator-saison-1-0/' },
    { who: 'Kami Labs', what: T('pataisų sąrašas ir dar neįdiegti Shadow pakeitimai', 'list of hotfixes and the Shadow changes still to come'), url: 'https://kami-labs.fr/en/path-of-exile-2/builds-de-poe2-correctifs-de-la-semaine/' },
  ],
  sourceNote: T(
    'Skill\'ai, ascendancy ir rotacija – iš Screamheart. Viper\'s Bite užbaigimas – iš KingPinUwU; abiejų dalių viename personaže niekas neparodė. Medžio kelią parinkau ir apskaičiavau pats pagal jų aprašymus, Weapon Set taškai sudėti į vieną eilę. Viper Strike vietoj Magnified Area II turi Brutality II: plotas bosui nereikalingas, o pagal žaidimo skaičius nuodai stiprėja apie 30%. Žaidime netikrinta.',
    'Skills, ascendancy and rotation come from Screamheart. The Viper\'s Bite finish comes from KingPinUwU; nobody has shown both parts on one character. I chose and computed the tree from their descriptions, with Weapon Set points folded into one line. Viper Strike has Brutality II instead of Magnified Area II: area does nothing on a boss, and by the game\'s numbers the poison gets about 30% stronger. Not tested in game.',
  ),

  targets: [
    'Weak Points', 'From the Shadows', 'Lasting Anguish', 'Concussive Attack', 'Low Tolerance', 'Crippling Toxins',
    'Shuriken', 'Mindful Awareness', 'Festering Wounds', 'Necrosectomy', 'Killer Instinct', 'Mental Toughness',
    'Spectral Ward', 'Vivisection', "Torturer's Thrill", 'Perandus Heirloom', 'Conservative Casting', 'Silent Steps',
    'Leeching Toxins', 'Distracted Target', 'Immaterial', 'First Principle of the Hollow', 'Shadow Dancing',
  ],
  ascendancyTargets: ["Target: Maligaro's Workshop", 'The Grand Heist', "Target: Cadigan's Forge", 'Stolen Sight'],
  ascendancySteps: [
    { node: "Target: Maligaro's Workshop", choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Tavo Impale\'ai tampa Spectral, o pakeliui dar 15% stipresni. Blade Vortex ašmenys iš jų gauna chaos žalos.', 'Your Impales become Spectral, and 15% stronger on the way. Blade Vortex blades gain chaos damage from them.') },
    { node: 'The Grand Heist', choice: "Maligaro's Perfection", when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Kiekvienas pataikymas ištraukia vienu Impale daugiau. Tai vieno smūgio pagrindas.', 'Every hit rips out one more Impale. This is what makes the one-shot work.') },
    { node: "Target: Cadigan's Forge", choice: 'Remnants of Kalguur', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Runic Ward – papildoma gyvybių juosta. Remnants of Kalguur ją pildo ir nerezervuoja Spirit.', 'Runic Ward is an extra life bar. Remnants of Kalguur refills it and reserves no Spirit.') },
    { node: 'Stolen Sight', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Shroud apakina priešus, o apakinti retai pataiko kritiškai.', 'Shroud blinds enemies, and blinded enemies rarely land critical hits.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Dexterity, Intelligence – tik tiek, kiek prašo durklai ar gem\'ai. Strength reikia keliems support\'ams (Brutality).',
    'Take Dexterity on attribute points, Intelligence only as much as daggers or gems ask for. A few supports (Brutality) need Strength.',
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
    G1_12: T('The King in the Mists: +30 Spirit. Iškart įsijunk Jagged Edge.', 'The King in the Mists: +30 Spirit. Turn on Jagged Edge right away.'),
    G2_2: T('Balbala čia duoda Barya – su ja Trial of the Sekhemas. Rinkis Infiltrator.', 'Balbala gives you the Barya here for the Trial of the Sekhemas. Choose Infiltrator.'),
    G2_13: T('Pirmas ascendancy: Impale Effect → Target: Maligaro\'s Workshop.', 'First ascendancy: Impale Effect → Target: Maligaro\'s Workshop.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo Trial of Chaos.', 'Xyclucian drops the Ultimatum for the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Po to įsijunk Herald of Blood.', 'Ignagduk: +30 Spirit. Turn on Herald of Blood after it.'),
    G3_10: T('Antras ascendancy: The Grand Heist, pasirink Maligaro\'s Perfection.', 'Second ascendancy: The Grand Heist, choose Maligaro\'s Perfection.'),
    G5_8_2: T('The Blighted: +40 Spirit. Dabar telpa Grim Bargain (60) ir Herald of Blood (30) – Jagged Edge išimk.', 'The Blighted: +40 Spirit. Grim Bargain (60) and Herald of Blood (30) now fit, so take out Jagged Edge.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 21, title: T('Act 1–2: Ethereal Knives ir Viper Strike', 'Act 1–2: Ethereal Knives and Viper Strike'),
      skills: [
        S('Viper Strike', ['Magnified Area I', 'Brutality I'], T('Pagrindinis smūgis. Iš Stealth pats prišoka prie priešo.', 'Your main hit. From Stealth it jumps to the enemy by itself.')),
        S('Ethereal Knives', ['Brutality I', 'Retreat I'], T('Mesk iš Stealth: sukrauna Impale\'us ir tavęs neišduoda.', 'Throw from Stealth: it stacks Impales without giving you away.')),
        S('Dagger Stab', ['Concentrated Area', 'Brutality I'], T('Pavieniams priešams. Manos nekainuoja.', 'For single enemies. Costs no mana.')),
        S('Shroud', ['Conceal', 'Second Wind I'], T('Judėjimas ir Stealth. Laikyk 1 lygio, kad nekainuotų daug manos.', 'Movement and Stealth. Keep it at level 1 so it stays cheap on mana.')),
        S('Contagion', ['Magnified Area I'], T('Užmesk ant priešo, kurį tuoj užmuši: žala persimeta į visą būrį.', 'Cast it on an enemy you are about to kill: the damage spreads to the whole pack.')),
        S('Jagged Edge', ['Prolonged Duration I'], T('Nuolatinis, 30 Spirit iš Freythorn.', 'Persistent, uses the 30 Spirit from Freythorn.'), 11),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Du durklai su kuo didesne fizine žala', 'Two daggers with as much physical damage as you can find'), T('Tuos pačius du priskirk abiem weapon set\'ams.', 'Put the same two in both weapon sets.')),
        G(T('Žiedai, pirštinės', 'Rings, gloves'), 'Ring,Gloves:dex', T('Pridėtinė fizinė žala atakoms', 'Added physical damage to attacks')),
        G(BOOTS, 'Boots:dex', T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Pasitaupyk Uncut Skill Gem 22 lygiui – tada pjausi Whirling Blades.', 'Save an Uncut Skill Gem for level 22, when you cut Whirling Blades.'),
    },
    {
      fromLevel: 22, toLevel: 32, title: T('Act 2–3: atsiranda Whirling Blades', 'Act 2–3: Whirling Blades arrives'),
      skills: [
        S('Whirling Blades', ['Ricochet I', 'Fork', 'Brutality I'], T('1 set. Iš Stealth išmeta daugiau peilių. Kiekvienas peilis palieka Impale.', 'Set 1. Throws more knives from Stealth. Every knife leaves an Impale.')),
        S('Viper Strike', ['Deadly Poison I', 'Escalating Poison', 'Excision'], T('2 set. Excision ištraukia vienu Impale daugiau.', 'Set 2. Excision rips out one more Impale.')),
        S('Shroud', ['Conceal', 'Second Wind I', 'Beguiling Shades'], T('Po kiekvieno nužudymo vėl paruoštas.', 'Ready again after every kill.')),
        S('Dagger Stab', ['Concentrated Area', 'Brutality II', 'Rage I'], T('Kai trūksta manos.', 'For when you run out of mana.')),
        S('Jagged Edge', ['Prolonged Duration I']),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('20–27 lygio bazės su fizine žala', 'Level 20–27 bases with physical damage'), T('Ieškok „+ Level of all Melee Skills" arba „Projectile Skills".', 'Look for "+ Level of all Melee Skills" or "Projectile Skills".')),
        G(BOOTS, 'Boots:dex', T('15%+ Movement Speed', '15%+ Movement Speed')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), 'Body Armour:dex,Helmet:dex', T('Life ir atsparumai', 'Life and resistances')),
      ],
      notes: T('Skill\'ų lange priskirk Whirling Blades 1 set\'ui, o Viper Strike – 2. Weapon Set taškus dalink taip pat: 1 set – Impale, 2 set – nuodai.', 'In the skill window assign Whirling Blades to set 1 and Viper Strike to set 2. Split Weapon Set points the same way: set 1 for Impale, set 2 for poison.'),
    },
    {
      fromLevel: 33, toLevel: 40, title: T('Act 3–4: Obsidian Dagger ir Herald of Blood', 'Act 3–4: Obsidian Dagger and Herald of Blood'),
      skills: [
        S('Whirling Blades', ['Ricochet I', 'Fork', 'Brutality II']),
        S('Viper Strike', ['Deadly Poison I', 'Escalating Poison', 'Excision']),
        S('Shroud', ['Conceal', 'Second Wind I', 'Beguiling Shades']),
        S('Herald of Blood', ['Magnified Area II', 'Stun II', 'Culling Strike II'], T('Po +30 Spirit iš The Azak Bog. Kraujuojantys priešai sprogsta ir kliudo kitus.', 'After the +30 Spirit from The Azak Bog. Bleeding enemies explode and hit the others.'), 36),
        S('Jagged Edge', ['Prolonged Duration I']),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Obsidian Dagger (33 lygis), didelė fizinė žala', 'Obsidian Dagger (level 33), high physical damage'), T('Iš Stealth jis uždeda Bleeding – nuo jo veikia Herald of Blood.', 'From Stealth it applies Bleeding, which is what Herald of Blood needs.')),
        G(GLOVES, 'Gloves:dex', T('Fizinė žala, Melee arba Projectile Skills lygiai', 'Physical damage, Melee or Projectile Skill levels')),
        G(RINGS, 'Ring', T('Fizinė žala ir atsparumai', 'Physical damage and resistances')),
      ],
      notes: T('Trial of Chaos: The Grand Heist → Maligaro\'s Perfection. Nuo čia bosai pradeda kristi staiga.', 'Trial of Chaos: The Grand Heist → Maligaro\'s Perfection. From here bosses start dying suddenly.'),
    },
    {
      fromLevel: 41, toLevel: 64, title: T('Act 4–6: Blade Vortex ir Eclipse', 'Act 4–6: Blade Vortex and Eclipse'),
      skills: [
        S('Whirling Blades', ['Ricochet II', 'Fork', 'Brutality II', 'Inner Rage'], T('Vienam bosui Ricochet ir Fork nieko neduoda. Jei bosas laikosi, laikinai įdėk Heft.', 'Ricochet and Fork do nothing on a lone boss. If a boss holds out, swap one for Heft for a while.')),
        S('Viper Strike', ['Deadly Poison II', 'Escalating Poison', 'Excision', 'Swift Affliction II']),
        S('Blade Vortex', ['Brutality II', 'Burgeon I', 'Durability II', 'Heft'], T('Laikyk po Whirling Blades: surenka Impale\'us iš didelio ploto.', 'Hold it after Whirling Blades: collects Impales from a large area.')),
        S('Shroud', ['Conceal', 'Second Wind III', 'Beguiling Shades', 'Cooldown Recovery II']),
        S('Herald of Blood', ['Magnified Area II', 'Stun II', 'Culling Strike II', 'Physical Mastery']),
        S('Eclipse', ['Glorious Carnage'], T('Trumpam kiekviena ataka skaitosi kaip iš Stealth. Spausk prieš patį smūgį.', 'For a short while every attack counts as coming from Stealth. Press it right before the hit.'), 52),
        S('Grim Bargain', ['Clarity I'], T('60 Spirit, po +40 Spirit Act 5. Darkness tampa stipresnė.', '60 Spirit, after the +40 Spirit in Act 5. Makes your Darkness stronger.'), 58),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('45 lygio Mail Breaker, 61 lygio Cinquedea, fizinė žala', 'Level 45 Mail Breaker, level 61 Cinquedea, physical damage'), T('Screamheart be prekybos: Greater Essence of Abrasion ant durklo, 20% kokybė, fizinės žalos runa.', 'Screamheart\'s way without trading: Greater Essence of Abrasion on a dagger, 20% quality, a physical damage rune.')),
        G(T('Žiedas arba pirštinės', 'Ring or gloves'), 'Ring,Gloves:dex_int', T('„Leech Physical Attack Damage as Mana"', '"Leech Physical Attack Damage as Mana"')),
        G(T('Šalmas, šarvai', 'Helmet, body armour'), 'Helmet:dex_int,Body Armour:dex_int', T('Evasion/Energy Shield ir life', 'Evasion/Energy Shield and life')),
      ],
      notes: T('Durklai svarbiau už viską: jei smūgis būrio nebekliudo rimtai, pirma keisk juos.', 'Daggers matter more than anything: when packs stop dying, replace them first.'),
    },
    {
      fromLevel: 65, toLevel: 100, title: T('Žemėlapiai: vienas smūgis bosui', 'Maps: one hit per boss'),
      skills: [
        S('Whirling Blades', ['Ricochet II', 'Fork', 'Brutality II', 'Retreat III', 'Heft'], T('Screamheart vietoj Heft kartais deda Rapid Attacks II: greičiau, bet silpnesni Impale\'ai.', 'Screamheart sometimes uses Rapid Attacks II instead of Heft: faster, but weaker Impales.')),
        S('Viper Strike', ['Deadly Poison II', 'Excision', 'Escalating Poison', 'Swift Affliction II', 'Brutality II'], T('2 set. Jei labiau rūpi būriai, vietoj Brutality II dėk Magnified Area II.', 'Set 2. If you care more about packs, use Magnified Area II instead of Brutality II.')),
        S('Blade Vortex', ['Excision', 'Deadly Poison II', 'Hit and Run', 'Durability II', 'Chaos Attunement'], T('Dabar jis pats nuodija.', 'Now it poisons on its own.')),
        S('Shroud', ['Conceal', 'Second Wind III', 'Beguiling Shades', 'Cooldown Recovery II', 'Impale'], T('Impale čia tam, kad Shroud neištrauktų sukrautų Impale\'ų.', 'Impale is here so that Shroud does not pull out the Impales you stacked.')),
        S('Eclipse', ['Glorious Carnage', 'Reprieve']),
        S('Viper\'s Bite', ['Brutality II', 'Deadly Poison II', 'Swift Affliction II', 'Culmination II', 'Close Combat II'], T('Neprivalomas, pinnacle bosams. Tik su Eclipse ir keliais Shades, po vieno Viper Strike.', 'Optional, for pinnacle bosses. Only under Eclipse with several Shades, after one Viper Strike.')),
        S('Herald of Blood', ['Magnified Area II', 'Stun II', 'Culling Strike II', 'Physical Mastery', 'Maim']),
        S('Grim Bargain', ['Clarity I']),
        S('Remnants of Kalguur', ['Remnant Resonance', 'Clarity II', 'Vitality II', 'Abundant Remnants II'], T('Iš ascendancy, po trečio bandymo.', 'From the ascendancy, after the third trial.'), 66),
        S('Ghost Dance', ['Cooldown Recovery II'], T('Tik jei užtenka Spirit: kampanija duoda 100, trūkstamą dalį turi duoti daiktai.', 'Only if you have the Spirit: the campaign gives 100, the rest has to come from gear.'), 75),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Midnight Dirk (74) ir Ornate Knife (77), fizinė žala', 'Midnight Dirk (74) and Ornate Knife (77), physical damage'), T('Iki jų tinka Cinquedea: ji ištraukia vienu Impale daugiau.', 'Until then Cinquedea works well: it extracts one more Impale.')),
        G(AMULET, 'Amulet', T('Melee arba Projectile Skills lygiai, life', 'Melee or Projectile Skill levels, life')),
        G(RINGS, 'Ring', T('Fizinė žala, mana leech, atsparumai', 'Physical damage, mana leech, resistances')),
        G(T('Šalmas', 'Helmet'), 'Helmet:dex_int', T('Life ir Energy Shield, vėliau Blood Price', 'Life and Energy Shield, later Blood Price'), T('Blood Price išsprendžia maną: skill\'ai kainuoja life.', 'Blood Price solves mana: skills cost life instead.')),
        G(T('Šarvai, batai', 'Body armour, boots'), 'Body Armour:dex_int,Boots:dex_int', T('Evasion/Energy Shield, life, Movement Speed', 'Evasion/Energy Shield, life, Movement Speed')),
      ],
      notes: T('75% atsparumai prieš pirmą žemėlapį. Jei bosas po smūgio dar gyvas, nebėk: kaitaliok Whirling Blades ir Viper Strike.', '75% resistances before your first map. If the boss survives the hit, do not run: alternate Whirling Blades and Viper Strike.'),
    },
  ],
};
