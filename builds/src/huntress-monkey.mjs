// Huntress: a tamed Unique boss ("the monkey") fights for you, Spirit Walker.
// Authoring file – `node tools/make-build.mjs` turns it into builds/huntress-monkey.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const SPEAR = T('Ietis', 'Spear');
const SCEPTRE = T('Skeptras (kita ranka)', 'Sceptre (off hand)');
const HELMET = T('Šalmas', 'Helmet');
const AMULET = T('Amuletas', 'Amulet');
const ARMOUR = T('Šarvai', 'Body armour');
const BOOTS = T('Batai', 'Boots');
const RINGS = T('Žiedai, pirštinės', 'Rings, gloves');
const MAINHAND = T('Pagrindinė ranka', 'Main hand');
const GLOVES = T('Pirštinės', 'Gloves');

export default {
  id: 'huntress-monkey',
  name: 'Tamed Boss Monkey – Spirit Walker',
  class: 'Huntress',
  ascendancy: 'Spirit Walker',
  checkedOn: '2026-12-20',
  revision: 2,
  style: 'allround',
  ratings: { boss: 4, clear: 3, safety: 4, ease: 5, budget: 4 },
  bossNote: T(
    'Bosą muša tavo prijaukinta beždžionė, o tu tik uždedi Freezing Mark ir vengi smūgių. Mezuman įveikė Arbiter of Ash 84 lygyje, savo žodžiais, su maždaug 1 Divine vertės daiktais, o Dexykai tuo pačiu ascendancy be vargo ėjo per bosus Hardcore SSF. Tikslaus laiko nei vienas neskelbia. poe.ninja gruodžio 20 d.: iš 3174 Spirit Walker 79% laiko Zekoa.',
    'Your tamed monkey hits the boss while you only apply Freezing Mark and dodge. Mezuman beat the Arbiter of Ash at level 84 with, in his words, about 1 Divine worth of gear, and Dexykai walked through bosses with the same ascendancy in Hardcore SSF. Neither gives an exact time. poe.ninja on 20 December: of 3,174 Spirit Walkers 79% run Zekoa.',
  ),
  summary: T(
    'Prisijaukini Act 3 bosą Mighty Silverfist ir jis kariauja už tave. Kampanijos pradžioje muši pats su Twister, vėliau beveik nieko nespaudi.',
    'You tame the Act 3 boss Mighty Silverfist and he fights for you. Early in the campaign you fight yourself with Twister, later you press almost nothing.',
  ),
  playstyle: [
    T('Iki Act 3, būriai: tris kartus Whirling Slash toje pačioje vietoje, tada Twister per susidariusį viesulą.', 'Until Act 3, packs: Whirling Slash three times on the same spot, then Twister through the whirlwind you made.'),
    T('Iki Act 3, bosai: Frost Bomb, Barrage, tada tas pats Whirling Slash ir Twister.', 'Until Act 3, bosses: Frost Bomb, Barrage, then the same Whirling Slash and Twister.'),
    T('Kaip prisijaukinti: mesk Tame Beast į Rare žvėrį (su The Natural Order – ir į Unique) ir užmušk jį, kol jį supa dvasios.', 'How to tame: cast Tame Beast on a Rare beast (with The Natural Order also on a Unique one) and kill it while the wisps surround it.'),
    T('Nuo Act 3, būriai: eik, o beždžionė ir kiti žvėrys puola patys.', 'From Act 3, packs: keep walking, the monkey and the other beasts attack on their own.'),
    T('Nuo Act 3, bosai: Freezing Mark ir vengimas. Užšalusiam bosui žvėrys daro 60% didesnę žalą (Sic \'Em).', 'From Act 3, bosses: Freezing Mark and dodging. Companions deal 60% increased damage to a frozen boss (Sic \'Em).'),
  ],
  weakPoints: [
    T('Beždžionės taikinio nevaldai: ji puola ką nori, kartais ne tą priešą.', 'You do not control the monkey: it attacks what it wants, sometimes the wrong enemy.'),
    T('Nuo 1.0 žuvęs žvėris grįžta tik po 15 sekundžių (buvo 7,5). Tada esi beveik be žalos.', 'Since 1.0 a dead companion only returns after 15 seconds (it was 7.5). During that time you deal almost no damage.'),
    T('1.0 beždžionę ir susilpnino, ir sustiprino: mažiau crit, bet pataisyta pridėtinė fizinė žala. CaptainLance9 dabar žalą vadina tik gera, o Mezuman – „per stipria".', '1.0 both weakened and strengthened the monkey: less crit, but its added physical damage was fixed. CaptainLance9 now calls the damage merely viable, Mezuman calls it way too strong.'),
    T('Stipriausia beždžionė (Zekoa su Extra Crits) reikalauja pasiruošto žemėlapio ir sėkmės.', 'The best monkey (Zekoa with Extra Crits) needs a prepared map and some luck.'),
    T('Pereinant iš Twister į žvėris reikia aukso taškams keisti. CaptainLance9 pataria turėti apie 20 tūkst.', 'Moving from Twister to companions costs gold for refunds. CaptainLance9 advises having about 20k.'),
    T('Kiti žvėrys gali užstoti kelią siauruose koridoriuose.', 'The beasts can block your way in narrow corridors.'),
  ],
  credits: [
    { who: 'Mezuman', what: T('1.0 gidas: gem\'ai, kokius žvėris ir kaip gaudyti', '1.0 guide: gems, which beasts to catch and how'), url: 'https://mobalytics.gg/poe-2/profile/mezuman-giaymu/builds/25e61bb8-886a-40bd-b167-56adbfc517a4' },
    { who: 'Mezuman (YouTube)', what: T('Arbiter of Ash 84 lygyje su pigiais daiktais', 'Arbiter of Ash at level 84 on cheap gear'), url: 'https://www.youtube.com/watch?v=85YJFz2-Zks' },
    { who: 'CaptainLance9', what: T('1.0 pakeitimai, žvėrių modifikatoriai, vėlyvi daiktai', '1.0 changes, beast modifiers, late gear'), url: 'https://mobalytics.gg/poe-2/builds/spirit-walker-beast-master' },
    { who: 'imortilize', what: T('kampanijos eiga, pasyvų medis, Spirit', 'campaign route, passive tree, Spirit'), url: 'https://mobalytics.gg/poe-2/builds/companion-huntress-league-starter' },
    { who: 'Maxroll', what: T('ascendancy eilė, Zekoa modifikatoriai, Idolatry kaina', 'ascendancy order, Zekoa modifiers, the cost of Idolatry'), url: 'https://maxroll.gg/poe2/build-guides/minion-army-spirit-walker-build-guide' },
    { who: 'poe.ninja', what: T('ką laiko Spirit Walker lyderių lentelėje: dvirankė kuoka, Treefingers, Giant\'s Blood (2026-12-20)', 'what Spirit Walkers on the ladder use: two-handed mace, Treefingers, Giant\'s Blood (2026-12-20)'), url: 'https://poe.ninja/poe2/builds/conquerorsofwraeclast?class=Spirit+Walker' },
    { who: 'PoE2DB', what: T('Treefingers ir Chober Chaber savybės', 'the stats of Treefingers and Chober Chaber'), url: 'https://poe2db.tw/us/Treefingers' },
    { who: 'Dexykai (YouTube)', what: T('Spirit Walker Hardcore SSF prieš bosus', 'Spirit Walker against bosses in Hardcore SSF'), url: 'https://www.youtube.com/watch?v=zO8QdcXGKyc' },
  ],
  sourceNote: T(
    'Skill\'ai iš Mezuman ir imortilize gidų, medis – daugiausia imortilize kryptis, taškų kelią suskaičiavo programa. Žvėrių žalos žaidimo duomenyse nėra, todėl jos patikrinti negalėjau. Support\'ai (Rapid Attacks, Rage, Feeding Frenzy, Chaos Attunement) prie Tame Beast tinka tik jau pagavus žvėrį, kai gem\'as tampa jo gem\'u. Žemėlapių ginklas (dvirankė kuoka, Treefingers, Giant\'s Blood) – iš poe.ninja lentelės ir Mezuman „Midgame" varianto. Žaidime neišbandyta.',
    'Skills come from the guides of Mezuman and imortilize, the tree mostly follows imortilize, and the app computed the path. The game data has no damage numbers for beasts, so I could not check them. The supports (Rapid Attacks, Rage, Feeding Frenzy, Chaos Attunement) only fit Tame Beast once you have caught a beast and the gem turns into that beast. The weapon for maps (two-handed mace, Treefingers, Giant\'s Blood) comes from the poe.ninja ladder and Mezuman\'s "Midgame" variant. Not tested in game.',
  ),

  targets: [
    'Primal Instinct', 'Blur', 'Bond of the Cat', 'Easy Going', 'Trusted Kinship', 'Inspiring Ally', 'Bond of the Wolf',
    'Captivating Companionship', 'Sturdy Ally', 'Long Distance Relationship', 'Unspoken Bond', 'Bond of the Owl',
    'Bond of the Mamba', 'Nourishing Ally', "Sic 'Em", 'Escape Velocity', 'The Wild Cat', 'Enhanced Reflexes',
    'Beastial Skin', 'Bond of the Ape', "Giant's Blood", 'Catlike Agility', 'The Winter Owl', 'Enduring Deflection', 'Trained Deflection',
  ],
  ascendancyTargets: ['Wild Protector', 'The Natural Order', "The Mórrigan's Balance", 'Idolatry'],
  ascendancySteps: [
    { node: 'Wild Protector', choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Lokys, kuris laiko priešus ant savęs ir jų neužima žvėrių limito.', 'A bear that holds enemies and does not count toward your companion limit.') },
    { node: 'The Natural Order', choice: '', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Gali prisijaukinti Unique bosą. Nuo čia prasideda tikras build\'as.', 'You can tame a Unique boss. This is where the real build starts.') },
    { node: "The Mórrigan's Balance", choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Žvėrys gauna 60% tavo pagrindinės rankos ginklo žalos. Nuo tada svarbi jo fizinė žala: iš pradžių ietis, žemėlapiuose – dvirankė kuoka. (Kai kurie gidai dar rašo senu pavadinimu The Catha\'s Balance.)', 'Companions gain 60% of your main-hand weapon\'s damage. From then on its physical damage matters: a spear at first, a two-handed mace in maps. (Some guides still use the old name, The Catha\'s Balance.)') },
    { node: 'Idolatry', choice: '', when: T('Paskutinis bandymas', 'The last trial'),
      why: T('Už kiekvieną Idol daiktuose žvėrys daro 10% daugiau žalos, bet kiekvienas kitas augment atima 4% atsparumų. Imk tik turėdamas Idol\'ų ir atsparumų atsargą – Maxroll kitu atveju pataria neimti.', 'Companions deal 10% increased damage per Idol in your gear, but every other augment costs 4% resistances. Take it only with Idols and spare resistances. Otherwise Maxroll advises against it.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Dexterity, o Intelligence – tiek, kiek prašo skeptras. Strength naudinga tik tiek, kiek reikia daiktams; nuo Sturdy Ally ją gauna ir žvėrys.',
    'Take Dexterity on attribute points and as much Intelligence as your sceptre asks for. Strength only for gear, although with Sturdy Ally your beasts get it too.',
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
    G1_12: T('The King in the Mists: +30 Spirit.', 'The King in the Mists: +30 Spirit.'),
    G2_2: T('Balbala duoda Barya – su ja Trial of the Sekhemas. Rinkis Spirit Walker.', 'Balbala gives a Barya for the Trial of the Sekhemas. Choose Spirit Walker.'),
    G2_4_1: T('Čia Mezuman gaudo pirmą žvėrį: du Rare Plague Harvester šalia prekeivio, dažnai su Haste ar fizinės žalos aura. Reikia 22 lygio ir Tame Beast.', 'Mezuman catches the first beast here: two Rare Plague Harvesters near the merchant, often with a Haste or physical damage aura. You need level 22 and Tame Beast.'),
    G2_13: T('Pirmas ascendancy: Wild Protector.', 'First ascendancy: Wild Protector.'),
    G3_2_1: T('Prie Troubled Camp būna Rare šernas. Ieškok su Haste aura – grįžk prie checkpoint ir bandyk iš naujo.', 'There is a Rare boar near the Troubled Camp. Look for one with a Haste aura and reset at the checkpoint to try again.'),
    G3_3: T('Čia gyvena Mighty Silverfist. Dabar pasiimk jo knygą, o su The Natural Order grįžk jo prisijaukinti.', 'Mighty Silverfist lives here. Take his book now and come back to tame him once you have The Natural Order.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo Trial of Chaos.', 'Xyclucian gives an Ultimatum for the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit.', 'Ignagduk: +30 Spirit.'),
    G3_10: T('Antras ascendancy: The Natural Order. Iškart po to – atgal į Jungle Ruins pas Mighty Silverfist.', 'Second ascendancy: The Natural Order. Right after it go back to Jungle Ruins for Mighty Silverfist.'),
    G5_8_2: T('The Blighted: +40 Spirit.', 'The Blighted: +40 Spirit.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: Twister', 'Act 1: Twister'),
      skills: [
        S('Whirling Slash', ['Rapid Attacks I', 'Rage I'], T('Tris kartus vietoje: viesulas auga.', 'Three times on the spot: the whirlwind grows.')),
        S('Twister', ['Concentrated Area', 'Retreat I'], T('Per viesulą. Tai tavo žala.', 'Through the whirlwind. This is your damage.')),
        S('Frost Bomb', [], T('Bosams. Palieka šaltą žemę, iš kurios Twister gauna šalčio žalos.', 'For bosses. Leaves cold ground that gives Twister cold damage.')),
        S('Skeletal Warrior', [], T('Duoda skeptras Rattling Sceptre. Skeletai atitraukia priešus.', 'Granted by a Rattling Sceptre. The skeletons draw enemies away.')),
      ],
      gear: [
        G(SPEAR, 'Spear', T('Kuo didesnė žala', 'As much damage as you can get'), T('Visą valiutą dėk čia: Twister stiprumas – tavo ietis.', 'Spend all your currency here: Twister is as strong as your spear.')),
        G(SCEPTRE, 'Sceptre', T('Rattling Sceptre', 'Rattling Sceptre'), T('Vietoj skydo, kai tik rasi.', 'Instead of the shield, as soon as you find one.')),
        G(RINGS, 'Ring,Gloves:dex', T('Pridėtinė žala atakoms', 'Added damage to attacks')),
        G(BOOTS, 'Boots:dex', T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('1.0 Twister susilpnino. CaptainLance9 dėl to siūlo durklus ar lanką, o Mezuman ir toliau žaidžia su Twister iki Act 3. Čia laikomasi paprastesnio kelio.', 'Twister was weakened in 1.0. CaptainLance9 therefore suggests daggers or a bow, while Mezuman still plays Twister up to Act 3. This build keeps to the simpler way.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: lokys ir pirmas žvėris', 'Act 2: the bear and the first beast'),
      skills: [
        S('Twister', ['Concentrated Area', 'Retreat I', 'Elemental Armament I'], T('Vis dar pagrindinė žala.', 'Still your main damage.')),
        S('Whirling Slash', ['Rapid Attacks I', 'Rage I'], ''),
        S('Barrage', ['Perpetual Charge'], T('Prieš Twister ant boso.', 'Before Twister on a boss.')),
        S('Wild Protector', ['Loyalty'], T('Po Trial of the Sekhemas. Loyalty: lokys gauna 10% tau skirtos žalos.', 'After the Trial of the Sekhemas. Loyalty: the bear takes 10% of the damage meant for you.'), 22),
        S('Tame Beast', [], T('Pirmas žvėris su Haste arba fizinės žalos aura.', 'A first beast with a Haste or physical damage aura.'), 22),
        S('Frost Bomb', [], ''),
      ],
      gear: [
        G(SPEAR, 'Spear', T('Kuo didesnė žala', 'As much damage as you can get')),
        G(SCEPTRE, 'Sceptre', T('Spirit, + Minion Skills', 'Spirit, + Minion Skills')),
        G(ARMOUR, 'Body Armour:dex', T('Evasion, Life', 'Evasion, life')),
      ],
      notes: T('Auksą taupyk: Act 3 jo prireiks taškams keisti.', 'Save your gold: you need it in Act 3 to refund points.'),
    },
    {
      fromLevel: 31, toLevel: 45, title: T('Act 3: beždžionė', 'Act 3: the monkey'),
      skills: [
        S('Tame Beast', ['Loyalty'], T('Pirmas lizdas – Mighty Silverfist. Jam dėk Rapid Attacks I, Rage II ir Feeding Frenzy I. Antras gem\'as – žvėriui su Haste aura, jam Loyalty.', 'First gem: Mighty Silverfist, with Rapid Attacks I, Rage II and Feeding Frenzy I. Second gem: the beast with the Haste aura, with Loyalty.')),
        S('Wild Protector', ['Loyalty', 'Feeding Frenzy I'], ''),
        S('Freezing Mark', ['Prolonged Duration I'], T('Ant boso.', 'On a boss.')),
        S('Twister', ['Concentrated Area', 'Retreat I', 'Elemental Armament II'], T('Kol dar neturi beždžionės.', 'Until you have the monkey.')),
        S('Whirling Slash', ['Rapid Attacks I', 'Rage I'], ''),
        S('Wind Dancer', [], T('Evasion. 30 Spirit, jei lieka.', 'Evasion. 30 Spirit, if you have it left.')),
      ],
      gear: [
        G(SCEPTRE, 'Sceptre', T('+ Minion Skills, Spirit, žvėrių žala', '+ Minion Skills, Spirit, companion damage'), T('Nuo čia svarbiausias daiktas.', 'From here on your most important item.')),
        G(HELMET, 'Helmet:dex/int', T('+ Minion Skills', '+ Minion Skills')),
        G(SPEAR, 'Spear', T('Fizinė žala', 'Physical damage')),
        G(ARMOUR, 'Body Armour:dex', T('Evasion, Life, atsparumai', 'Evasion, life, resistances')),
      ],
      notes: T('Du žvėris leidžia Trusted Kinship medyje, lokys neskaičiuojamas. Pasiėmęs beždžionę Twister gali mesti.', 'Trusted Kinship on the tree allows two beasts, and the bear does not count. Once you have the monkey you can drop Twister.'),
    },
    {
      fromLevel: 46, toLevel: 64, title: T('Act 4–6: eini ir žiūri', 'Act 4–6: walk and watch'),
      skills: [
        S('Tame Beast', ['Loyalty', 'Minion Mastery'], T('Beždžionei: Rapid Attacks II, Rage II, Feeding Frenzy I, Chaos Attunement – be Loyalty. Loyalty ir Meat Shield II dėk aurų žvėriui.', 'For the monkey: Rapid Attacks II, Rage II, Feeding Frenzy I, Chaos Attunement, without Loyalty. Put Loyalty and Meat Shield II on the aura beast.')),
        S('Wild Protector', ['Loyalty', 'Feeding Frenzy I', 'Minion Mastery'], ''),
        S('Freezing Mark', ['Prolonged Duration II', 'Eternal Mark'], T('Bosams.', 'For bosses.')),
        S('Wind Dancer', [], ''),
        S('Pain Offering', ['Prolonged Duration II'], T('Bosams: paaukok skeletą, ir žvėrys muša greičiau bei stipriau. Reikia Rattling Sceptre.', 'For bosses: sacrifice a skeleton and your beasts hit faster and harder. Needs a Rattling Sceptre.')),
      ],
      gear: [
        G(SCEPTRE, 'Sceptre', T('Rattling Sceptre su + Minion Skills', 'Rattling Sceptre with + Minion Skills')),
        G(HELMET, 'Helmet:dex/int', T('+ Minion Skills, Energy Shield', '+ Minion Skills, Energy Shield')),
        G(AMULET, 'Amulet', T('+ Minion Skills, Spirit', '+ Minion Skills, Spirit')),
        G(SPEAR, 'Spear', T('Kuo didesnė fizinė žala', 'As much physical damage as you can get'), T('Svarbi nuo trečio ascendancy.', 'Matters from the third ascendancy on.')),
      ],
      notes: T('Feeding Frenzy I čia geriau už II: beveik ta pati žala (30% prieš 35%), bet beždžionė gauna mažiau žalos ir rečiau miršta.', 'Feeding Frenzy I beats II here: nearly the same damage (30% against 35%), but the monkey takes less damage and dies less often.'),
    },
    {
      fromLevel: 65, toLevel: 100, title: T('Žemėlapiai: Zekoa', 'Maps: Zekoa'),
      skills: [
        S('Tame Beast', ['Minion Mastery'], T('Zekoa, the Headcrusher: Rapid Attacks II, Rage III, Feeding Frenzy I, Chaos Attunement ir Minion Mastery. Antram žvėriui su Haste aura – Loyalty ir Meat Shield II. Lentelėje 90% deda Feeding Frenzy II: pereik prie jo, kai beždžionė nebemiršta.', 'Zekoa, the Headcrusher: Rapid Attacks II, Rage III, Feeding Frenzy I, Chaos Attunement and Minion Mastery. Loyalty and Meat Shield II for the second beast with a Haste aura. On the ladder 90% use Feeding Frenzy II: move to it once the monkey stops dying.')),
        S('Wild Protector', ['Rapid Attacks II', 'Rage III', 'Feeding Frenzy I', 'Hulking Minions', 'Minion Mastery'], T('Lokys irgi daro rimtą žalą, todėl jam tie patys žalos support\'ai kaip beždžionei – taip daro ir Mezuman, ir lentelė. Jo riaumojimas uždeda Intimidate.', 'The bear deals real damage too, so it gets the same damage supports as the monkey, as Mezuman and the ladder do. Its roar Intimidates enemies.')),
        S('Freezing Mark', ['Mark for Death II', 'Eternal Mark', 'Prolonged Duration II', 'Charged Mark'], T('Vienintelis mygtukas bosui.', 'The only button you need on a boss.')),
        S('Pain Offering', ['Danse Macabre', 'Prolonged Duration II'], T('Neprivalomas, stipriems bosams.', 'Optional, for tough bosses.')),
        S('Wind Dancer', ['Magnified Area II'], ''),
        S('Ghost Dance', ['Cooldown Recovery II'], T('Kai turi daug Energy Shield ir laisvų 30 Spirit.', 'When you have a lot of Energy Shield and 30 Spirit to spare.')),
      ],
      gear: [
        G(SCEPTRE, 'Sceptre', T('+ Minion Skills, žvėrių Attack Speed ir žala', '+ Minion Skills, companion Attack Speed and damage'), T('Sylvan\'s Effigy (78 lygis) leidžia laikyti daugiau skirtingų žvėrių: geriau būriams, silpniau bosui.', 'Sylvan\'s Effigy (level 78) allows more different beasts: better for packs, weaker on a boss.')),
        G(MAINHAND, 'Two Hand Mace,Spear', T('Dvirankė kuoka su kuo didesne fizine žala; iki tol – ietis', 'A two-handed mace with as much physical damage as possible; a spear until then'), T('poe.ninja: 84% Spirit Walker laiko dvirankę kuoką su skeptru. Tam reikia Giant\'s Blood medyje (maždaug 99-as taškas): kuoka telpa į vieną ranką, bet ginklo reikalavimai patrigubėja. Mezuman ima Chober Chaber (+2–3 Minion Skills, +50 Spirit) – jam reikia daug Intelligence. Kol neturi kuokos ir Treefingers, Giant\'s Blood neimk: jis patrigubins ir ieties reikalavimus.', 'poe.ninja: 84% of Spirit Walkers hold a two-handed mace with a sceptre. That needs Giant\'s Blood on the tree (around point 99): the mace fits in one hand, but the weapon\'s requirements triple. Mezuman uses Chober Chaber (+2–3 Minion Skills, +50 Spirit), which needs a lot of Intelligence. Do not take Giant\'s Blood before you have the mace and Treefingers: it triples the requirements of your spear too.')),
        G(GLOVES, 'Gloves:str', T('Treefingers', 'Treefingers'), T('Panaikina pagrindinės rankos ginklo Strength reikalavimą. Lentelėje jas mūvi 85% Spirit Walker.', 'Ignores the Strength requirement of your main-hand weapon. 85% of Spirit Walkers on the ladder wear them.')),
        G(AMULET, 'Amulet', T('+ Minion Skills, Spirit', '+ Minion Skills, Spirit')),
        G(ARMOUR, 'Body Armour:dex/int', T('Evasion ir Energy Shield, 75% atsparumai', 'Evasion and Energy Shield, 75% resistances')),
        G(HELMET, 'Helmet:dex/int', T('+ Minion Skills', '+ Minion Skills')),
      ],
      notes: T('Zekoa gaudyk Rupture arba Riverside žemėlapyje su trimis Tablet, kurios duoda „Unique Monsters have 1 additional Rare Modifier". Svarbiausias modifikatorius – Extra Crits. Prieš bosą išjunk savo žvėris antrame weapon set\'e, kad jie jo nenužudytų anksčiau, nei mesi Tame Beast.', 'Catch Zekoa in a Rupture or Riverside map with three Tablets that give "Unique Monsters have 1 additional Rare Modifier". The modifier you want most is Extra Crits. Turn your beasts off in the second weapon set before the boss, so they do not kill him before you cast Tame Beast.'),
    },
  ],
};
