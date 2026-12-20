// Duelist: the Squire does the killing. Strength stacking through Sturdy Ally, Knight. Charged Slash and Eviscerate until level 56.
// Authoring file – `node tools/make-build.mjs` turns it into builds/duelist-squire.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// `item` is the game item class (and armour kind) whose picture and base the app shows for the row.
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const SWORD = T('Tavo kardas', 'Your sword');
const TUSKS = T('Du Greentusk', 'Two Greentusk');
const SQUIRE_WEAPON = T('Squire ginklas', 'Squire weapon');
const SQUIRE_GEAR = T('Squire šarvai', 'Squire armour');

export default {
  id: 'duelist-squire',
  name: T('Squire daro viską – Knight', 'Squire Does Everything – Knight'),
  class: 'Duelist',
  ascendancy: 'Knight',
  checkedOn: '2026-12-20',
  revision: 1,
  style: 'safe',
  ratings: { boss: 4, clear: 4, safety: 4, ease: 5, budget: 3 },
  bossNote: T(
    'Bosą muša Squire, o tu bėgioji ratu. Jorgen su savo Squire Knight (kita versija, su kūju) nurodo įveikęs visus Arbiter, Ruetoo sako, kad šita versija traukia visą endgame, net 200% Delirium. Dviejų Greentusk Engage, pasak Ruetoo, pakelia Squire žalą bosui dar 105%. Tikslaus nužudymo laiko neradau, o vieno smūgio čia nebus.',
    'The Squire hits the boss while you run in circles. Jorgen reports beating every Arbiter with his Squire Knight (a different version, with a mace), and Ruetoo says this version handles all endgame, even 200% Delirium. According to Ruetoo, Engage with two Greentusk adds another 105% to the Squire\'s damage on a boss. I found no exact kill time, and this is not a one-shot build.',
  ),
  summary: T(
    'Tingiausias Duelist\'o build\'as: nuo 56 lygio už tave kovoja Squire, o tu vaikštai ir laikai jį stiprų. Visa tavo Strength pereina jam. Iki tol žaidi paprastai – Charged Slash, vėliau Eviscerate.',
    'The laziest Duelist build: from level 56 the Squire fights for you while you walk around and keep him strong. All your Strength passes to him. Until then you play normally, with Charged Slash and later Eviscerate.',
  ),
  playstyle: [
    T('Iki 41 lygio: palaikyk Bloodied Blade, kol kardas pakeltas, tada Charged Slash. Bosams pirma Engage.', 'Before level 41: hold Bloodied Blade until the sword is readied, then Charged Slash. On bosses open with Engage.'),
    T('41–55 lygis: Engage su dviem Greentusk → Eviscerate. Squire jau padeda, bet pagrindinė žala dar tavo.', 'Level 41–55: Engage with two Greentusk → Eviscerate. The Squire helps, but most damage is still yours.'),
    T('Nuo 56 lygio, būriai: užmesk Holyflame Link ant Squire ir tiesiog bėk. Jis puola pats.', 'From level 56, packs: cast Holyflame Link on the Squire and just run. He attacks on his own.'),
    T('Bosai: Freezing Mark, tada Engage su Greentusk, tada vėl Freezing Mark – taip grįžti į savo įprastą weapon set\'ą.', 'Bosses: Freezing Mark, then Engage with Greentusk, then Freezing Mark again, which puts you back in your normal weapon set.'),
    T('Banner statyk, kai pilna Glory. Stovėk taip, kad Squire būtų jo plote.', 'Place your banner when Glory is full. Stand so that the Squire is inside its area.'),
  ],
  weakPoints: [
    T('Iki 56 lygio tai dar ne tas build\'as. Iki tol svarbus tavo paties kardas.', 'Before level 56 this is not the real build yet. Until then your own sword matters.'),
    T('Reikia unikalų: Irongrasp ir Crown of Eyes (abu 45 lygis) Squire\'ui, The Hallowed Monarch (54) tau. Be jų Squire silpnas. Kainų nepatikrinau.', 'It needs uniques: Irongrasp and Crown of Eyes (both level 45) for the Squire, The Hallowed Monarch (54) for you. Without them the Squire is weak. I did not verify prices.'),
    T('Squire kartais žioplas: nubėgsi per toli – liks už nugaros. Prieš bosą palauk jo.', 'The Squire can be dopey: run too far ahead and he stays behind. Wait for him before a boss.'),
    T('Spirit greitai baigiasi. Enduring Legacy rezervuoja po 60 už kiekvieną banner, todėl pradėk nuo vieno.', 'Spirit runs out quickly. Enduring Legacy reserves 60 for each banner, so start with one.'),
    T('Jei viską nužudo Squire, Glory auga lėtai. Lead the Crusade (trečias ascendancy) tai išsprendžia.', 'When the Squire gets all the kills, Glory builds slowly. Lead the Crusade (third ascendancy) solves that.'),
    T('Ruetoo ir Jorgen deda skirtingus skill\'us, o žaidėjas Ruetoo komentaruose rašo, kad jam žaidimas su šiuo build\'u lūžta.', 'Ruetoo and Jorgen use different skills, and one player in Ruetoo\'s comments writes that his game crashes with this build.'),
    T('Ruetoo pats spėja, kad kitoje lygoje build\'o tokio nebebus, nes jis per stiprus.', 'Ruetoo himself expects the build to be gone next league because it is too strong.'),
  ],
  credits: [
    { who: 'Ruetoo', what: T('build\'o idėja: Whirling Assault Squire, gem\'ai, daiktai, lygių ribos', 'the build idea: Whirling Assault Squire, gems, gear, level breakpoints'), url: 'https://mobalytics.gg/poe-2/profile/ruetoo/builds/1-0-squirechair-autobomber' },
    { who: 'Jorgen', what: T('Strength per Sturdy Ally, banner\'ių ascendancy, įveikti Arbiter', 'Strength through Sturdy Ally, banner ascendancy, Arbiter kills'), url: 'https://mobalytics.gg/poe-2/builds/strength-stacking-squire-knight' },
    { who: 'Jorgen', what: T('žemėlapių ir pinnacle bosų įrašas', 'footage of maps and pinnacle bosses'), url: 'https://www.youtube.com/watch?v=qKyh2W4DeB0' },
    { who: 'games.gg', what: T('Squire taisyklės: kokius ginklus ir skill\'us jis gali naudoti', 'Squire rules: which weapons and skills he can use'), url: 'https://games.gg/path-of-exile-2/guides/path-of-exile-2-squire-build/' },
  ],
  sourceNote: T(
    'Pagrindas – Ruetoo build\'as, ascendancy kelias artimesnis Jorgen. Medį parinkau pats: jo medžio puslapis nerodo tekstu, todėl kelias gali skirtis. Boneshatter Squire\'ui kampanijoje – mano pasirinkimas. Ruetoo Squire\'ui deda Ancestral Call II, bet gem\'o tekstas sako, kad minion\'ų skill\'ams jis netinka, todėl čia Elemental Armament II. Weapon Set taškai sudėti į vieną eilę. Žaidime netikrinta.',
    'The base is Ruetoo\'s build, the ascendancy path is closer to Jorgen\'s. I chose the tree myself: his page does not show it as text, so the path may differ. Boneshatter for the Squire during the campaign is my pick. Ruetoo gives the Squire Ancestral Call II, but the gem text says it does not support minion skills, so this uses Elemental Armament II. Weapon Set points are folded into one line. Not tested in game.',
  ),

  targets: [
    'Guts and Glory', 'Heavy Weaponry', 'Colossal Weapon', 'Overwhelm', 'Mass Hysteria', 'Blade Catcher',
    'Sturdy Ally', 'Bond of the Owl', 'Bond of the Ape', 'Bond of the Wolf', 'Bond of the Cat', "Sic 'Em",
    'Unspoken Bond', 'Tempered Defences', 'Knight of Tarcus', 'Warlord Leader', 'Inspiring Leader', 'Reinforced Rallying', 'Beef',
  ],
  ascendancyTargets: ['Esteemed Mentor', 'Bannerlord', 'Lead the Crusade', 'Righteous Bastion'],
  ascendancySteps: [
    { node: 'Esteemed Mentor', choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Duoda Summon Squire. Be šito build\'o nėra.', 'Grants Summon Squire. There is no build without it.') },
    { node: 'Bannerlord', choice: T('Karui Standard', 'Karui Standard'), when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Pastatytas banner\'is dar ir stiprina sąjungininkus, tarp jų ir Squire. Taip rinkosi Jorgen.', 'A placed banner also buffs allies, the Squire included. This is Jorgen\'s pick.') },
    { node: 'Lead the Crusade', choice: '', when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Glory auga pati, todėl banner\'ius statai net tada, kai viską nužudo Squire.', 'Glory builds on its own, so you can place banners even when the Squire gets all the kills.') },
    { node: 'Righteous Bastion', choice: '', when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Su skydu: užblokuota žala virsta Guard. Tau belieka išgyventi.', 'With a shield: blocked damage turns into Guard. Staying alive is your only job.') },
  ],
  attributeRule: T(
    'Attribute taškuose visada imk Strength: kiekvienas taškas stiprina ir Squire. Dexterity ir Intelligence – tik tiek, kiek prašo gem\'ai ar daiktai.',
    'Always take Strength on attribute points: every point also makes the Squire stronger. Dexterity and Intelligence only as much as gems or items ask for.',
  ),

  rewardChoices: {
    'a2-relic-altar': 0,
    'a3-venom-draught': 0,
    'a4-tribal-medicine': 1,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 0,
    'a4-goddess-of-justice': 0,
  },
  areaNotes: {
    G1_12: T('The King in the Mists: +30 Spirit. Įsijunk War Banner.', 'The King in the Mists: +30 Spirit. Turn on War Banner.'),
    G2_2: T('Balbala čia duoda Barya – su ja eik į Trial of the Sekhemas.', 'Balbala gives a Barya here. Use it for the Trial of the Sekhemas.'),
    G2_13: T('Pirmas ascendancy: Knight, Companion Damage → Esteemed Mentor. Iškart aprenk Squire senais savo šarvais.', 'First ascendancy: Knight, Companion Damage → Esteemed Mentor. Dress the Squire in your old armour right away.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo eisi į Trial of Chaos.', 'Xyclucian gives an Ultimatum. It opens the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Įjunk Herald of Ice šalia War Banner.', 'Ignagduk: +30 Spirit. Turn on Herald of Ice next to War Banner.'),
    G3_10: T('Antras ascendancy: Bannerlord, pasirink Karui Standard.', 'Second ascendancy: Bannerlord, choose Karui Standard.'),
    G4_4_2: T('Ngamahu\'s Test: imk +5 to Strength, jis atitenka ir Squire.', 'Ngamahu\'s Test: take +5 to Strength, the Squire gets it too.'),
    G5_8_2: T('The Blighted: +40 Spirit. Įjunk Overwhelming Presence.', 'The Blighted: +40 Spirit. Turn on Overwhelming Presence.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 21, title: T('Act 1–2: Bloodied Blade ir Charged Slash', 'Act 1–2: Bloodied Blade and Charged Slash'),
      skills: [
        S('Charged Slash', ['Elemental Armament I', 'Lightning Attunement'], T('Pagrindinis smūgis. Spausk, kai kardas pakeltas.', 'Main hit. Press it when the sword is readied.')),
        S('Bloodied Blade', ['Rage I', 'Rapid Attacks I'], T('Laikyk nuspaudęs: Ready Stance ir Rage.', 'Hold it: Ready Stance and Rage.')),
        S('Engage', ['Rapid Attacks I'], T('Bosams, po Parry arba su dviem Greentusk.', 'For bosses, after a Parry or with two Greentusk.')),
        S('Intimidate', ['Tireless'], T('Šūksnis prieš bosą.', 'Warcry before a boss.'), 6),
        S('War Banner', [], T('Reikia 30 Spirit iš Freythorn.', 'Needs the 30 Spirit from Freythorn.'), 11),
      ],
      gear: [
        G(SWORD, 'Two Hand Sword', T('Dvirankis, kuo didesnė žala', 'Two-handed, as much damage as you can get')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), 'Body Armour:str,Helmet:str', T('Life ir atsparumai', 'Life and resistances'), T('Senų neparduok: jais aprengsi Squire.', 'Do not sell the old ones: the Squire will wear them.')),
        G(T('Batai', 'Boots'), 'Boots:str', T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Jei iškrenta Greentusk, pasilik: reikės dviejų, užsidėti galima nuo 10 lygio.', 'If Greentusk drops, keep it: you need two, and you can wear them from level 10.'),
    },
    {
      fromLevel: 22, toLevel: 40, title: T('Act 2–3: Squire prisijungia', 'Act 2–3: the Squire joins'),
      skills: [
        S('Charged Slash', ['Elemental Armament II', 'Magnified Area II', 'Elemental Penetration'], T('Vis dar tavo pagrindinė žala.', 'Still your main damage.')),
        S('Bloodied Blade', ['Rage I', 'Rapid Attacks I']),
        S('Engage', ['Rapid Attacks I', 'Ancestral Advantage']),
        S('Summon Squire', [], T('Iš ascendancy. Skill\'us ir jų support\'us dėk į jo lizdus.', 'From the ascendancy. Put skills and their supports into his sockets.')),
        S('Boneshatter', ['Brutality I', 'Rage I'], T('Į Squire lizdus, su dvirankiu kūju. Prašo tik Strength.', 'Goes into the Squire\'s sockets, with a two-handed mace. Only asks for Strength.')),
        S('Freezing Mark', ['Eternal Mark', 'Charged Mark'], T('Bosams.', 'For bosses.')),
        S('War Banner', ['Prolonged Duration I'], T('Stiprina ir Squire.', 'Boosts the Squire too.')),
        S('Herald of Ice', ['Magnified Area II', 'Elemental Armament II'], T('Po antro +30 Spirit (The Azak Bog).', 'After the second +30 Spirit (The Azak Bog).'), 36),
      ],
      gear: [
        G(SWORD, 'Two Hand Sword', T('Dvirankis, didžiausia žala', 'Two-handed, highest damage')),
        G(SQUIRE_WEAPON, 'Two Hand Mace', T('Dvirankis kūjis su didele fizine žala', 'A two-handed mace with high physical damage')),
        G(SQUIRE_GEAR, 'Helmet:str,Body Armour:str,Boots:str', T('Tavo seni šarvai; būtinai batai su Movement Speed', 'Your old armour; boots with Movement Speed are a must'), T('Ruetoo jam deda Leer Cast šalmą: duoda papildomos žalos.', 'Ruetoo gives him the Leer Cast helmet for extra damage.')),
        G(TUSKS, 'One Hand Sword', T('Tik dėl efekto, skaičiai nesvarbūs', 'For the effect only, the numbers do not matter')),
      ],
      notes: T('Squire visada vienu lygiu žemesnis už tave, todėl jo ginklas irgi turi būti lygiu žemesnis.', 'The Squire is always one level below you, so his weapon has to be one level lower as well.'),
    },
    {
      fromLevel: 41, toLevel: 55, title: T('Act 4–5: Eviscerate, kol renki daiktus', 'Act 4–5: Eviscerate while you collect the gear'),
      skills: [
        S('Eviscerate', ['Momentum', 'Close Combat II', 'Brutality II', 'Heavy Swing'], T('1 set. Išleidžia Frenzy Charges pliūpsniu.', 'Set 1. Spends your Frenzy Charges in one burst.')),
        S('Engage', ['Rapid Attacks II', 'Ancestral Advantage', 'Charge Profusion I'], T('2 set, du Greentusk. Užpildo charges.', 'Set 2, two Greentusk. Fills your charges.')),
        S('Freezing Mark', ['Eternal Mark', 'Charged Mark']),
        S('Summon Squire', [], T('Pradėk rinkti jam Irongrasp ir Crown of Eyes.', 'Start collecting Irongrasp and Crown of Eyes for him.')),
        S('Boneshatter', ['Brutality II', 'Rage II'], T('Squire lizduose.', 'In the Squire\'s sockets.')),
        S('War Banner', ['Prolonged Duration II', 'Magnified Area I']),
        S('Herald of Ice', ['Magnified Area II', 'Elemental Armament II']),
      ],
      gear: [
        G(SWORD, 'Two Hand Sword', T('Dvirankis, didžiausia fizinė žala', 'Two-handed, highest physical damage')),
        G(TUSKS, 'One Hand Sword', T('2 set, tik Engage', 'Set 2, only for Engage')),
        G(SQUIRE_GEAR, 'Gloves:str_dex,Helmet:int', T('Irongrasp (45) ir Crown of Eyes (45)', 'Irongrasp (45) and Crown of Eyes (45)'), T('Irongrasp verčia Strength į spell žalą, Crown of Eyes ją pritaiko atakoms.', 'Irongrasp turns Strength into spell damage, Crown of Eyes applies it to attacks.')),
        G(T('Tavo šarvai', 'Your armour'), 'Body Armour:str', T('Life, Strength, atsparumai', 'Life, Strength, resistances')),
      ],
      notes: T('Susirask quarterstaff su ugnies, šalčio ir žaibo žala – jo prireiks 56 lygyje.', 'Find a quarterstaff with fire, cold and lightning damage. You need it at level 56.'),
    },
    {
      fromLevel: 56, toLevel: 69, title: T('Act 5–6 ir pirmi žemėlapiai: perleidi kovą Squire', 'Act 5–6 and first maps: the Squire takes over'),
      skills: [
        S('Summon Squire', [], T('Penki lizdai: Whirling Assault, Tempest Bell ir trys support\'ai.', 'Five sockets: Whirling Assault, Tempest Bell and three supports.')),
        S('Whirling Assault', ['Rage III', 'Elemental Armament II'], T('Squire lizduose, su quarterstaff. Puola viską aplink.', 'In the Squire\'s sockets, with a quarterstaff. Hits everything around him.')),
        S('Tempest Bell', [], T('Squire lizduose. Varpas bosams: kiekvienas smūgis į jį siunčia bangą. Skirtingas skill\'as dar prideda 20% žalos.', 'In the Squire\'s sockets. A bell for bosses: every hit on it sends out a wave. A different skill also adds 20% damage.')),
        S('Holyflame Link', ['Rapid Casting II', 'Efficiency II'], T('Iš The Hallowed Monarch šalmo. Squire gauna ugnies žalos nuo tavo life ir mažiau nukenčia.', 'From The Hallowed Monarch helmet. The Squire gains fire damage from your life and takes less damage.')),
        S('Engage', ['Rapid Attacks II', 'Cold Exposure', 'Potent Exposure'], T('Du Greentusk: uždeda Parried, ir Squire muša daug stipriau.', 'Two Greentusk: applies Parried, and the Squire hits much harder.')),
        S('Freezing Mark', ['Eternal Mark', 'Charged Mark'], T('Grąžina tave į pagrindinį weapon set\'ą.', 'Puts you back in your main weapon set.')),
        S('War Banner', ['Prolonged Duration II', 'Expanse'], T('25% daugiau atakų žalos tau ir Squire.', '25% more attack damage for you and the Squire.')),
        S('Overwhelming Presence', [], T('30 Spirit. Priešus lengviau sušaldyti.', '30 Spirit. Makes enemies easier to freeze.'), 58),
      ],
      gear: [
        G(SQUIRE_WEAPON, 'Warstaff', T('Quarterstaff su keliomis elementinėmis žalomis', 'A quarterstaff with several elemental damage types'), T('Ruetoo: pigiau – runeforged Duality nuo 65 lygio.', 'Ruetoo\'s cheaper option: a runeforged Duality from level 65.')),
        G(SQUIRE_GEAR, 'Gloves:str_dex,Helmet:int', T('Irongrasp, Crown of Eyes', 'Irongrasp, Crown of Eyes')),
        G(T('Tavo rankos', 'Your hands'), 'Sceptre,TowerShield', T('Sceptre su Spirit ir skydas; kitas set\'as – du Greentusk', 'A sceptre for Spirit and a shield; two Greentusk in the other set')),
        G(T('Tavo šalmas', 'Your helmet'), 'Helmet:str_int', T('The Hallowed Monarch (54)', 'The Hallowed Monarch (54)')),
        G(T('Tavo šarvai, žiedai', 'Your armour, rings'), 'Body Armour:str,Ring', T('Life, Strength, 75% atsparumai', 'Life, Strength, 75% resistances')),
      ],
      notes: T('Nepereik, kol neturi Irongrasp, Crown of Eyes ir normalaus quarterstaff. Be jų Eviscerate bus stipresnis.', 'Do not switch until you have Irongrasp, Crown of Eyes and a decent quarterstaff. Without them Eviscerate is stronger.'),
    },
    {
      fromLevel: 70, toLevel: 100, title: T('Žemėlapiai: banner\'iai ir aura', 'Maps: banners and auras'),
      skills: [
        S('Summon Squire', [], T('Penki lizdai: Whirling Assault, Tempest Bell ir trys support\'ai.', 'Five sockets: Whirling Assault, Tempest Bell and three supports.')),
        S('Whirling Assault', ['Rage III', 'Elemental Armament II', 'Magnified Area II'], T('Squire lizduose. Turint pinigų Ruetoo vieną support\'ą keičia į Vorana\'s Siege.', 'In the Squire\'s sockets. With money to spend, Ruetoo swaps one support for Vorana\'s Siege.')),
        S('Tempest Bell', [], T('Squire lizduose.', 'In the Squire\'s sockets.')),
        S('Holyflame Link', ['Efficiency II', 'Fire Mastery', 'Rapid Casting II'], T('Pirmas dalykas kiekviename žemėlapyje.', 'The first thing you do in every map.')),
        S('Enduring Legacy', [], T('Iš The Fallen Formation šarvų: banner\'iai veikia nuolat, bet po 60 Spirit už kiekvieną. Pirma War Banner, tada Defiance, tada Dread.', 'From The Fallen Formation body armour: banners stay on, at 60 Spirit each. War Banner first, then Defiance, then Dread.')),
        S('Engage', ['Rapid Attacks II', 'Potent Exposure', 'Lunar Bombardment'], T('Tik bosams ir stipriems rare.', 'Only for bosses and tough rares.')),
        S('Freezing Mark', ['Eternal Mark', 'Charged Mark', 'Prolonged Duration II', 'Efficiency II']),
        S('War Banner', ['Prolonged Duration II', 'Expanse'], T('Kol neturi The Fallen Formation.', 'Until you have The Fallen Formation.')),
        S('Blasphemy', ['Magnified Area II'], T('Į jo lizdą dėk Elemental Weakness. 60 Spirit, todėl po pirmo banner\'io.', 'Put Elemental Weakness in its socket. Costs 60 Spirit, so it comes after your first banner.')),
        S('Overwhelming Presence'),
      ],
      gear: [
        G(SQUIRE_WEAPON, 'Warstaff', T('Aukštas quarterstaff: elementinė žala, vėliau kritinis smūgis', 'A high-level quarterstaff: elemental damage, later critical strikes'), T('Tai svarbiausias tavo pirkinys.', 'This is your most important purchase.')),
        G(T('Squire batai', 'Squire boots'), 'Boots', T('Trampletoe arba Movement Speed', 'Trampletoe or Movement Speed')),
        G(T('Tavo šarvai', 'Your body armour'), 'Body Armour:str_dex', T('The Fallen Formation (54): +60 Spirit ir Enduring Legacy', 'The Fallen Formation (54): +60 Spirit and Enduring Legacy')),
        G(T('Tavo rankos', 'Your hands'), 'Sceptre,TowerShield', T('Sceptre su Spirit ir auros stiprumu, skydas su block', 'A sceptre with Spirit and aura strength, a shield with block')),
        G(T('Amuletas, žiedai', 'Amulet, rings'), 'Amulet,Ring', T('Strength, life, atsparumai', 'Strength, life, resistances')),
      ],
      notes: T('Su Inspiring Leader banner\'is duoda +25% elementinių atsparumų ir tau, ir Squire – gali atlaisvinti vietos ant daiktų.', 'With Inspiring Leader your banner gives +25% elemental resistances to you and the Squire, which frees up room on your gear.'),
    },
  ],
};
