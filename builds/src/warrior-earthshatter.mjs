// Warrior: Earthshatter, Titan. Aftershocks set off the pillars' big explosion, extra fissures multiply it.
// Authoring file – `node tools/make-build.mjs` turns it into builds/warrior-earthshatter.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// `item` is the game item class (and armour kind) whose picture and base the app shows for the row.
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const MACE = T('Dvirankė kuoka', 'Two-handed mace');
const MACES = T('Dvi vienarankės kuokos', 'Two one-handed maces');
const RINGS = T('Žiedai', 'Rings');
const GLOVES = T('Pirštinės', 'Gloves');
const BOOTS = T('Batai', 'Boots');
const AMULET = T('Amuletas', 'Amulet');
const ARMOUR = T('Šarvai, šalmas', 'Body armour, helmet');

export default {
  id: 'warrior-earthshatter',
  name: 'Earthshatter – Titan',
  class: 'Warrior',
  ascendancy: 'Titan',
  checkedOn: '2026-12-20',
  revision: 1,
  style: 'boss',
  ratings: { boss: 5, clear: 4, safety: 4, ease: 4, budget: 4 },
  bossNote: T(
    'Vienas Earthshatter pastato kelis stulpus, o Aftershock juos susprogdina be jokio šūksnio. Carnarius sako, kad jau ketvirtą dieną su paprastomis kuokomis sunkiai rado bosą, kuris atlaikytų vieną tokį smūgį, o Palsteron įraše žemėlapio bosas krenta beveik iškart. Tai autorių žodžiai ir įrašai; tikslaus pinnacle boso laiko neradau.',
    'One Earthshatter raises several pillars and Aftershocks blow them up without any warcry. Carnarius says that on day four, with ordinary maces, he could hardly find a boss that survived one such hit, and in Palsteron\'s video a map boss drops almost at once. These are the authors\' own words and footage; I found no exact pinnacle boss time.',
  ),
  summary: T(
    'Daužai žemę, iš jos lenda stulpai ir patys sprogsta. Stiprus tampa tik tada, kai medis duoda fissures ir Aftershock, todėl kampanijoje žaidi su Shield Wall ir Sunder. Žemėlapiuose tai beveik vieno mygtuko build\'as.',
    'You hit the ground, pillars come up and explode on their own. It only gets strong once the tree gives fissures and Aftershocks, so in the campaign you play Shield Wall and Sunder. In maps it is close to a one-button build.',
  ),
  playstyle: [
    T('Iki 22 lygio: pirmas Rolling Slam smūgis, tada iškart Boneshatter. Antro Rolling Slam smūgio nelauk.', 'Before level 22: the first hit of Rolling Slam, then Boneshatter at once. Do not wait for the second Rolling Slam hit.'),
    T('22–40 lygis: Shield Wall, tada Shield Charge į sieną – ji sprogsta. Bosams 2–3 Earthshatter stulpai ir Infernal Cry.', 'Levels 22–40: Shield Wall, then Shield Charge into it and it explodes. For bosses, 2–3 Earthshatter pillars and Infernal Cry.'),
    T('Nuo 41 lygio: Sunder būriams, Earthshatter bosams.', 'From level 41: Sunder for packs, Earthshatter for bosses.'),
    T('Žemėlapiuose: tiesiog spausk Earthshatter, Aftershock padarys kitką.', 'In maps: just press Earthshatter and Aftershocks do the rest.'),
    T('Bosai: Armour Breaker, kol armour sulaužytas → Sunder → Seismic Cry → Earthshatter, kol nukris.', 'Bosses: Armour Breaker until the armour is broken → Sunder → Seismic Cry → Earthshatter until it drops.'),
    T('Taikyk truputį toliau nuo savęs, bet taip, kad stulpai išlįstų po pačiu bosu. Jei pelė visai prie kojų, stulpai kartais susidaro blogai.', 'Aim a little away from yourself, so that the pillars come up right under the boss. With the cursor at your feet the pillars sometimes form badly.'),
  ],
  weakPoints: [
    T('Be medžio taškų Earthshatter silpnas. Palsteron jo nesiūlo maždaug iki 60 lygio, Carnarius pereina apie 40.', 'Without its passives Earthshatter is weak. Palsteron does not suggest it before about level 60, Carnarius switches around 40.'),
    T('Prie sienų ir akmenų stulpai neišlenda. Trauk bosą į atvirą vietą.', 'Pillars do not appear next to walls and rocks. Pull the boss into the open.'),
    T('Pirmas smūgis silpnas, žala ateina su Aftershock po akimirkos. Judrus bosas gali spėti pabėgti.', 'The first hit is weak and the damage comes with the Aftershock a moment later. A mobile boss can walk out of it.'),
    T('GGG gali jį susilpninti. Keli streameriai to tikisi, bet pataisose iki 1.0.0c Hotfix 5 Earthshatter neminimas, o bug\'u GGG jo nevadina.', 'GGG may tone it down. Several streamers expect that, but patches up to 1.0.0c Hotfix 5 do not mention Earthshatter and GGG has not called it a bug.'),
    T('Forge Hammer senuose video atrodo stipriau nei dabar: jo Aftershock klaida ištaisyta 1.0.0b.', 'Forge Hammer looks stronger in older videos than it is now: its Aftershock bug was fixed in 1.0.0b.'),
    T('Mana: pasirūpink viena mana leech eilute ant žiedo ar pirštinių.', 'Mana: get one mana leech line on a ring or gloves.'),
  ],
  credits: [
    { who: 'Palsteron (Maxroll)', what: T('build\'o idėja, ascendancy tvarka, kaip veikia stulpai', 'the idea of the build, ascendancy order, how the pillars work'), url: 'https://maxroll.gg/poe2/build-guides/earthshatter-titan-build-guide' },
    { who: 'Palsteron', what: T('įrašas su bosu, kada verta pereiti', 'footage with a boss, when to switch'), url: 'https://www.youtube.com/watch?v=jQqzPKIVfio' },
    { who: 'Carnarius', what: T('Aftershock ir fissures skaičiavimai', 'Aftershock and fissure maths'), url: 'https://www.youtube.com/watch?v=0FuYiVneKEA' },
    { who: 'Carnarius (Mobalytics)', what: T('kampanija, skill\'ai ir pasyvai pagal etapus, bosų rotacija', 'campaign, skills and passives by stage, boss rotation'), url: 'https://mobalytics.gg/poe-2/builds/carnarius-behemoth-aftershock-armour-stacking-titan' },
    { who: 'Exile Desk', what: T('ką apie šį build\'ą sako kiti streameriai', 'what other streamers say about this build'), url: 'https://www.youtube.com/watch?v=n0n0yXWi7x0' },
    { who: 'Waypost', what: T('1.0.0b ir 1.0.0c pataisų sąrašas', 'list of 1.0.0b and 1.0.0c fixes'), url: 'https://waypost.gg/poe-2/patch-notes' },
  ],
  sourceNote: T(
    'Kryptis paimta iš Palsteron ir Carnarius. Pasyvų kelias ir skaičiai suskaičiuoti iš žaidimo duomenų, tekstai parašyti iš naujo, žaidime build\'as netikrintas. Su visu medžiu išeina apie 4 stulpai vienam smūgiui ir apie 160% Aftershock šanso. Jei visi sprogimai kliudo, 20 lygio gem\'as vienu paspaudimu duoda maždaug 3500% ginklo žalos be kitų priedų – tai viršutinė riba, ne tavo DPS. Weapon Set taškai sudėti į vieną eilę.',
    'The direction comes from Palsteron and Carnarius. The passive path and the numbers were computed from the game data, the texts were written from scratch, and the build has not been tested in game. With the full tree you get about 4 pillars per hit and about 160% Aftershock chance. If every explosion lands, a level 20 gem gives roughly 3500% of weapon damage per press before other bonuses – an upper limit, not your DPS. Weapon Set points are folded into one line.',
  ),

  // 1155 and 48006 are both called "Devastation": the first adds fissures, the second adds area damage.
  targets: [
    'Brutal', 'Smash', 'Split the Earth', 'Skullcrusher', '1155', 'Ruination', 'Impact Force', 'Behemoth',
    'Giants Bellow', 'Clawed Hammer', 'Splitting Ground', 'Tempered Defences', 'Made to Last', 'Heavy Armour',
    'Sturdy Metal', 'Relentless', 'Impact Area', '48006', 'Aftershocks', 'Polished Iron',
  ],
  ascendancyTargets: ['Earthbreaker', 'Crushing Impacts', 'Hulking Form'],
  ascendancySteps: [
    { node: 'Earthbreaker', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('35% šansas, kad slam paleis Aftershock. Tai pagrindinis žalos šaltinis.', '35% chance for a slam to cause an Aftershock. This is the main source of damage.') },
    { node: 'Crushing Impacts', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Bosai lengviau gauna Heavy Stun, o tada gauna 25% daugiau žalos.', 'Bosses are easier to Heavy Stun and then take 25% more damage.') },
    { node: 'Hulking Form', when: T('Du bandymai po kampanijos (4 taškai)', 'Two trials after the campaign (4 points)'),
      why: T('Maži pasyvai stipresni 50%: daugiau fissures, Aftershock ir armour. Pakeliui Colossal Capacity duoda vietos inventoriuje.', 'Small passives are 50% stronger: more fissures, Aftershocks and armour. Colossal Capacity on the way gives inventory space.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Strength. Dexterity ir Intelligence – tik tiek, kiek prašo support gem\'ai, kurių negali užsidėti.',
    'Take Strength on attribute points. Dexterity and Intelligence only as much as support gems you cannot equip ask for.',
  ),

  rewardChoices: {
    'a2-relic-altar': 1,
    'a3-venom-draught': 1,
    'a4-tribal-medicine': 0,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 1,
    'a4-goddess-of-justice': 0,
  },
  areaNotes: {
    G1_12: T('Nukauk The King in the Mists: +30 Spirit. Įsijunk Herald of Ash.', 'Kill The King in the Mists: +30 Spirit. Turn on Herald of Ash.'),
    G1_15: T('14 lygyje pjauk Perfect Strike. Su juo Act 1 bosas krenta daug greičiau.', 'At level 14 cut Perfect Strike. It makes the Act 1 boss much faster.'),
    G2_2: T('Balbala čia duoda Barya – su ja eik į Trial of the Sekhemas.', 'Balbala gives a Barya here. Use it for the Trial of the Sekhemas.'),
    G2_13: T('Pirmas ascendancy: Earthbreaker. 22 lygyje pjauk Shield Wall ir Earthshatter.', 'First ascendancy: Earthbreaker. At level 22 cut Shield Wall and Earthshatter.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo eisi į Trial of Chaos.', 'Xyclucian gives an Ultimatum. It opens the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Įjunk Scavenged Plating šalia Herald of Ash.', 'Ignagduk: +30 Spirit. Turn on Scavenged Plating next to Herald of Ash.'),
    G3_10: T('Antras ascendancy: Crushing Impacts.', 'Second ascendancy: Crushing Impacts.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: Rolling Slam ir Boneshatter', 'Act 1: Rolling Slam and Boneshatter'),
      skills: [
        S('Rolling Slam', ['Brink I', 'Rapid Attacks I'], T('Tik pirmas smūgis: jis paruošia priešus Boneshatter.', 'Only the first hit: it primes enemies for Boneshatter.')),
        S('Boneshatter', ['Impact Shockwave', 'Magnified Area I'], T('Spausk, kai virš priešo šviečia baltas ženklas.', 'Press it when the white mark glows above an enemy.')),
        S('Mace Strike', ['Rage I', 'Concentrated Area'], T('Paprasta ataka bosams.', 'The basic attack, for bosses.')),
        S('Infernal Cry', ['Tireless'], T('Prieš stiprų priešą ar bosą.', 'Before a strong enemy or a boss.'), 6),
        S('Herald of Ash', ['Magnified Area I'], T('Reikia 30 Spirit iš Freythorn.', 'Needs 30 Spirit from Freythorn.'), 11),
      ],
      gear: [
        G(MACE, 'Two Hand Mace', T('Didžiausia fizinė žala, kokią randi', 'The highest physical damage you can find'), T('Keisk kas kelis lygius, prekeiviai turi gerų.', 'Change it every few levels, vendors have good ones.')),
        G(T('Šarvai', 'Body armour'), 'Body Armour:str', T('Life ir atsparumai', 'Life and resistances')),
        G(BOOTS, 'Boots:str', T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Infernal Cry kainuoja nemažai manos, todėl saugok jį rimtesniems priešams.', 'Infernal Cry costs a fair bit of mana, so keep it for tougher enemies.'),
    },
    {
      fromLevel: 14, toLevel: 21, title: T('Act 2 pradžia: Perfect Strike bosams', 'Early Act 2: Perfect Strike for bosses'),
      skills: [
        S('Rolling Slam', ['Brink I', 'Rapid Attacks I'], T('Būriams, vienas smūgis.', 'For packs, one hit.')),
        S('Boneshatter', ['Impact Shockwave', 'Magnified Area I'], T('Iškart po Rolling Slam.', 'Right after Rolling Slam.')),
        S('Perfect Strike', ['Window of Opportunity I', 'Fire Attunement'], T('Bosams. Laikyk ir paleisk tiksliai, kai kuoka sužimba.', 'For bosses. Hold it and release exactly when the mace flashes.')),
        S('Infernal Cry', ['Tireless', 'Raging Cry'], T('Prieš Perfect Strike.', 'Before Perfect Strike.')),
        S('Herald of Ash', ['Magnified Area I'], ''),
      ],
      gear: [
        G(MACE, 'Two Hand Mace', T('Fizinė žala', 'Physical damage')),
        G(RINGS, 'Ring', T('Fizinė žala atakoms, atsparumai', 'Physical damage to attacks, resistances')),
        G(ARMOUR, 'Body Armour:str,Helmet:str', T('Armour, Life, atsparumai', 'Armour, life, resistances')),
      ],
      notes: T('Pasidėk skydą su daug armour ir du Uncut Skill Gem: prireiks 22 lygyje.', 'Put aside a shield with a lot of armour and two Uncut Skill Gems: you need them at level 22.'),
    },
    {
      fromLevel: 22, toLevel: 40, title: T('Act 2–3: Shield Wall, kol medis auga', 'Act 2–3: Shield Wall while the tree grows'),
      skills: [
        S('Shield Wall', ['Rapid Attacks I', 'Brutality I', 'Magnified Area I'], T('Būriams. Žala ateina iš skydo armour.', 'For packs. The damage comes from the armour on your shield.')),
        S('Shield Charge', ['Rapid Attacks I', 'Rage I'], T('Įbėk į sieną, ji iškart sprogsta. Kartu ir judėjimas.', 'Run into the wall and it explodes at once. Also your movement.')),
        S('Infernal Cry', ['Raging Cry', 'Tireless'], T('Susprogdina visas sienas ir stulpus šalia.', 'Blows up all walls and pillars nearby.')),
        S('Earthshatter', ['Aftershock I', 'Upheaval', 'Brutality I'], T('Bosams. Upheaval prideda antrą fissure: kol medis jų neduoda, tai apie +28% žalos.', 'For bosses. Upheaval adds a second fissure: while the tree gives none, that is about +28% damage.')),
        S('Armour Breaker', ['Armour Demolisher I', 'Rapid Attacks I'], T('Bosams: 1–2 smūgiai prieš viską kitą.', 'For bosses: 1–2 hits before everything else.')),
        S('Leap Slam', ['Rapid Attacks I'], T('Šuolis irgi susprogdina sieną.', 'The jump also shatters the wall.')),
        S('Herald of Ash', ['Magnified Area I'], ''),
      ],
      gear: [
        G(T('Skydas', 'Shield'), 'TowerShield', T('Kuo daugiau armour', 'As much armour as possible'), T('Reikalingas tik iki 40 lygio.', 'Only needed until level 40.')),
        G(T('Vienarankė kuoka', 'One-handed mace'), 'One Hand Mace', T('Fizinė žala, Attack Speed', 'Physical damage, Attack Speed')),
        G(GLOVES, 'Gloves:str', T('Attack Speed, mana leech, Life', 'Attack Speed, mana leech, life')),
        G(BOOTS, 'Boots:str', T('15%+ Movement Speed', '15%+ Movement Speed')),
      ],
      notes: T('Medyje jau renkiesi slam taškus, jie Shield Wall beveik nepadeda. Jei žalos trūksta, pasikeisk skydą į geresnį.', 'On the tree you are already taking slam points, which barely help Shield Wall. If you lack damage, get a better shield.'),
    },
    {
      fromLevel: 41, toLevel: 65, title: T('Act 4–6: Sunder būriams, Earthshatter bosams', 'Act 4–6: Sunder for packs, Earthshatter for bosses'),
      skills: [
        S('Sunder', ['Aftershock II', 'Rage II', 'Rapid Attacks II'], T('Būriams. Bosui – vienas smūgis, kai jo armour jau sulaužytas.', 'For packs. On a boss, one hit once its armour is broken.')),
        S('Earthshatter', ['Aftershock II', 'Brutality II', 'Heavy Swing', 'Rapid Attacks II'], T('Bosams ir kietiems Rare. Medis jau duoda fissures, todėl Upheaval dabar tik mažintų žalą.', 'For bosses and tough rares. The tree now gives fissures, so Upheaval would only lower your damage.')),
        S('Seismic Cry', ['Raging Cry', 'Tireless', 'Cooldown Recovery I'], T('Kitiems slam\'ams duoda papildomą Aftershock, jei priešas Heavy Stun.', 'Gives your next slams another Aftershock if an enemy is Heavy Stunned.')),
        S('Armour Breaker', ['Armour Demolisher II', 'Rapid Attacks II'], T('Bosų kovos pradžia.', 'The start of a boss fight.')),
        S('Hammer of the Gods', ['Heavy Swing', 'Brutality II', 'Aftershock I'], T('Neprivalomas. Kai bosas gauna Heavy Stun, surenki Glory ir numeti kūjį.', 'Optional. When the boss is Heavy Stunned you gain Glory and can drop the hammer.'), 52),
        S('Leap Slam', ['Rapid Attacks II', 'Rage II'], T('Judėjimas.', 'Movement.')),
        S('Herald of Ash', ['Magnified Area II'], ''),
        S('Scavenged Plating', ['Prolonged Duration II'], T('Sulaužyti priešų šarvai virsta tavo armour.', 'Broken enemy armour turns into your own armour.')),
      ],
      gear: [
        G(MACES, 'One Hand Mace', T('Fizinė žala, Attack Speed, + melee skill lygiai', 'Physical damage, Attack Speed, + melee skill levels'), T('Earthshatter su dviem kuokomis pagal aprašymą duoda šiek tiek daugiau nei su viena dviranke. Jei turi gerą dvirankę, pasilik ją.', 'By its text Earthshatter gains slightly more from two one-handed maces than from one two-hander. If you have a good two-hander, keep it.')),
        G(GLOVES, 'Gloves:str', T('Attack Speed, leech, Life', 'Attack Speed, leech, life')),
        G(AMULET, 'Amulet', T('+ melee skill lygiai, Life', '+ melee skill levels, life')),
        G(ARMOUR, 'Body Armour:str,Helmet:str', T('Armour, Life, artėk prie 75% atsparumų', 'Armour, life, get close to 75% resistances')),
      ],
      notes: T('Blighted Crypt (Act 5) duoda dar +40 Spirit: pakaks trečiam įjungtam skill\'ui, pavyzdžiui, Time of Need.', 'Blighted Crypt (Act 5) gives another +40 Spirit: enough for a third active buff, for example Time of Need.'),
    },
    {
      fromLevel: 66, toLevel: 100, title: T('Žemėlapiai: vienas mygtukas', 'Maps: one button'),
      skills: [
        S('Earthshatter', ['Aftershock II', 'Brutality II', 'Heavy Swing', 'Rapid Attacks II', 'Magnified Area II'], T('Su mažiau lizdų išmesk Magnified Area II. Palsteron čia deda Armour Explosion, bet jam reikia dviejų unikalių daiktų, kurie laužo armour. Be jų Brutality II pagal skaičius duoda daugiau.', 'With fewer sockets drop Magnified Area II. Palsteron uses Armour Explosion here, but it needs two unique items that break armour. Without them Brutality II gives more by the numbers.')),
        S('Seismic Cry', ['Echoing Cry', 'Raging Cry', 'Tireless', 'Cooldown Recovery II'], T('Su Echoing Cry prieš kiekvieną šūksnį reikia truputį nubėgti.', 'With Echoing Cry you have to travel a bit before each warcry.')),
        S('Sunder', ['Aftershock II', 'Rage III', 'Rapid Attacks II', 'Magnified Area II'], T('Bosui vieną kartą, kai armour sulaužytas. Jei nori greitesnio valymo, naudok ir būriams.', 'On a boss once, when its armour is broken. If you want faster clear, use it on packs too.')),
        S('Armour Breaker', ['Armour Demolisher II', 'Rapid Attacks II', 'Rage III'], T('Bosams ir labai kietiems Rare.', 'For bosses and very tough rares.')),
        S('Leap Slam', ['Rapid Attacks II', 'Holy Descent', 'Rage III'], T('Judėjimas.', 'Movement.')),
        S('Herald of Ash', ['Magnified Area II', 'Fire Attunement'], T('30 Spirit.', '30 Spirit.')),
        S('Scavenged Plating', ['Prolonged Duration II'], T('30 Spirit.', '30 Spirit.')),
        S('Time of Need', [], T('30 Spirit. Gydo ir nuima prakeiksmus.', '30 Spirit. Heals and removes curses.')),
      ],
      gear: [
        G(MACES, 'One Hand Mace', T('Fizinė žala, Attack Speed, + melee skill lygiai', 'Physical damage, Attack Speed, + melee skill levels'), T('Geriausia eilutė – šansas sukurti papildomą fissure. Pradžiai pigiai tinka unikali Sadist\'s Mercy.', 'The best line is the chance to create an additional fissure. The unique Sadist\'s Mercy is a cheap start.')),
        G(AMULET, 'Amulet', T('+ melee skill lygiai, Life, Strength', '+ melee skill levels, life, Strength')),
        G(GLOVES, 'Gloves:str', T('Attack Speed, + melee skill lygiai, Life', 'Attack Speed, + melee skill levels, life')),
        G(ARMOUR, 'Body Armour:str,Helmet:str', T('Armour, Life, „Armour also applies to Elemental Damage"', 'Armour, life, "Armour also applies to Elemental Damage"')),
        G(RINGS, 'Ring', T('Viena mana leech ir viena life leech eilutė, atsparumai', 'One mana leech and one life leech line, resistances')),
      ],
      notes: T('75% atsparumai prieš pirmą žemėlapį. Brangus tobulinimas: lineage gem\'as Kaom\'s Madness (3 papildomos fissures) geras būriams, o bosams Palsteron renkasi Vorana\'s Siege.', '75% resistances before your first map. An expensive upgrade: the lineage gem Kaom\'s Madness (3 extra fissures) is good for packs, while for bosses Palsteron picks Vorana\'s Siege.'),
    },
  ],
};
