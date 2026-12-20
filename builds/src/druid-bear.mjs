// Druid: Shaman in bear form. Rampage runs through maps, Walking Calamity and Furious Slam handle bosses.
// Authoring file – `node tools/make-build.mjs` turns it into builds/druid-bear.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const TALISMAN = T('Talisman', 'Talisman');
const RINGS = T('Žiedai', 'Rings');
const GLOVES = T('Pirštinės', 'Gloves');
const BOOTS = T('Batai', 'Boots');
const AMULET = T('Amuletas', 'Amulet');
const ARMOUR = T('Šalmas, šarvai, batai', 'Helmet, body armour, boots');

export default {
  id: 'druid-bear',
  name: 'Rampage Bear – Shaman',
  class: 'Druid',
  ascendancy: 'Shaman',
  checkedOn: '2026-12-20',
  revision: 2,
  style: 'clear',
  ratings: { boss: 3, clear: 5, safety: 4, ease: 3, budget: 4 },
  bossNote: T(
    'Bosams įsijungi Walking Calamity – aplink tave krenta meteorai – ir daužai su Maul bei Furious Slam. Ronarray tai vadina neblogu, ne išskirtiniu bosų build\'u. Savo brangiausiai versijai jis duoda įrašą su Arbiter, bet nužudymo laiko nenurodo. Jei nori bosų, imk Plant Caster.',
    'For bosses you turn on Walking Calamity, which rains meteors around you, and hit with Maul and Furious Slam. Ronarray calls it decent at bosses, not outstanding. He links Arbiter footage for his most expensive version but gives no kill time. If bosses are your goal, take the Plant Caster.',
  ),
  summary: T(
    'Pavirsti meška ir tiesiog bėgi per žemėlapį: Rampage trypia viską aplink, o Herald of Ice sprogdina sušalusius. Su gerais daiktais judi daugiau nei dvigubai greičiau. Pakankamai tvirtas, bet reikia sekti Rage.',
    'You turn into a bear and simply run through the map: Rampage tramples everything around you and Herald of Ice blows up the frozen. With good gear you move more than twice as fast. Sturdy enough, but you have to watch your Rage.',
  ),
  playstyle: [
    T('Iki 41 lygio: Maul kaupia Rage, Furious Slam jį išleidžia.', 'Before level 41: Maul builds Rage, Furious Slam spends it.'),
    T('Nuo 41 lygio: susikrauk Rage, laikyk Rampage ir bėk šalia priešų, ne į juos.', 'From level 41: build Rage, hold Rampage and run past enemies, not into them.'),
    T('Baigėsi Rage? Kelis kartus Maul arba Ferocious Roar, ir vėl bėk.', 'Out of Rage? A few Maul hits or Ferocious Roar, then run again.'),
    T('Bosai nuo 52 lygio: užpildyk Rage → Walking Calamity → Maul → Furious Slam. Liks laiko – apibėk bosą su Rampage.', 'Bosses from level 52: fill Rage → Walking Calamity → Maul → Furious Slam. If there is time, run around the boss with Rampage.'),
    T('Lunar Assault priskirk 2 set\'ui: užšaldyk vieną priešą ir gausi Cold žalos. Po to Maul, kad vėl būtum meška.', 'Bind Lunar Assault to set 2: freeze one enemy and you gain Cold damage. Then Maul, to become a bear again.'),
  ],
  weakPoints: [
    T('Bosams vidutinis, kol neturi gero Talisman.', 'Average on bosses until you have a good Talisman.'),
    T('Rampage nutrūksta atsitrenkus į priešą ar sieną. Siaurose vietose nepatogu.', 'Rampage stops when you run into an enemy or a wall. Narrow places are awkward.'),
    T('Be mana leech ant žiedo mana greitai dingsta.', 'Without mana leech on a ring your mana disappears quickly.'),
    T('Walking Calamity veikia tik meškos pavidalu. Kas paverčia tave vilku, tas jį sustabdo.', 'Walking Calamity only works in bear form. Anything that turns you into a wolf pauses it.'),
    T('Ronarray gidas dar nebaigtas atnaujinti 1.0. Vienas komentatorius skundžiasi spragomis, kitas T15 žemėlapiuose jaučiasi ramiai.', 'Ronarray\'s guide is not fully updated for 1.0. One commenter complains about gaps, another is comfortable in T15 maps.'),
  ],
  credits: [
    { who: 'Ronarray', what: T('Rampage Bear: gem\'ai, medis, daiktai, bosų rotacija', 'Rampage Bear: gems, tree, gear, boss rotation'), url: 'https://mobalytics.gg/poe-2/builds/bear-druid-build-league-starter-to-endgame' },
    { who: 'poe.ninja', what: T('kiek žmonių žaidžia Shaman', 'how many people play Shaman'), url: 'https://poe.ninja/poe2/builds/conquerorsofwraeclast?class=Shaman' },
    { who: 'allthings.how', what: T('1.0.0c pataisų sąrašas', 'the list of 1.0.0c fixes'), url: 'https://allthings.how/path-of-exile-2-1-0-0c-patch-notes/' },
  ],
  sourceNote: T(
    'Etapai, gem\'ai ir medis – iš Ronarray 1.0 planner\'io. Walking Calamity vietoj Execute II dedu Deliberation: jis duoda 20% visada, o ne tik kai priešas baigia mirti. Bosams Furious Slam palieku Heft, nes Cold Attunement perpus sumažintų Walking Calamity duodamą Fire žalą. Lord of the Wilds su Sceptre praleidau: jam reikia brangaus Sceptre. Charge Regulation – Ronarray pasirinkimas; iš kur jis ima charges, neradau. Taškų kelią apskaičiavo programa, žaidime build\'as netikrintas.',
    'Stages, gems and tree come from Ronarray\'s 1.0 planner. On Walking Calamity I use Deliberation instead of Execute II: it gives 20% all the time, not only when the enemy is nearly dead. On Furious Slam I keep Heft for bosses, because Cold Attunement would halve the Fire damage you gain from Walking Calamity. I left out Lord of the Wilds with a Sceptre, as it needs an expensive Sceptre. Charge Regulation is Ronarray\'s choice; I could not find where his charges come from. This app computed the path; the build has not been tested in game.',
  ),

  targets: [
    'Guardian of the Wilds', 'Radial Force', 'Bastion of the Forest', 'Sharpened Claw', 'Swift Claw', 'Piercing Claw', 'Primal Rage',
    'Brutal', 'Smash', 'Impact Force', 'Singular Purpose', 'Crushing Verdict', 'Battle Trance', 'Battle Fever', 'Polished Iron',
    'Tempered Defences', 'Blade Catcher', 'Sturdy Metal', 'Primal Growth', 'Impact Area', 'In Your Face', 'Protraction',
    'Grounded in the Earth', 'Tides of Change', 'Light on your Feet', 'Harbinger of Disaster',
  ],
  ascendancyTargets: ['Druidic Champion', 'Furious Wellspring', 'Turning of the Seasons', 'Reactive Growth'],
  ascendancySteps: [
    { node: 'Druidic Champion', choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Pats meškai nieko neduoda (stiprina burtus), bet tai vienintelis kelias į Furious Wellspring.', 'It does nothing for the bear itself (it boosts spells), but it is the only way to Furious Wellspring.') },
    { node: 'Furious Wellspring', choice: '', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Rage nebedingsta pats ir pildosi nuo Mana Regeneration Rate. Rampage laikosi daug ilgiau.', 'Rage no longer fades and refills with Mana Regeneration Rate. Rampage lasts much longer.') },
    { node: 'Turning of the Seasons', choice: '', when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('10% papildomos elementinės žalos, o priešai aplink tave gauna Exposure.', '10% extra elemental damage, and enemies around you get Exposure.') },
    { node: 'Reactive Growth', choice: '', when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('10% mažiau elementinės žalos, ir dar mažiau tos, kuri tave ką tik kliudė.', '10% less elemental damage taken, and even less of the type that has just hit you.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Strength. Intelligence – tik kiek prašo Talisman ir gem\'ai.',
    'Take Strength on attribute points. Intelligence only as much as your Talisman and gems ask for.',
  ),

  rewardChoices: {
    'a2-relic-altar': 0,
    'a3-venom-draught': 0,
    'a4-tribal-medicine': 0,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 1,
    'a4-goddess-of-justice': 1,
  },
  areaNotes: {
    G1_12: T('The King in the Mists: +30 Spirit. Įsijunk Herald of Ash.', 'The King in the Mists: +30 Spirit. Turn on Herald of Ash.'),
    G2_2: T('Balbala čia duoda Barya – su ja eik į Trial of the Sekhemas.', 'Balbala gives a Barya here. Use it for the Trial of the Sekhemas.'),
    G2_13: T('Pirmas ascendancy: Maximum Rage → Druidic Champion.', 'First ascendancy: Maximum Rage → Druidic Champion.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo eisi į Trial of Chaos.', 'Xyclucian drops an Ultimatum. It opens the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Pravers Charge Regulation nuo 58 lygio.', 'Ignagduk: +30 Spirit. You will use it for Charge Regulation from level 58.'),
    G3_10: T('Antras ascendancy: Maximum Rage → Furious Wellspring. Ieškok Mana Regeneration Rate.', 'Second ascendancy: Maximum Rage → Furious Wellspring. Look for Mana Regeneration Rate.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: meška nuo pirmo lygio', 'Act 1: a bear from level one'),
      skills: [
        S('Maul', ['Rapid Attacks I', 'Rage I'], T('Pagrindinis smūgis, kaupia Rage.', 'Your main hit, builds Rage.')),
        S('Furious Slam', ['Fist of War I', 'Cold Attunement'], T('Būriams ir bosams. Turint 10 Rage, banga didesnė.', 'For packs and bosses. With 10 Rage the wave is bigger.')),
        S('Volcano', ['Overabundance I', 'Considered Casting'], T('Pastatyk po bosu ir daužyk su Furious Slam: kiekvienas smūgis paleidžia lavą.', 'Place it under a boss and hit it with Furious Slam: every slam sprays lava.')),
        S('Shockwave Totem', ['Overabundance I', 'Urgent Totems I'], T('Papildoma žala bosams.', 'Extra damage on bosses.'), 6),
        S('Pounce', ['Rapid Attacks I'], T('Šuolis judėjimui.', 'A leap for moving around.'), 6),
        S('Herald of Ash', ['Magnified Area I'], T('30 Spirit iš Freythorn.', '30 Spirit from Freythorn.'), 11),
      ],
      gear: [
        G(TALISMAN, 'Talisman', T('Kuo didesnė fizinė žala', 'As much physical damage as possible'), T('Naują ieškok kas kelis lygius.', 'Look for a new one every few levels.')),
        G(RINGS, 'Ring', T('Pridėtinė fizinė žala atakoms', 'Added physical damage to attacks')),
        G(BOOTS, 'Boots:str', T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Talisman žala čia svarbiausia: visi meškos smūgiai skaičiuojami nuo jo.', 'Talisman damage matters most: every bear hit is based on it.'),
    },
    {
      fromLevel: 14, toLevel: 40, title: T('Act 2–4: Rage ir smūgiai', 'Act 2–4: Rage and slams'),
      skills: [
        S('Maul', ['Rapid Attacks I', 'Rage I', 'Cold Attunement']),
        S('Furious Slam', ['Fist of War I', 'Cold Attunement', 'Rapid Attacks I']),
        S('Volcano', ['Overabundance I', 'Considered Casting']),
        S('Shockwave Totem', ['Overabundance I', 'Urgent Totems I']),
        S('Pounce', ['Rapid Attacks I']),
        S('Herald of Ash', ['Magnified Area II']),
        S('Ferocious Roar', ['Raging Cry', 'Tireless'], T('Šūksnis: iškart grąžina Rage.', 'A roar that brings Rage back at once.'), 22),
      ],
      gear: [
        G(TALISMAN, 'Talisman', T('Fizinė žala, + Level of all Attack Skills', 'Physical damage, + Level of all Attack Skills')),
        G(GLOVES, 'Gloves:str', T('+ Level of all Melee Skills', '+ Level of all Melee Skills'), T('Ronarray +2 pirštinių ieško jau kampanijoje.', 'Ronarray looks for +2 gloves already in the campaign.')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), 'Body Armour:str,Helmet:str', T('Armour, life, atsparumai', 'Armour, life, resistances')),
        G(BOOTS, 'Boots:str', T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Su Furious Wellspring Mana Regeneration Rate pildo ir Rage.', 'With Furious Wellspring, Mana Regeneration Rate also refills Rage.'),
    },
    {
      fromLevel: 41, toLevel: 57, title: T('Act 4–5: Rampage', 'Act 4–5: Rampage'),
      skills: [
        S('Rampage', ['Momentum', 'Efficiency II', 'Cold Attunement'], T('Pagrindinis būriams. Laikyk nuspaudęs ir bėk.', 'Your main skill for packs. Hold it and run.')),
        S('Maul', ['Rapid Attacks II', 'Cold Attunement', 'Rage III']),
        S('Furious Slam', ['Rapid Attacks II', 'Fist of War II', 'Heft'], T('Bosams.', 'For bosses.')),
        S('Ferocious Roar', ['Raging Cry', 'Tireless']),
        S('Herald of Ash', ['Magnified Area II']),
        S('Pounce', ['Rapid Attacks I']),
        S('Walking Calamity', ['Elemental Armament II', 'Concentrated Area', 'Prolonged Duration II'], T('Glory kaupiasi, kai gauni Rage, o jis jau pilnas.', 'Glory builds when you gain Rage while it is already full.'), 52),
      ],
      gear: [
        G(TALISMAN, 'Talisman', T('Fizinė žala, „Gain Damage as Extra Physical"', 'Physical damage, "Gain Damage as Extra Physical"')),
        G(BOOTS, 'Boots:str', T('Movement Speed, life', 'Movement Speed, life'), T('Movement Speed greitina ir Rampage.', 'Movement Speed makes Rampage faster too.')),
        G(T('Žiedas', 'Ring'), 'Ring', T('Mana leech, fizinė žala', 'Mana leech, physical damage'), T('Be mana leech bus sunku.', 'You will struggle without mana leech.')),
        G(ARMOUR, 'Helmet:str,Body Armour:str,Boots:str', T('Armour, life, atsparumai', 'Armour, life, resistances')),
      ],
      notes: T('Pirmas 2,5 sekundės Rampage Rage nenaudoja.', 'For the first 2.5 seconds Rampage uses no Rage.'),
    },
    {
      fromLevel: 58, toLevel: 72, title: T('Act 6 ir pirmi žemėlapiai: ledo sprogimai', 'Act 6 and first maps: ice explosions'),
      skills: [
        S('Rampage', ['Momentum', 'Efficiency II', 'Cold Attunement', 'Aftershock II']),
        S('Walking Calamity', ['Elemental Armament II', 'Elemental Focus', 'Concentrated Area', 'Prolonged Duration II'], T('Priskirk 2 set\'ui. Ten pasiimk pasyvus trukmei, ir veiks ilgiau.', 'Bind it to set 2. Take duration passives there and it lasts longer.')),
        S('Furious Slam', ['Fist of War II', 'Heft', 'Close Combat II', 'Heavy Swing']),
        S('Maul', ['Rapid Attacks II', 'Rage III', 'Mana Leech']),
        S('Lunar Assault', ['Freeze', 'Elemental Armament II'], T('2 set\'as. Užšaldo, kad Herald of Ice turėtų ką sprogdinti.', 'Set 2. Freezes enemies so Herald of Ice has something to blow up.')),
        S('Herald of Ice', ['Magnified Area II', 'Cold Attunement'], T('30 Spirit vietoj Herald of Ash.', '30 Spirit, replaces Herald of Ash.')),
        S('Charge Regulation', [], T('30 Spirit. Veikia tik kol turi charges, o šitas medis jų neduoda. Ronarray jį naudoja, bet nepaaiškina, iš kur charges; to paties klausia ir komentatorius. Jei charges nematai, vietoj jo palik Herald of Ash.', '30 Spirit. It only works while you hold charges, and this tree gives none. Ronarray runs it but does not say where the charges come from; a commenter asks the same. If you see no charges, keep Herald of Ash on instead.')),
        S('Ferocious Roar', ['Raging Cry', 'Tireless']),
      ],
      gear: [
        G(TALISMAN, 'Talisman', T('Fizinė žala, „Gain Damage as Extra Physical", Attack Skills lygiai', 'Physical damage, "Gain Damage as Extra Physical", Attack Skill levels')),
        G(RINGS, 'Ring', T('Polcirkeln ir žiedas su mana leech', 'Polcirkeln and a ring with mana leech'), T('Polcirkeln reikalingas Herald of Ice sprogimams.', 'Polcirkeln is needed for the Herald of Ice explosions.')),
        G(ARMOUR, 'Helmet:str,Body Armour:str,Boots:str', T('Life, 75% Fire, Cold, Lightning', 'Life, 75% Fire, Cold, Lightning')),
        G(AMULET, 'Amulet', T('Melee Skills lygiai, Mana Regeneration Rate', 'Melee Skill levels, Mana Regeneration Rate')),
      ],
      notes: T('Herald of Ice neveikia be Cold žalos. Ieškok jos ant žiedų ir pirštinių.', 'Herald of Ice does nothing without Cold damage. Look for it on rings and gloves.'),
    },
    {
      fromLevel: 73, toLevel: 100, title: T('Žemėlapiai: bėk ir viskas sprogsta', 'Maps: run and everything explodes'),
      skills: [
        S('Rampage', ['Momentum', 'Efficiency II', 'Burgeon II', 'Aftershock II', 'Cold Attunement']),
        S('Walking Calamity', ['Elemental Armament II', 'Elemental Focus', 'Concentrated Area', 'Prolonged Duration II', 'Deliberation'], T('2 set\'as.', 'Set 2.')),
        S('Furious Slam', ['Fist of War II', 'Heft', 'Aftershock II', 'Close Combat II', 'Heavy Swing'], T('Bosams, kol veikia Walking Calamity.', 'For bosses while Walking Calamity is active.')),
        S('Maul', ['Rapid Attacks II', 'Rage III', 'Mana Leech', 'Life Leech III', 'Cold Attunement']),
        S('Lunar Assault', ['Bhatair\'s Vengeance', 'Freeze', 'Rapid Attacks II', 'Elemental Armament II'], T('2 set\'as. Bhatair\'s Vengeance (Lineage) už Rage duoda Cold žalos: užšaldyk vieną priešą ir bėk.', 'Set 2. Bhatair\'s Vengeance (Lineage) turns your Rage into Cold damage: freeze one enemy, then run.')),
        S('Herald of Ice', ['Magnified Area II', 'Cold Attunement', 'Elemental Armament II', 'Embitter']),
        S('Charge Regulation', ['Clarity II', 'Precision I']),
        S('Ferocious Roar', ['Raging Cry', 'Tireless']),
      ],
      gear: [
        G(TALISMAN, 'Talisman', T('Didelė fizinė žala, „Gain Damage as Extra Physical", Attack Skills lygiai', 'High physical damage, "Gain Damage as Extra Physical", Attack Skill levels')),
        G(AMULET, 'Amulet', T('Defiance of Destiny', 'Defiance of Destiny'), T('Ronarray pagrindinė gynyba. Pigiau – amuletas su +Melee Skills ir life.', 'Ronarray\'s main defence. Cheaper: an amulet with +Melee Skills and life.')),
        G(GLOVES, 'Gloves:str', T('+2 Melee Skills, Attack Speed, Cold žala', '+2 Melee Skills, Attack Speed, Cold damage')),
        G(RINGS, 'Ring', T('Polcirkeln ir žiedas su fizine žala, mana ir life leech', 'Polcirkeln and a ring with physical damage, mana and life leech')),
        G(ARMOUR, 'Helmet:str,Body Armour:str,Boots:str', T('Life, „Armour also applies to Elemental Damage", 35% Movement Speed', 'Life, "Armour also applies to Elemental Damage", 35% Movement Speed')),
      ],
      notes: T('Toliau: Heart of the Well su Extra Cold, paskui Headhunter.', 'Next: Heart of the Well with Extra Cold, then Headhunter.'),
    },
  ],
};
