// Huntress: the Radiant Grief helmet burns everything around you, Incinerate kills bosses, Ritualist.
// Authoring file – `node tools/make-build.mjs` turns it into builds/huntress-radiant-grief.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const WAND = T('Lazdelė', 'Wand');
const SHIELD = T('Skydas', 'Shield');
const HELMET = T('Šalmas', 'Helmet');
const RINGS = T('Trys žiedai', 'Three rings');
const GLOVES = T('Pirštinės', 'Gloves');
const BELT = T('Diržas', 'Belt');
const AMULET = T('Amuletas', 'Amulet');
const ARMOUR = T('Šarvai, batai', 'Body armour, boots');
const GRIEF = T('Radiant Grief', 'Radiant Grief');

export default {
  id: 'huntress-radiant-grief',
  name: 'Radiant Grief – Ritualist',
  class: 'Huntress',
  ascendancy: 'Ritualist',
  checkedOn: '2026-12-20',
  revision: 3,
  style: 'boss',
  ratings: { boss: 5, clear: 5, safety: 4, ease: 4, budget: 3 },
  bossNote: T(
    'Incinerate ignite stiprėja su kiekviena tos pačios liepsnos akimirka, todėl vienas ilgas laikymas sudegina bosą. KallTorak rašo, kad Xesht (10 mln. life) krenta maždaug per 5 sekundes, o vien šalmo Radiance daugumą bosų įveikia greičiau nei per 20 sekundžių. Tai jo paties skaičiai su labai gerais daiktais, nepriklausomai nepatikrinti.',
    'The ignite of Incinerate grows with every moment of the same flame, so one long channel burns a boss down. KallTorak writes that Xesht (10 million life) dies in about 5 seconds, and that the helmet\'s Radiance alone kills most bosses in under 20 seconds. Those are his own figures on very good gear, not independently checked.',
  ),
  summary: T(
    'Užsidedi šalmą Radiant Grief ir viskas aplink tave dega savaime – tereikia vaikščioti. Bosams laikai Incinerate. Nuo 16 lygio iki žemėlapių kainuoja labai mažai.',
    'You put on the Radiant Grief helmet and everything around you burns by itself, you just walk. For bosses you hold Incinerate. From level 16 to maps it costs very little.',
  ),
  playstyle: [
    T('Iki 16 lygio: Sand Scour, kad pakeltum kardą, tada Charged Slash. Bosams pirma Earthrend – Charged Slash žaibai įkrauna jo ašmenis.', 'Before level 16: Sand Scour to ready the sword, then Charged Slash. On bosses start with Earthrend, because the lightning of Charged Slash charges its blades.'),
    T('Nuo 16 lygio, būriai: eik per priešus. Radiance padega pati.', 'From level 16, packs: walk through the enemies. Radiance ignites them by itself.'),
    T('Act 2 bosai: laikyk Candlemaker\'s Incinerate, jį duoda pirštinės.', 'Act 2 bosses: hold Candlemaker\'s Incinerate, granted by the gloves.'),
    T('Nuo 31 lygio, bosai: prieš kovą keliskart mesk Elemental Weakness (tai kuras), tada vienas ilgas Incinerate be pertraukų.', 'From level 31, bosses: cast Elemental Weakness a few times before the fight (that is your fuel), then one long Incinerate without a break.'),
    T('Nuo 45 lygio leisk bosui kartą tau pataikyti: diržas jį apakina, ir ignite dega maždaug dvigubai greičiau.', 'From level 45 let the boss hit you once: the belt blinds it and your ignites burn about twice as fast.'),
  ],
  weakPoints: [
    T('Act 1 žaidi su kardu, o prieš bosus build\'as silpnas iki Act 3.', 'Act 1 is played with a sword, and against bosses the build is weak until Act 3.'),
    T('Amuletas Fireflower tau smogia ugnimi kaskart, kai ką nors padegi. Be 75%+ ugnies atsparumo ir daug armour jis tave nužudys dideliame būryje.', 'The Fireflower amulet hits you with fire every time you ignite something. Without 75%+ fire resistance and a lot of armour it will kill you in a big pack.'),
    T('Nutrauktas Incinerate pradeda iš naujo. Todėl medyje yra Unwavering Stance: bosas tavęs nebepertraukia smūgiu.', 'An interrupted Incinerate starts over. That is why the tree has Unwavering Stance: a boss can no longer interrupt you with a light stun.'),
    T('Daliai žaidėjų Radiance padega tik po to, kai jie gauna smūgį. KallTorak patarimas: nusiimk diržą, šalmą ir amuletą ir užsidėk iš naujo, o jei nepadeda – vietoj Searing Flame įdėk Scouring Flame. Gruodžio 20 d. komentaruose dar buvo žaidėjų, kuriems nepadėjo niekas.', 'For some players Radiance only ignites after they get hit. KallTorak\'s tip: take off the belt, helmet and amulet and put them back on, and if that fails swap Searing Flame for Scouring Flame. On 20 December some players in the comments still said nothing helped.'),
    T('Keliems žaidėjams Incinerate išmetė iš žaidimo. Tada naudok Flameblast – jis silpnesnis.', 'Incinerate crashed the game for a few players. If so, use Flameblast, which is weaker.'),
    T('Pilna versija, kuri stovėdama atlaiko Tier 16 Simulacrum, yra brangi. Žemėlapiams iki T15 jos nereikia.', 'The full version that can stand still in a Tier 16 Simulacrum is expensive. You do not need it for maps up to T15.'),
  ],
  credits: [
    { who: 'KallTorak', what: T('visas build\'as: gem\'ai, pasyvai, daiktai, bosų laikai', 'the whole build: gems, passives, gear, boss times'), url: 'https://mobalytics.gg/poe-2/builds/radiant-grief-righteous-fire-ritualist' },
    { who: 'KallTorak (YouTube)', what: T('versija be mygtukų: nuo 28 tūkst. iki 470 tūkst. DPS', 'the version without buttons: from 28k to 470k DPS'), url: 'https://www.youtube.com/watch?v=kBviEuXiNhU' },
    { who: 'KallTorak (YouTube)', what: T('Tier 16 Simulacrum stovint vietoje', 'Tier 16 Simulacrum while standing still'), url: 'https://www.youtube.com/watch?v=dmd2z8hM5Ig' },
    { who: 'Pohx', what: T('tas pats šalmas kampanijoje, antras nepriklausomas žaidėjas', 'the same helmet in the campaign, a second independent player'), url: 'https://mobalytics.gg/poe-2/profile/pohx/builds/1-0-pohx-s-radiant-grief-ritualist' },
    { who: 'poecaddy', what: T('1.0.0c: Blazing Glare žala dabar auga su lygiu', '1.0.0c: Blazing Glare damage now grows with level'), url: 'https://poecaddy.com/patch-notes/1-0-0c' },
  ],
  sourceNote: T(
    'Remiamasi KallTorak gidu. Skirtumas pagal žaidimo skaičius: medyje yra One With Flame, kad savi ignite tau nekenktų ir be brangaus jewel. Žaidime build\'as neišbandytas, Weapon Set taškai sudėti į vieną eilę.',
    'Based on KallTorak\'s guide. One difference, by the game\'s numbers: the tree has One With Flame, so your own ignites do not hurt you even without an expensive jewel. The build has not been tested in game, and Weapon Set points are folded into one line.',
  ),

  targets: [
    'Wasting', 'Fast Acting Toxins', 'Arsonist', 'Smoke Inhalation', 'Stopping Power', 'Searing Heat',
    'Unwavering Stance', 'Tempered Defences', 'Flamekeeper', 'One With Flame', 'Fulmination', 'Self Immolation',
    'Molten Carapace', 'Immolation', "Cirel of Tarth's Light", 'Lasting Trauma', "Hunter's Talisman",
  ],
  ascendancyTargets: ['Unfurled Finger', 'Mystic Attunement', 'Intricate Sigils', 'Mind Phylacteries'],
  ascendancySteps: [
    { node: 'Unfurled Finger', choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Trečias žiedas: daugiau atsparumų ir vieta Blackflame.', 'A third ring: more resistances and room for Blackflame.') },
    { node: 'Mystic Attunement', choice: '', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Viskas nuo žiedų ir amuleto 25% stipriau, Fireflower lygiai taip pat.', 'Everything from rings and the amulet is 25% stronger, including the levels on Fireflower.') },
    { node: 'Intricate Sigils', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Papildomas Charm. Corrupted Lifeforce neimk: KallTorak rašo, kad prieš Unique bosus jis neveikia.', 'One more Charm. Skip Corrupted Lifeforce: KallTorak writes that it does nothing against unique bosses.') },
    { node: 'Mind Phylacteries', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Kai Charm ištuštėja, jis ima maną. Mana tau beveik nereikalinga, todėl Guard iš Ruby Charm nesibaigia.', 'An empty Charm uses mana instead. You barely need mana, so the Guard from a Ruby Charm never runs out.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk tai, ko prašo daiktai: Strength šarvams ir skydui, Intelligence gem\'ams. Dexterity – tik šalmui.',
    'Take what your gear asks for on attribute points: Strength for armour and shield, Intelligence for gems. Dexterity only for the helmet.',
  ),

  rewardChoices: {
    'a2-relic-altar': 1,
    'a3-venom-draught': 0,
    'a4-tribal-medicine': 1,
    'a4-tawhoa': 0,
    'a4-tasalio': 0,
    'a4-ngamahu': 0,
    'a4-goddess-of-justice': 0,
  },
  areaNotes: {
    G1_12: T('The King in the Mists: +30 Spirit. Įsijunk Withering Presence.', 'The King in the Mists: +30 Spirit. Turn on Withering Presence.'),
    G1_15: T('Prieš Count Geonor jau turėtum dėvėti Radiant Grief (16 lygis). Pasiimk atsparumo šalčiui.', 'Wear Radiant Grief (level 16) before Count Geonor if you can. Bring cold resistance.'),
    G2_2: T('Balbala duoda Barya – su ja Trial of the Sekhemas. Rinkis Ritualist.', 'Balbala gives a Barya for the Trial of the Sekhemas. Choose Ritualist.'),
    G2_13: T('Pirmas ascendancy: Unfurled Finger. Iškart turėk trečią žiedą.', 'First ascendancy: Unfurled Finger. Have a third ring ready.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo Trial of Chaos.', 'Xyclucian gives an Ultimatum for the Trial of Chaos.'),
    G3_10: T('Antras ascendancy: Mystic Attunement.', 'Second ascendancy: Mystic Attunement.'),
    G5_8_2: T('The Blighted: +40 Spirit. Įsijunk Blasphemy su Despair.', 'The Blighted: +40 Spirit. Turn on Blasphemy with Despair.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 15, title: T('Act 1: dvirankis kardas', 'Act 1: two-handed sword'),
      skills: [
        S('Charged Slash', ['Elemental Armament I', 'Chain I'], T('Būriams, kai kardas pakeltas.', 'For packs, when the sword is readied.')),
        S('Sand Scour', ['Rage I', 'Rapid Attacks I'], T('Pakelia kardą. Spausk prieš Charged Slash.', 'Readies the sword. Use it before Charged Slash.')),
        S('Earthrend', ['Upheaval'], T('Bosams, prieš Charged Slash.', 'For bosses, before Charged Slash.'), 6),
        S('Frost Bomb', ['Potent Exposure'], T('Prieš bosą.', 'Before a boss.')),
        S('Withering Presence', [], T('Po Freythorn.', 'After Freythorn.'), 11),
      ],
      gear: [
        G(T('Dvirankis kardas', 'Two-handed sword'), 'Two Hand Sword', T('Kuo didesnė fizinė žala', 'As much physical damage as you can get'), T('Tik iki 16 lygio, daug neišleisk.', 'Only until level 16, do not spend much.')),
        G(ARMOUR, 'Body Armour:str,Boots:str', T('Life, Movement Speed', 'Life, Movement Speed')),
        G(T('Žiedai', 'Rings'), 'Ring', T('Atsparumas šalčiui', 'Cold resistance')),
      ],
      notes: T('Pirk Radiant Grief iš anksto. Imk su kuo aukštesniu Radiance lygiu (pvz., 18): jis prisitaiko prie tavo lygio ir auga kartu.', 'Buy Radiant Grief early. Take one with a high Radiance level (18, for example): it scales down to your level and grows with you.'),
    },
    {
      fromLevel: 16, toLevel: 30, title: T('Act 2: pradedi degti', 'Act 2: you start burning'),
      skills: [
        S('Radiance', ['Ignite I', 'Searing Flame I'], T('Duoda šalmas. Padega viską aplink.', 'Granted by the helmet. Ignites everything around you.')),
        S("Candlemaker's Incinerate", ['Ignite I', 'Searing Flame I'], T('Duoda pirštinės Candlemaker. Laikyk į bosą.', 'Granted by the Candlemaker gloves. Hold it on a boss.')),
        S('Elemental Weakness', [], T('Ant boso.', 'On a boss.'), 22),
        S('Withering Presence', [], ''),
      ],
      gear: [
        G(GRIEF, 'Helmet:dex', T('Radiant Grief, kuo didesnis Radiance lygis ir Light Radius', 'Radiant Grief, highest Radiance level and Light Radius you can afford'), T('Nuo 16 lygio. Light Radius čia reiškia ir žalą, ir plotą.', 'From level 16. Light Radius means both damage and area here.')),
        G(T('Lazda', 'Staff'), 'Staff', T('The Searing Touch', 'The Searing Touch'), T('Stiprina ignite ir jį platina.', 'Strengthens ignites and spreads them.')),
        G(GLOVES, 'Gloves:int', T('Candlemaker', 'Candlemaker'), T('Nuo 12 lygio.', 'From level 12.')),
        G(RINGS, 'Ring', T('Life, atsparumai, Light Radius', 'Life, resistances, Light Radius'), T('Cracklecreep pats išplatina ignite.', 'Cracklecreep spreads ignites by itself.')),
      ],
      notes: T('Jei Radiance nustojo žudyti, trūksta gem\'o lygių. Padeda tik „+ Fire Skills" – „+ Spell Skills" jai neveikia.', 'If Radiance stops killing, you lack gem levels. Only "+ Fire Skills" helps, "+ Spell Skills" does nothing for it.'),
    },
    {
      fromLevel: 31, toLevel: 51, title: T('Act 3–5: Incinerate bosams', 'Act 3–5: Incinerate for bosses'),
      skills: [
        S('Radiance', ['Ignite II', 'Searing Flame II', 'Magnified Area I', 'Eternal Flame II'], T('Būriams.', 'For packs.')),
        S('Incinerate', ['Searing Flame II', 'Ignite II', 'Burgeon I', 'Considered Casting'], T('Bosams. Nuo mano, išleistos kitiems skill\'ams, kaupia iki 5 sekundžių kuro.', 'For bosses. Stores up to 5 seconds of fuel from the mana you spend on other skills.')),
        S('Elemental Weakness', ['Magnified Area I'], T('Įdėk ir Unleash. Brangus, todėl greitai pildo kurą. Vien 2–3 metimų pilnam bakui neužtenka – mėtyk ir pakeliui per zoną.', 'Socket Unleash too. Expensive, so it fills the fuel quickly. Two or three casts alone do not fill it, so cast it on your way through the zone too.')),
        S('Contagion', [], T('Su žiedu Blackflame ignite tampa chaos, ir mirštantis priešas jį perduoda kitiems.', 'With the Blackflame ring your ignites are chaos, and a dying enemy passes them on.')),
        S('Withering Presence', ['Prolonged Duration I'], ''),
        S('Blazing Glare', ['Elemental Focus', 'Magnified Area I', 'Zenith I', 'Controlled Destruction'], T('Duoda diržas Solerai\'s Radiance, suveikia, kai gauni smūgį. Elemental Focus čia būtinas: kitaip jo silpnas ignite perrašo tavąjį.', 'Granted by the Solerai\'s Radiance belt, fires when you are hit. Elemental Focus is a must: otherwise its weak ignite overrides yours.'), 45),
      ],
      gear: [
        G(WAND, 'Wand', T('Ashcaller', 'Ashcaller'), T('Pigi unikali lazdelė, KallTorak ją nešioja nuo Act 3.', 'A cheap unique wand, KallTorak uses it from Act 3 on.')),
        G(SHIELD, 'TowerShield', T('Armour, atsparumai', 'Armour, resistances')),
        G(RINGS, 'Ring', T('Blackflame (nuo 20 lygio) ir du su atsparumais', 'Blackflame (from level 20) and two with resistances')),
        G(BELT, 'Belt', T('Solerai\'s Radiance (nuo 45 lygio)', 'Solerai\'s Radiance (from level 45)'), T('Apakintus priešus ignite degina 80–100% greičiau.', 'Ignites on blinded enemies burn 80–100% faster.')),
      ],
      notes: T('Su Blackflame Fire Penetration nebereikia: tavo ignite jau daro chaos žalą. Todėl Despair naudingesnis už Elemental Weakness, o pastarasis lieka tik kurui.', 'With Blackflame you no longer need Fire Penetration, because your ignites deal chaos damage. That makes Despair better than Elemental Weakness, which stays only as fuel.'),
    },
    {
      fromLevel: 52, toLevel: 77, title: T('Fireflower ir pirmi žemėlapiai', 'Fireflower and the first maps'),
      skills: [
        S('Radiance', ['Searing Flame III', 'Swift Affliction II', 'Ignite III', 'Magnified Area II'], T('Penktam lizdui dėk Fire Mastery: vienas gem\'o lygis čia labai daug.', 'Put Fire Mastery into a fifth socket: one gem level is a lot here.')),
        S('Incinerate', ['Searing Flame III', 'Ignite III', 'Burgeon II', 'Considered Casting'], T('Vienas ilgas laikymas. Nepaleisk anksčiau laiko.', 'One long hold. Do not let go early.')),
        S('Elemental Weakness', ['Heightened Curse'], T('Tik kurui. Įdėk ir Unleash.', 'Only for fuel. Socket Unleash too.')),
        S('Blasphemy', ['Magnified Area II'], T('Įdėk į jį Despair. 60 Spirit.', 'Socket Despair into it. 60 Spirit.')),
        S('Withering Presence', ['Prolonged Duration II'], ''),
        S('Contagion', ['Magnified Area II'], ''),
        S('Blazing Glare', ['Elemental Focus', 'Magnified Area II', 'Cooldown Recovery II', 'Zenith II', 'Controlled Destruction'], ''),
      ],
      gear: [
        G(WAND, 'Wand', T('Ashcaller', 'Ashcaller')),
        G(SHIELD, 'TowerShield', T('Chernobog\'s Pillar', 'Chernobog\'s Pillar'), T('Block ir papildoma ugnies žala. KallTorak pataria jį pirkti pirmą.', 'Block and extra fire damage. KallTorak advises buying it first.')),
        G(AMULET, 'Amulet', T('Fireflower (nuo 52 lygio), kuo daugiau + Fire Skills', 'Fireflower (from level 52), as many + Fire Skills as you can'), T('Dėkis tik turėdamas 75% ugnies atsparumo ir gerą armour.', 'Wear it only with 75% fire resistance and good armour.')),
        G(ARMOUR, 'Body Armour:str,Boots:str', T('Armour, Life, „Armour also applies to Elemental Damage"', 'Armour, life, "Armour also applies to Elemental Damage"')),
      ],
      notes: T('Self Immolation medyje imamas tik po Flamekeeper ir One With Flame: kartu jie ignite tau sumažina daugiau nei 100%, tad jis nebedaro žalos. Anksčiau jo neimk – pats save padegsi.', 'Self Immolation on the tree comes only after Flamekeeper and One With Flame: together they cut ignites on you by more than 100%, so they do no damage. Do not take it earlier or you burn yourself.'),
    },
    {
      fromLevel: 78, toLevel: 100, title: T('Žemėlapiai: vaikštantis gaisras', 'Maps: the walking fire'),
      skills: [
        S('Radiance', ['Scouring Flame', 'Swift Affliction II', 'Fire Mastery', 'Ignite III', 'Eternal Flame II'], T('KallTorak rinkinys. Scouring Flame pakeičia Searing Flame, nes nemažina smūgio, nuo kurio priklauso padegimas. Eternal Flame II reikia, nes Blackflame labai trumpina ignite.', 'KallTorak\'s set. Scouring Flame replaces Searing Flame because it does not lower the hit that decides whether enemies catch fire. You need Eternal Flame II because Blackflame shortens ignites a lot.')),
        S('Incinerate', ['Searing Flame III', 'Ignite III', 'Burgeon II', 'Considered Casting', 'Fire Attunement'], T('Tik bosams. Scouring Flame čia netinka: žaidimas neleidžia jo dėti kartu su Searing Flame.', 'Only for bosses. Scouring Flame cannot go here: the game does not allow it together with Searing Flame.')),
        S('Elemental Weakness', ['Heightened Curse', 'Magnified Area II'], T('Kuras Incinerate. Įdėk ir Unleash.', 'Fuel for Incinerate. Socket Unleash too.')),
        S('Blasphemy', ['Heightened Curse', 'Magnified Area II'], T('Viduje Despair, jam dar tinka Ritualistic Curse. 60 Spirit.', 'Despair goes inside, and Ritualistic Curse works on it too. 60 Spirit.')),
        S('Withering Presence', ['Prolonged Duration II'], ''),
        S('Contagion', ['Magnified Area II', 'Swift Affliction II'], T('Dideliems būriams. Tinka ir Unleash.', 'For big packs. Unleash works here too.')),
        S('Blazing Glare', ['Elemental Focus', 'Magnified Area II', 'Cooldown Recovery II', 'Zenith II', 'Controlled Destruction'], ''),
      ],
      gear: [
        G(WAND, 'Wand', T('Ashcaller, vėliau Runeseeker\'s Call', 'Ashcaller, later Runeseeker\'s Call')),
        G(GRIEF, 'Helmet:dex', T('20 lygio Radiance, kuo didesnis Light Radius', 'Level 20 Radiance, as much Light Radius as possible'), T('Nuo 78 lygio: 18 lygio šalmą Perfect Flux pakelia iki 20.', 'From level 78: a Perfect Flux raises a level 18 helmet to 20.')),
        G(AMULET, 'Amulet', T('Fireflower +4 ar daugiau', 'Fireflower +4 or higher'), T('Instill: Chakra of Sight (Light Radius), vėliau Magnum Opus.', 'Instill: Chakra of Sight (Light Radius), later Magnum Opus.')),
        G(RINGS, 'Ring', T('Blackflame ir du su Light Radius, Fire Damage, Life', 'Blackflame and two with Light Radius, fire damage, life')),
        G(BELT, 'Belt', T('Solerai\'s Radiance su dviem Charm vietomis', 'Solerai\'s Radiance with two Charm slots')),
      ],
      notes: T('Gynybos viršūnė: Ruby Charm su „Also grants Guard" ir Magnum Opus, o kitas Charm vietas palik tuščias. Fireflower tau vis smogia, Charm vis suveikia, ir KallTorak beveik nuolat turi per 2000 Guard.', 'The top defence: a Ruby Charm with "Also grants Guard" plus Magnum Opus, with the other Charm slots left empty. Fireflower keeps hitting you, the Charm keeps triggering, and KallTorak has over 2,000 Guard almost all the time.'),
    },
  ],
};
