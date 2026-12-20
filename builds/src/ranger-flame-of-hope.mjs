// Ranger: Ice Shot and Snipe fired through the vortices of The Flame of Hope, Deadeye. Damage bow in set 1, The Flame of Hope in set 2.
// Authoring file – `node tools/make-build.mjs` turns it into builds/ranger-flame-of-hope.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const BOW = T('Lankas (1 set)', 'Bow (set 1)');
const FLAME = T('The Flame of Hope (2 set)', 'The Flame of Hope (set 2)');
const QUIVER = T('Strėlinė (1 set)', 'Quiver (set 1)');
const GLOVES = T('Pirštinės', 'Gloves');
const RINGS = T('Žiedai', 'Rings');
const BOOTS = T('Batai', 'Boots');
const ARMOUR = T('Šarvai, šalmas', 'Body armour, helmet');
const AMULET = T('Amuletas', 'Amulet');

export default {
  id: 'ranger-flame-of-hope',
  name: 'Flame of Hope Snipe – Deadeye',
  class: 'Ranger',
  ascendancy: 'Deadeye',
  checkedOn: '2026-12-20',
  revision: 2,
  style: 'boss',
  ratings: { boss: 5, clear: 5, safety: 3, ease: 3, budget: 3 },
  bossNote: T(
    'Užšaldai bosą, pastatai kelis Blazing Vortex ir per juos iššauni Snipe: kiekvienas vortex išspjauna strėlės kopijas. ds lily įraše bosai krenta nuo vienos tokios salvės. Tai autorės įrašas, ne nepriklausomas testas, o komentaruose dalis žaidėjų to pakartoti nesugeba. Bet poe.ninja gruodžio 20 d. rodo, kad taip žaidžia dauguma: iš 7480 Deadeye 71% naudoja Snipe ir 69% Blazing Vortex. Pinnacle boso laiko neradau.',
    'You freeze the boss, place a few Blazing Vortices and fire Snipe through them: each vortex spits out copies of the arrow. In ds lily\'s video bosses drop to one such volley. That is the author\'s own footage, not an independent test, and some players in the comments cannot repeat it. Still, poe.ninja on 20 December shows most of the ladder plays it: of 7,480 Deadeyes 71% use Snipe and 69% Blazing Vortex. I found no pinnacle boss time.',
  ),
  summary: T(
    'Ice Shot valo ekraną, Snipe nuima bosus. Iki 50 lygio tai paprastas šalčio lankas, nuo 50 lygio unikalus lankas The Flame of Hope padaugina strėles.',
    'Ice Shot clears the screen, Snipe takes down bosses. Until level 50 this is a normal cold bow, from level 50 the unique bow The Flame of Hope multiplies your arrows.',
  ),
  playstyle: [
    T('Iki 14 lygio: į žemę įsmeik kelis Lightning Rod, tada šauk Lightning Arrow. Bosams užšaldyk su Freezing Salvo ir paleisk Snipe.', 'Before level 14: plant a few Lightning Rods, then shoot Lightning Arrow. For bosses freeze with Freezing Salvo and release Snipe.'),
    T('Nuo 14 lygio būriams: Ice Shot. Užšaldytus priešus sprogdina Herald of Ice.', 'From level 14 for packs: Ice Shot. Herald of Ice blows up the frozen enemies.'),
    T('Snipe laikyk nuspaudęs ir paleisk tiksliai, kai blyksteli. Ne laiku paleista strėlė nesprogsta.', 'Hold Snipe and let go exactly when it flashes. An arrow released at the wrong moment does not explode.'),
    T('Nuo 50 lygio, bosai: Freezing Mark → Blazing Vortex → Ice Shot, kol užšals → Barrage → Snipe per vortex\'ų vidurį.', 'From level 50, bosses: Freezing Mark → Blazing Vortex → Ice Shot until frozen → Barrage → Snipe through the middle of the vortices.'),
    T('Nuo 50 lygio, stiprūs būriai: vienas Blazing Vortex ir Ice Shot per jį.', 'From level 50, tough packs: one Blazing Vortex and Ice Shot through it.'),
  ],
  weakPoints: [
    T('Snipe turi šauti iš 1 set. The Flame of Hope beveik neturi fizinės žalos, todėl iš jo Snipe nedaro nieko. Tai dažniausia klaida, kai „bosui nulis žalos".', 'Snipe must fire from set 1. The Flame of Hope has almost no physical damage, so Snipe from it does nothing. This is the usual mistake behind "zero damage on the boss".'),
    T('Vortex gyvena neilgai ir dingsta po kelių pataikymų. Kol jis atsistato, bosui darai mažiau žalos.', 'A vortex does not last long and vanishes after a few hits. While it is on cooldown you do less to the boss.'),
    T('Gynyba vidutinė: ds lily turi apie 2000 Life ir 2000 Energy Shield.', 'Defence is average: ds lily has about 2,000 life and 2,000 Energy Shield.'),
    T('Kopijų ekrane tiek daug, kad žaidimas gali strigti. Tai mini pati autorė.', 'There are so many copies on screen that the game can lag. The author says so herself.'),
    T('GGG jau uždraudė kopijuoti grįžtančias strėles (1.0.0c), todėl Cadiro\'s Gambit strėlinė nebe tokia stipri. Pats kopijavimas liko ir yra aprašytas skill\'e, bet jį gali keisti dar kartą.', 'GGG already stopped returning arrows from being copied (1.0.0c), so the Cadiro\'s Gambit quiver is not as strong any more. The copying itself stayed and is written on the skill, but it could be changed again.'),
    T('The Flame of Hope kaina pirmomis dienomis šokinėjo. Iki jo build\'as veikia ir su Tornado Shot, tik silpniau.', 'The price of The Flame of Hope jumped around in the first days. Until you have it the build works with Tornado Shot too, just weaker.'),
  ],
  credits: [
    { who: 'ds lily', what: T('The Flame of Hope idėja, gem\'ai, pasyvai, boso rotacija ir įrašas', 'the Flame of Hope idea, gems, passives, boss rotation and footage'), url: 'https://mobalytics.gg/poe-2/builds/flame-of-hope-deadeye' },
    { who: 'ds lily (YouTube)', what: T('bosų įveikimo įrašas', 'footage of the boss kills'), url: 'https://www.youtube.com/watch?v=n_x3VVNIO70' },
    { who: 'Kami (KamiLabs)', what: T('kuris set\'as ką šauna, Snipe klaida iš 2 set', 'which set fires what, the mistake of firing Snipe from set 2'), url: 'https://kami-labs.fr/en/path-of-exile-2/builds-path-of-exile-2/build-rodeuse-flame-of-hope-deadeye-saison-1-0/' },
    { who: 'Fubgun', what: T('Ice Shot Deadeye pradžia kampanijoje', 'the Ice Shot Deadeye start in the campaign'), url: 'https://mobalytics.gg/poe-2/builds/ice-shot-deadeye-leveling-guide' },
    { who: 'PoE Vault', what: T('1.0 pataisų sąrašas: grįžtančios strėlės', 'list of 1.0 hotfixes: returning projectiles'), url: 'https://www.poe-vault.com/poe2/news/path-of-exile-2-1-0-hotfix-tracker' },
    { who: 'poe.ninja', what: T('ką žaidžia Deadeye lyderių lentelėje (2026-12-20)', 'what Deadeyes on the ladder play (2026-12-20)'), url: 'https://poe.ninja/poe2/builds/conquerorsofwraeclast?class=Deadeye' },
  ],
  sourceNote: T(
    'Skill\'ai, support\'ai ir pasyvai paimti iš ds lily gido ir patikrinti pagal žaidimo duomenis. Act 1 ir taškų eilę medyje sudėliojo ši programa. Weapon Set taškai sudėti į vieną bendrą eilę. Žaidime build\'as neišbandytas.',
    'Skills, supports and passives come from ds lily\'s guide and were checked against the game data. Act 1 and the order of points in the tree were put together by this app. Weapon Set points are folded into one line. The build has not been tested in game.',
  ),

  targets: [
    'Honed Instincts', 'Vile Wounds', 'Clean Shot', 'Escape Velocity', 'Maiming Strike', 'Catalysis', 'Acceleration',
    'Harness the Elements', 'Primal Sundering', 'Coming Calamity', 'Deep Freeze', 'Essence of the Mountain',
    'Agile Succession', 'Imbibed Power', 'Blinding Strike', 'Concussive Attack', 'Killer Instinct', 'The Wild Cat',
    'Feathered Fletching', 'Enhanced Reflexes', 'Beastial Skin', 'Proficiency', 'Quick Fingers', 'Multitasking',
    'Marked for Sickness', 'Step Like Mist', 'Mindful Awareness', 'Flow Like Water',
  ],
  ascendancyTargets: ['Gathering Winds', 'Projectile Proximity Specialisation', 'Mirage Deadeye', 'Endless Munitions'],
  ascendancySteps: [
    { node: 'Gathering Winds', choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Naudodamas skill\'us kaupi Tailwind: greičiau bėgi ir šaudai.', 'Using skills builds Tailwind: you move and shoot faster.') },
    { node: 'Projectile Proximity Specialisation', choice: T('Point Blank (artimo atstumo variantas)', 'Point Blank (the close-range option)'), when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Snipe naudoja Close Combat II, todėl stosi arti. ds lily gide variantas neparašytas, bet poe.ninja rodo, kad Point Blank turi 86% Deadeye.', 'Snipe uses Close Combat II, so you stand close. ds lily\'s guide does not name the option, but poe.ninja shows 86% of Deadeyes with Point Blank.') },
    { node: 'Mirage Deadeye', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Tavo kopija pati šaudo Ice Shot. Ji daro perpus mažiau žalos, bet padeda šaldyti.', 'A copy of you fires Ice Shot on its own. It deals half the damage but helps with freezing.') },
    { node: 'Endless Munitions', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Viena strėle daugiau, ir ją kopijuoja kiekvienas vortex.', 'One more arrow, and every vortex copies it too.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Dexterity. Intelligence ir Strength – tik tiek, kiek prašo support\'ai.',
    'Take Dexterity on attribute points. Intelligence and Strength only as much as your supports ask for.',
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
    G1_12: T('The King in the Mists: +30 Spirit. Įsijunk Herald of Ice.', 'The King in the Mists: +30 Spirit. Turn on Herald of Ice.'),
    G2_2: T('Balbala duoda Barya – su ja eik į Trial of the Sekhemas. Rinkis Deadeye.', 'Balbala gives a Barya for the Trial of the Sekhemas. Choose Deadeye.'),
    G2_13: T('Pirmas ascendancy: Gathering Winds.', 'First ascendancy: Gathering Winds.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo eisi į Trial of Chaos.', 'Xyclucian gives an Ultimatum. It opens the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Įsijunk Combat Frenzy.', 'Ignagduk: +30 Spirit. Turn on Combat Frenzy.'),
    G3_10: T('Antras ascendancy: Projectile Proximity Specialisation.', 'Second ascendancy: Projectile Proximity Specialisation.'),
    G5_8_2: T('The Blighted: +40 Spirit. Įsijunk Ghost Dance.', 'The Blighted: +40 Spirit. Turn on Ghost Dance.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: žaibas būriams, Snipe bosams', 'Act 1: lightning for packs, Snipe for bosses'),
      skills: [
        S('Lightning Arrow', ['Elemental Armament I', 'Innervate'], T('Būriams.', 'For packs.')),
        S('Lightning Rod', ['Concentrated Area', 'Elemental Armament I'], T('Įsmeik pirma: Lightning Arrow spinduliai jas sprogdina.', 'Plant these first: the beams of Lightning Arrow set them off.')),
        S('Freezing Salvo', ['Cold Attunement'], T('Užšaldo bosą.', 'Freezes the boss.'), 6),
        S('Snipe', ['Concentrated Area', 'Window of Opportunity I'], T('Į užšaldytą priešą: 11 gem\'o lygyje sprogimas tada apie 30% stipresnis, 20 lygyje – apie 60%.', 'Into a frozen enemy: at gem level 11 the explosion is then about 30% stronger, at level 20 about 60%.'), 6),
        S('Frost Bomb', [], T('Prieš bosą: sumažina jo atsparumą.', 'Before a boss: lowers its resistances.')),
        S('Herald of Ice', ['Elemental Armament I'], T('Reikia 30 Spirit iš Freythorn.', 'Needs the 30 Spirit from Freythorn.'), 11),
      ],
      gear: [
        G(BOW, 'Bow', T('Kuo didesnė fizinė žala', 'As much physical damage as you can get'), T('Šalčio ar žaibo žala irgi tinka.', 'Added cold or lightning damage is fine too.')),
        G(QUIVER, 'Quiver', T('Pridėtinė žala atakoms', 'Added damage to attacks')),
        G(BOOTS, 'Boots:dex', T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Naują lanką ieškok kas kelis lygius: nuo jo priklauso beveik visa žala.', 'Look for a new bow every few levels: almost all your damage comes from it.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: Ice Shot', 'Act 2: Ice Shot'),
      skills: [
        S('Ice Shot', ['Ice Bite I', 'Elemental Armament I'], T('Pagrindinis skill\'as būriams nuo čia iki galo.', 'Your main skill for packs from here to the end.')),
        S('Snipe', ['Window of Opportunity I', 'Concentrated Area', 'Elemental Armament I'], T('Bosams, kai jie užšalę.', 'For bosses, once they are frozen.')),
        S('Barrage', [], T('Spausk prieš Snipe: strėlė pasikartoja.', 'Press it before Snipe: the shot repeats.')),
        S('Herald of Ice', ['Magnified Area I', 'Elemental Armament I'], T('Užšaldyti priešai sprogsta.', 'Frozen enemies explode.')),
        S('Freezing Mark', ['Prolonged Duration I'], T('Bosui: jis greičiau užšąla.', 'On a boss: it freezes faster.'), 22),
        S('Combat Frenzy', ['Charge Profusion I'], T('Frenzy Charges už užšaldymą. Įsijunk po antro +30 Spirit.', 'Frenzy Charges for freezing. Turn it on after the second +30 Spirit.'), 26),
        S('Frost Bomb', ['Magnified Area I'], T('Prieš bosą.', 'Before a boss.')),
      ],
      gear: [
        G(BOW, 'Bow', T('Fizinė žala, projectile skill lygiai', 'Physical damage, projectile skill levels')),
        G(QUIVER, 'Quiver', T('Attack Speed, pridėtinė žala', 'Attack Speed, added damage')),
        G(RINGS, 'Ring', T('Pridėtinė žala atakoms, atsparumai', 'Added damage to attacks, resistances')),
        G(BOOTS, 'Boots:dex', T('15%+ Movement Speed', '15%+ Movement Speed')),
      ],
      notes: T('Combat Frenzy telpa tik po Ignagduk (Act 3), jei neturi daugiau Spirit iš daiktų.', 'Combat Frenzy only fits after Ignagduk (Act 3), unless your gear gives more Spirit.'),
    },
    {
      fromLevel: 31, toLevel: 49, title: T('Act 3–4: strėlės per tornado', 'Act 3–4: arrows through a tornado'),
      skills: [
        S('Ice Shot', ['Ice Bite II', 'Elemental Armament II', 'Fork', 'Rapid Attacks II'], T('Būriams. Prieš bosą Fork duoda mažiau – jei jis lėtai šąla, įsidėk Cold Attunement.', 'For packs. Fork does less on a boss: if it freezes slowly, use Cold Attunement instead.')),
        S('Snipe', ['Window of Opportunity II', 'Concentrated Area', 'Elemental Armament II', 'Elemental Focus'], T('Elemental Focus neleidžia Snipe šaldyti, todėl užšaldyk su Ice Shot.', 'Elemental Focus stops Snipe from freezing, so freeze with Ice Shot.')),
        S('Ice-Tipped Arrows', ['Magnified Area II', 'Elemental Armament I', 'Short Fuse I'], T('Sustiprina kitas 4 atakas.', 'Empowers your next 4 attacks.')),
        S('Barrage', ['Heightened Charges', 'Perpetual Charge'], T('Prieš Snipe.', 'Before Snipe.')),
        S('Tornado Shot', ['Durability II', 'Overabundance II'], T('Šauk strėles per jį: išspjauna 3 kopijas. Tai treniruotė prieš The Flame of Hope.', 'Shoot through it: it spits out 3 copies. Practice for The Flame of Hope.'), 41),
        S('Freezing Mark', ['Charged Mark', 'Eternal Mark'], T('Bosui pirma visko.', 'On a boss before anything else.')),
        S('Combat Frenzy', ['Charge Profusion I', 'Lunar Bombardment'], ''),
        S('Herald of Ice', ['Magnified Area II', 'Elemental Armament II', 'Longshot II'], ''),
      ],
      gear: [
        G(BOW, 'Bow', T('Fizinė žala, + projectile skill lygiai', 'Physical damage, + projectile skill levels')),
        G(QUIVER, 'Quiver', T('Attack Speed, projectile žala', 'Attack Speed, projectile damage')),
        G(GLOVES, 'Gloves:dex', T('Pridėtinė žala, Attack Speed, Life', 'Added damage, Attack Speed, life')),
        G(ARMOUR, 'Body Armour:dex,Helmet:dex', T('Evasion, Life, atsparumai', 'Evasion, life, resistances')),
      ],
      notes: T('Taupyk valiutą 50 lygiui: tada pirksi The Flame of Hope.', 'Save currency for level 50: that is when you buy The Flame of Hope.'),
    },
    {
      fromLevel: 50, toLevel: 72, title: T('The Flame of Hope: strėlių daugyba', 'The Flame of Hope: multiplying arrows'),
      skills: [
        S('Blazing Vortex', ['Durability II', 'Cooldown Recovery II', 'Overabundance II'], T('2 set, jį duoda pats lankas. 18 gem\'o lygyje vienas vortex išspjauna 6 kopijas, nuo 19 – 7.', 'Set 2, granted by the bow itself. At gem level 18 one vortex spits out 6 copies, from 19 it is 7.')),
        S('Snipe', ['Window of Opportunity II', 'Concentrated Area', 'Elemental Armament II', 'Elemental Focus'], T('1 set. Bosams per vortex\'us.', 'Set 1. For bosses, through the vortices.')),
        S('Ice Shot', ['Ice Bite II', 'Elemental Armament II', 'Fork', 'Rapid Attacks II'], T('1 set. Būriams ir bosui užšaldyti.', 'Set 1. For packs and to freeze the boss.')),
        S('Freezing Mark', ['Charged Mark', 'Eternal Mark', 'Prolonged Duration II'], T('2 set.', 'Set 2.')),
        S('Barrage', ['Heightened Charges', 'Perpetual Charge', 'Cooldown Recovery II'], T('Prieš Snipe.', 'Before Snipe.')),
        S('Ice-Tipped Arrows', ['Elemental Armament II', 'Magnified Area II', 'Short Fuse I'], ''),
        S('Combat Frenzy', ['Charge Profusion I', 'Lunar Bombardment'], ''),
        S('Herald of Ice', ['Elemental Armament II', 'Magnified Area II', 'Longshot II'], ''),
      ],
      gear: [
        G(BOW, 'Bow', T('Fizinė žala, + projectile skill lygiai', 'Physical damage, + projectile skill levels'), T('Biudžetui tinka unikalus Windripper su Leopold\'s Applause pirštinėmis.', 'On a budget the unique Windripper with Leopold\'s Applause gloves works.')),
        G(FLAME, 'Bow', T('Svarbus tik Blazing Vortex lygis', 'Only the level of Blazing Vortex matters'), T('Nuo 50 lygio. 18 lygio gem\'as pigesnis už 20. Strėlinės šiam set\'ui nereikia.', 'From level 50. A level 18 gem is cheaper than level 20. This set needs no quiver.')),
        G(QUIVER, 'Quiver', T('Attack Speed, projectile skill lygiai', 'Attack Speed, projectile skill levels')),
        G(ARMOUR, 'Body Armour:dex/int,Helmet:dex/int', T('Evasion ir Energy Shield, atsparumai', 'Evasion and Energy Shield, resistances')),
      ],
      notes: T('Skill\'ų lange Snipe ir Ice Shot priskirk tik 1 set\'ui, Blazing Vortex ir Freezing Mark – tik 2 set\'ui. Lankus žaidimas pakeis pats.', 'In the skill window lock Snipe and Ice Shot to set 1, Blazing Vortex and Freezing Mark to set 2. The game swaps bows for you.'),
    },
    {
      fromLevel: 73, toLevel: 100, title: T('Žemėlapiai: viena salvė bosui', 'Maps: one volley per boss'),
      skills: [
        S('Snipe', ['Window of Opportunity II', 'Concentrated Area', 'Elemental Armament II', 'Elemental Focus', 'Close Combat II'], T('Šie penki support\'ai duoda apie 3,8 karto daugiau žalos, kai stovi arti, ir apie 2,9 – iš toli.', 'These five supports add up to about 3.8 times the damage up close and about 2.9 from afar.')),
        S('Ice Shot', ['Ice Bite II', 'Elemental Armament II', 'Fork', 'Rapid Attacks II', 'Close Combat II'], T('Būriams.', 'For packs.')),
        S('Blazing Vortex', ['Durability II', 'Efficiency II', 'Overabundance II', 'Cooldown Recovery II'], T('2 set. Vortex\'us statyk tarp savęs ir boso.', 'Set 2. Place the vortices between you and the boss.')),
        S('Freezing Mark', ['Charged Mark', 'Prolonged Duration II', 'Eternal Mark'], T('2 set.', 'Set 2.')),
        S('Barrage', ['Heightened Charges', 'Perpetual Charge', 'Cooldown Recovery II'], ''),
        S('Mirage Deadeye', ['Cooldown Recovery II'], T('Į patį gem\'ą įdėk Ice Shot su Elemental Armament II ir Fork: jie stiprina Ice Shot, ne patį Mirage.', 'Socket Ice Shot into this gem, with Elemental Armament II and Fork: they support Ice Shot, not the Mirage itself.')),
        S('Combat Frenzy', ['Charge Profusion I', 'Lunar Bombardment'], ''),
        S('Herald of Ice', ['Elemental Armament II', 'Longshot II', 'Cold Mastery', 'Magnified Area II'], ''),
        S('Ice-Tipped Arrows', ['Elemental Armament II', 'Magnified Area II', 'Short Fuse I', 'Deliberation'], ''),
        S('Ghost Dance', ['Cooldown Recovery II'], T('Atstato Energy Shield. Jei trūksta Spirit, palik be jo.', 'Restores Energy Shield. Leave it out if you lack Spirit.')),
      ],
      gear: [
        G(BOW, 'Bow', T('Apie 400 fizinio DPS, +2 projectile skill lygiai', 'About 400 physical DPS, +2 projectile skill levels'), T('Tada pakeisk ir Leopold\'s Applause: ds lily jas naudoja tik su Windripper.', 'Then replace Leopold\'s Applause too: ds lily only uses them with Windripper.')),
        G(FLAME, 'Bow', T('Blazing Vortex 19–20 lygio', 'Blazing Vortex level 19–20')),
        G(QUIVER, 'Quiver', T('Geltona strėlinė su projectile lygiais', 'A rare quiver with projectile levels')),
        G(ARMOUR, 'Body Armour:dex/int,Helmet:dex/int', T('Evasion ir Energy Shield, 75% atsparumai', 'Evasion and Energy Shield, 75% resistances')),
        G(AMULET, 'Amulet', T('+ projectile skill lygiai, Life', '+ projectile skill levels, life')),
      ],
      notes: T('Heart of the Well jewel: ieškok papildomos šalčio ar žaibo žalos ir Cooldown Recovery. Kuo greičiau atsistato vortex, tuo dažniau gali nuimti bosą viena salve.', 'Heart of the Well jewel: look for extra cold or lightning damage and Cooldown Recovery. The faster the vortex comes back, the more often you can take a boss down with one volley.'),
    },
  ],
};
