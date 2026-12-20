// Mercenary: Permafrost Bolts freeze, Fragmentation Rounds consume the freeze three times on a boss. Witchhunter.
// Authoring file – `node tools/make-build.mjs` turns it into builds/mercenary-permafrag.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// `item` is the game item class (and armour kind) whose picture and base the app shows for the row.
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const CROSSBOW = T('Arbaletas', 'Crossbow');
const RINGS = T('Žiedai', 'Rings');
const GLOVES = T('Pirštinės', 'Gloves');
const BOOTS = T('Batai', 'Boots');
const AMULET = T('Amuletas', 'Amulet');
const HELMET = T('Šalmas', 'Helmet');
const CHEST = T('Šarvai', 'Body armour');

export default {
  id: 'mercenary-permafrag',
  name: 'Permafrost + Fragmentation – Witchhunter',
  class: 'Mercenary',
  ascendancy: 'Witchhunter',
  checkedOn: '2026-12-20',
  revision: 1,
  style: 'boss',
  ratings: { boss: 4, clear: 3, safety: 3, ease: 3, budget: 4 },
  bossNote: T(
    'Sušaldai bosą ir iššauni Fragmentation Rounds iš arti. Nuo 1.0 vieną boso freeze galima susprogdinti tris kartus. Dang Yo! savo įraše nukauna pinnacle bosus labai greitai ir sako, kad su gera įranga pakanka vieno freeze. Jis tai rodo su Standard lygos veikėju, tad naujoje lygoje iš pradžių bus lėčiau.',
    'You freeze the boss and fire Fragmentation Rounds from close range. Since 1.0 one freeze on a boss can be blown up three times. Dang Yo! kills pinnacle bosses very quickly in his video and says one freeze is enough with good gear. He shows it on a Standard league character, so in the new league it will be slower at first.',
  ),
  summary: T(
    'Vienas šovinys šaldo, kitas sprogdina sušaldytus. Abu skill\'us turi nuo 1 lygio, todėl kampanijoje nieko keisti nereikia. Stiprus prieš bosus, atviruose žemėlapiuose būrius valo vidutiniškai.',
    'One bolt freezes, the other blows up what is frozen. You have both skills from level 1, so nothing changes during the campaign. Strong on bosses, average clear in open maps.',
  ),
  playstyle: [
    T('Būriai: Permafrost Bolts. Jei kas liko sušalęs, pribaik su Fragmentation Rounds.', 'Packs: Permafrost Bolts. If something is left frozen, finish it with Fragmentation Rounds.'),
    T('Bosai: Explosive Grenade dar prieš kovą → Freezing Mark → Permafrost Bolts, kol sušals → iškart 3 šūviai su Fragmentation Rounds.', 'Bosses: Explosive Grenade before the fight → Freezing Mark → Permafrost Bolts until it freezes → 3 shots of Fragmentation Rounds at once.'),
    T('Šauk prisiartinęs: tada visos skeveldros kliudo tą patį taikinį.', 'Shoot from close range: then all fragments hit the same target.'),
    T('Po freeze bosas kurį laiką šąla sunkiau. Tuo metu mėtyk Explosive Grenade ir Gas Grenade.', 'After a freeze the boss is harder to freeze for a while. Throw Explosive Grenade and Gas Grenade in the meantime.'),
    T('Šaudydamas judėk į šonus: medyje yra taškų, kurie stiprina atakas judant.', 'Step sideways while shooting: the tree has points that boost attacks while moving.'),
    T('Užrakink arbaletą abiem Weapon Set (dešinys klavišas ant set\'o numerio) ir priskirk šovinius skirtingiems set\'ams – nereikės rankiniu būdu perkrauti.', 'Lock the crossbow to both weapon sets (right-click the set number) and assign the ammo to different sets, so you do not have to reload by hand.'),
  ],
  weakPoints: [
    T('Be freeze žalos mažai. Ritual bosas Bodach pirmoje fazėje nešąla, su juo bus sunku.', 'Little damage without a freeze. The Ritual boss Bodach cannot be frozen in his first phase, so he is a hard fight.'),
    T('Gynyba silpna, kol neturi Sorcery Ward (po kampanijos).', 'Weak defence until you get Sorcery Ward (after the campaign).'),
    T('Reikia būti arti, o tai pavojinga, jei bosas spėja atsigauti.', 'You have to stand close, which is dangerous when the boss recovers.'),
    T('Greiti arbaletų šoviniai suryja daug manos. GGG žadėjo sumažinti kainą, bet patikros metu tai dar nebuvo įdiegta.', 'Fast crossbow ammo eats a lot of mana. GGG promised a lower cost, but at the time of checking it was not live yet.'),
    T('Pirmomis dienomis Fragmentation Rounds sprogdavo daugiau kartų nei turėjo. Tai ištaisyta 1.0.0b, todėl netikėk senesniais įrašais.', 'In the first days Fragmentation Rounds exploded more often than it should. That was fixed in 1.0.0b, so do not trust older videos.'),
  ],
  credits: [
    { who: 'Dang Yo!', what: T('endgame versija, Gas Grenade armour laužymas, bosų įrašai', 'endgame version, breaking armour with Gas Grenade, boss footage'), url: 'https://www.youtube.com/watch?v=bJ6bxgC70D0' },
    { who: 'aer0 (Maxroll)', what: T('rotacija, Weapon Set triukas, ascendancy tvarka', 'rotation, weapon set trick, ascendancy order'), url: 'https://maxroll.gg/poe2/build-guides/permafrost-bolt-witchhunter-build-guide' },
    { who: 'Pohx', what: T('1.0 pakeitimai, pasyvų kryptis, Bodach', '1.0 changes, direction of the passives, Bodach'), url: 'https://mobalytics.gg/poe-2/builds/pohx-shatter-tactician' },
    { who: 'p4wnyhof', what: T('trys sprogimai iš vieno freeze kampanijoje', 'three explosions from one freeze in the campaign'), url: 'https://mobalytics.gg/poe-2/profile/p4wnyhof/builds/1-0-crossbow-merc-is-nuts' },
    { who: 'Waypost', what: T('1.0.0b ir 1.0.0c pataisų sąrašas', 'list of 1.0.0b and 1.0.0c fixes'), url: 'https://waypost.gg/poe-2/patch-notes' },
    { who: 'PoExile', what: T('GGG paskelbtų pakeitimų santrauka', 'summary of the changes GGG announced'), url: 'https://poexile.com/news/2026-12-16-official-what-we-are-working-on/' },
  ],
  sourceNote: T(
    'Kryptis paimta iš Dang Yo!, aer0 ir Pohx. Pasyvų kelias ir skaičiai suskaičiuoti iš žaidimo duomenų, tekstai parašyti iš naujo, žaidime build\'as netikrintas. 20 lygio Fragmentation Rounds sprogimas daro 1429% ginklo žalos, tad trys iš vieno boso freeze – apie 4300%, o su Rhythm of Ice keturi – apie 5700% (be support\'ų ir boso atsparumų). Weapon Set taškai sudėti į vieną eilę.',
    'The direction comes from Dang Yo!, aer0 and Pohx. The passive path and the numbers were computed from the game data, the texts were written from scratch, and the build has not been tested in game. A level 20 Fragmentation Rounds explosion deals 1429% of weapon damage, so three from one boss freeze is about 4300%, and four with Rhythm of Ice about 5700% (before supports and boss resistances). Weapon Set points are folded into one line.',
  ),

  targets: [
    'Overwhelm', 'Reusable Ammunition', 'Full Salvo', 'Forces of Nature', 'Crystal Elixir', 'Spray and Pray',
    'Efficient Loading', 'Giantslayer', 'Stand and Deliver', 'Specialised Shots', 'Beastial Skin', 'Enhanced Reflexes',
    'Emboldened Avatar', 'Lockdown', 'Fearful Paralysis', 'Prolonged Assault',
  ],
  ascendancyTargets: ['Pitiless Killer', 'Judge, Jury, and Executioner', 'Obsessive Rituals', 'Ceremonial Ablution'],
  ascendancySteps: [
    { node: 'Pitiless Killer', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Culling Strike: priešas su mažai gyvybių miršta iškart.', 'Culling Strike: an enemy with little life left dies at once.') },
    { node: 'Judge, Jury, and Executioner', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Pirmas smūgis nuima dalį priešo gyvybių. Kartu su Culling Strike bosas trumpėja iš abiejų galų.', 'Your first hit removes part of the enemy\'s life. With Culling Strike the boss gets shorter from both ends.') },
    { node: 'Obsessive Rituals', when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Duoda Sorcery Ward – skydą nuo elementinės žalos. Jo dydis priklauso nuo tavo Evasion ir Armour, riba 5000.', 'Gives Sorcery Ward, a barrier against elemental damage. Its size depends on your Evasion and Armour, up to 5000.') },
    { node: 'Ceremonial Ablution', when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Sorcery Ward ima saugoti ir nuo fizinės bei chaos žalos.', 'Sorcery Ward now also protects from physical and chaos damage.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Dexterity ir Strength tiek, kiek prašo arbaletas. Daug support\'ų čia mėlyni, todėl nemažai reikės ir Intelligence.',
    'On attribute points take as much Dexterity and Strength as your crossbow asks for. Many supports here are blue, so you need a fair amount of Intelligence too.',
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
    G1_12: T('Nukauk The King in the Mists: +30 Spirit. Įsijunk Herald of Ice.', 'Kill The King in the Mists: +30 Spirit. Turn on Herald of Ice.'),
    G2_2: T('Balbala čia duoda Barya – su ja eik į Trial of the Sekhemas.', 'Balbala gives a Barya here. Use it for the Trial of the Sekhemas.'),
    G2_13: T('Pirmas ascendancy: Pitiless Killer. 22 lygyje pjauk Freezing Mark.', 'First ascendancy: Pitiless Killer. At level 22 cut Freezing Mark.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo eisi į Trial of Chaos.', 'Xyclucian gives an Ultimatum. It opens the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Įjunk Wind Dancer.', 'Ignagduk: +30 Spirit. Turn on Wind Dancer.'),
    G3_10: T('Antras ascendancy: Judge, Jury, and Executioner.', 'Second ascendancy: Judge, Jury, and Executioner.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: sušaldyk ir susprogdink', 'Act 1: freeze and blow up'),
      skills: [
        S('Permafrost Bolts', ['Ice Bite I', 'Double Barrel I'], T('Šaldo. Jais šaudai didžiąją laiko dalį.', 'Freezes. This is what you shoot most of the time.')),
        S('Fragmentation Rounds', ['Rapid Attacks I', 'Concentrated Area'], T('Tik į sušalusius. Rapid Attacks padeda spėti iššauti tris kartus.', 'Only at frozen enemies. Rapid Attacks helps you fit in three shots.')),
        S('Explosive Grenade', ['Magnified Area I', 'Fire Attunement'], T('Kieti priešai ir bosai: numesk prieš kovą.', 'Tough enemies and bosses: drop it before the fight.')),
        S('Frost Bomb', [], T('Bosams: mažina atsparumą šalčiui.', 'For bosses: lowers their cold resistance.')),
        S('Herald of Ice', ['Magnified Area I'], T('Reikia 30 Spirit iš Freythorn.', 'Needs 30 Spirit from Freythorn.'), 11),
      ],
      gear: [
        G(CROSSBOW, 'Crossbow', T('Fizinė arba šalčio žala', 'Physical or cold damage'), T('Nuo jo priklauso viskas. Keisk kas 5–10 lygių.', 'Everything depends on it. Change it every 5–10 levels.')),
        G(CHEST, 'Body Armour:dex', T('Evasion, Life, atsparumai', 'Evasion, life, resistances')),
        G(BOOTS, 'Boots:dex', T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Vieną freeze ant paprasto priešo gali susprogdinti kartą, ant Rare – du, ant boso – tris kartus.', 'One freeze can be blown up once on a normal enemy, twice on a rare and three times on a boss.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: Freezing Mark bosams', 'Act 2: Freezing Mark for bosses'),
      skills: [
        S('Permafrost Bolts', ['Ice Bite I', 'Elemental Armament II', 'Double Barrel I'], T('1 set.', 'Set 1.')),
        S('Fragmentation Rounds', ['Elemental Armament II', 'Concentrated Area', 'Rapid Attacks I'], T('2 set.', 'Set 2.')),
        S('Freezing Mark', ['Prolonged Duration I'], T('Bosas šąla greičiau, o tu gauni papildomos šalčio žalos.', 'The boss freezes faster and you gain extra cold damage.'), 22),
        S('Explosive Grenade', ['Elemental Armament II', 'Magnified Area I'], T('Kol bosas nešąla.', 'While the boss cannot be frozen.')),
        S('Gas Grenade', ['Corrosion'], T('Nuodai laužo boso armour.', 'The poison breaks the boss\'s armour.')),
        S('Herald of Ice', ['Magnified Area I', 'Cold Attunement'], ''),
      ],
      gear: [
        G(CROSSBOW, 'Crossbow', T('Fizinė žala; gerai, jei įdeda papildomą šovinį', 'Physical damage; good if it loads an additional bolt')),
        G(RINGS, 'Ring', T('Šalčio ar fizinė žala atakoms, atsparumai', 'Cold or physical damage to attacks, resistances')),
        G(CHEST, 'Body Armour:dex', T('Evasion, Life', 'Evasion, life')),
      ],
      notes: T('Trial of the Sekhemas: Pitiless Killer.', 'Trial of the Sekhemas: Pitiless Killer.'),
    },
    {
      fromLevel: 31, toLevel: 45, title: T('Act 3: daugiau žalos iš vieno freeze', 'Act 3: more from one freeze'),
      skills: [
        S('Permafrost Bolts', ['Ice Bite II', 'Elemental Armament II', 'Freeze'], T('Jei bosas šąla per lėtai, Freeze palik visada.', 'If bosses freeze too slowly, always keep Freeze.')),
        S('Fragmentation Rounds', ['Elemental Armament II', 'Elemental Focus', 'Concentrated Area'], T('Sprogimas visas virsta šalčio žala, todėl tinka abu Elemental gem\'ai.', 'The whole explosion is cold damage, so both Elemental gems work.')),
        S('Freezing Mark', ['Eternal Mark', 'Prolonged Duration I'], T('Su Eternal Mark išlieka antram freeze.', 'With Eternal Mark it stays for a second freeze.')),
        S('Gas Grenade', ['Corrosion', 'Brittle Armour'], T('Sulaužytas armour dabar stiprina ir šalčio žalą.', 'Broken armour now boosts cold damage too.')),
        S('Explosive Grenade', ['Elemental Armament II', 'Magnified Area II'], ''),
        S('Herald of Ice', ['Magnified Area II', 'Cold Attunement'], ''),
        S('Wind Dancer', [], T('Po antro +30 Spirit.', 'After the second +30 Spirit.'), 36),
      ],
      gear: [
        G(CROSSBOW, 'Crossbow', T('Fizinė žala, + projectile skill lygiai', 'Physical damage, + projectile skill levels')),
        G(GLOVES, 'Gloves:dex', T('Mana leech, šalčio žala, Life', 'Mana leech, cold damage, life')),
        G(HELMET, 'Helmet:dex', T('Evasion, atsparumai', 'Evasion, resistances')),
        G(BOOTS, 'Boots:dex', T('20%+ Movement Speed', '20%+ Movement Speed')),
      ],
      notes: T('Trial of Chaos: Judge, Jury, and Executioner.', 'Trial of Chaos: Judge, Jury, and Executioner.'),
    },
    {
      fromLevel: 46, toLevel: 65, title: T('Act 4–6: pigūs unikalūs daiktai', 'Act 4–6: cheap unique items'),
      skills: [
        S('Permafrost Bolts', ['Ice Bite II', 'Elemental Armament II', 'Freeze', 'Rapid Attacks II'], T('1 set.', 'Set 1.')),
        S('Fragmentation Rounds', ['Elemental Armament II', 'Elemental Focus', 'Concentrated Area', 'Close Combat I'], T('2 set. Close Combat veikia tik iš arti.', 'Set 2. Close Combat only works from close range.')),
        S('Freezing Mark', ['Eternal Mark', 'Prolonged Duration II'], ''),
        S('Gas Grenade', ['Corrosion', 'Brittle Armour'], T('Bosų pradžioje.', 'At the start of a boss fight.')),
        S('Explosive Grenade', ['Elemental Armament II', 'Magnified Area II', 'Elemental Focus'], ''),
        S('Herald of Ice', ['Magnified Area II', 'Elemental Focus'], T('Tik 1 set.', 'Set 1 only.')),
        S('Shard Scavenger', ['Prolonged Duration II'], T('Tik 2 set. Po freeze sprogimo iškart perkrauna arbaletą.', 'Set 2 only. Reloads your crossbow at once after you blow up a freeze.')),
        S('Wind Dancer', [], T('Abiejuose set\'uose.', 'In both sets.')),
      ],
      gear: [
        G(CROSSBOW, 'Crossbow', T('Kuo didesnė fizinė žala, + projectile skill lygiai', 'As much physical damage as possible, + projectile skill levels')),
        G(HELMET, 'Helmet:dex', T('Heatshiver arba Evasion ir Life', 'Heatshiver, or evasion and life'), T('Dang Yo! rekomenduoja Heatshiver, patikros metu jis buvo labai pigus.', 'Dang Yo! recommends Heatshiver, and it was very cheap at the time of checking.')),
        G(AMULET, 'Amulet', T('The Pandemonius (nuo 52 lygio)', 'The Pandemonius (from level 52)'), T('Prieš sušalusius priešus apverčia jų atsparumą šalčiui. Prisižiūrėk atributus.', 'Inverts the cold resistance of frozen enemies. Watch your attributes.')),
        G(RINGS, 'Ring', T('Atributai, atsparumai, mana leech', 'Attributes, resistances, mana leech')),
      ],
      notes: T('Herald of Ice ir Shard Scavenger laikyk skirtinguose set\'uose: taip abu telpa į tuos pačius 30 Spirit.', 'Keep Herald of Ice and Shard Scavenger in different sets: that way both fit into the same 30 Spirit.'),
    },
    {
      fromLevel: 66, toLevel: 100, title: T('Žemėlapiai: Sorcery Ward', 'Maps: Sorcery Ward'),
      skills: [
        S('Permafrost Bolts', ['Ice Bite II', 'Elemental Armament II', 'Rapid Attacks II', 'Ricochet II', 'Freeze'], T('1 set. Ricochet labiausiai padeda siauruose žemėlapiuose.', 'Set 1. Ricochet helps most in narrow maps.')),
        S('Fragmentation Rounds', ['Elemental Armament II', 'Elemental Focus', 'Concentrated Area', 'Close Combat II', 'Cold Attunement'], T('2 set. Rageforged II verta dėti tik tada, kai turi Eternal Rage.', 'Set 2. Rageforged II is only worth it once you have Eternal Rage.')),
        S('Freezing Mark', ['Eternal Mark', 'Charged Mark', 'Prolonged Duration II'], T('Charged Mark dar ir palieka Shocked Ground po bosu.', 'Charged Mark also leaves Shocked Ground under the boss.')),
        S('Gas Grenade', ['Corrosion', 'Brittle Armour'], ''),
        S('Explosive Grenade', ['Elemental Armament II', 'Magnified Area II', 'Elemental Focus'], ''),
        S('Herald of Ice', ['Magnified Area II', 'Elemental Focus', 'Elemental Armament II'], T('1 set.', 'Set 1.')),
        S('Overwhelming Presence', [], T('1 set. Priešai lengviau šąla.', 'Set 1. Enemies freeze more easily.')),
        S('Shard Scavenger', ['Prolonged Duration II'], T('2 set.', 'Set 2.')),
        S('Wind Dancer', [], T('Abiejuose set\'uose.', 'In both sets.')),
      ],
      gear: [
        G(CROSSBOW, 'Crossbow', T('Fizinė žala, + projectile skill lygiai, Attack Speed', 'Physical damage, + projectile skill levels, Attack Speed')),
        G(AMULET, 'Amulet', T('The Pandemonius su Rhythm of Ice', 'The Pandemonius with Rhythm of Ice'), T('Rhythm of Ice uždedi pats per Delirium. Bosui tai ketvirtas sprogimas iš to paties freeze.', 'You add Rhythm of Ice yourself through Delirium. On a boss it means a fourth explosion from the same freeze.')),
        G(CHEST, 'Body Armour:dex', T('Evasion, Life, Deflection', 'Evasion, life, Deflection'), T('Evasion didina Sorcery Ward. Vėliau siek Hyrri\'s Ire.', 'Evasion makes Sorcery Ward bigger. Later aim for Hyrri\'s Ire.')),
        G(BOOTS, 'Boots:dex', T('Movement Speed, Evasion, atsparumai', 'Movement Speed, evasion, resistances')),
        G(RINGS, 'Ring', T('Šalčio ar fizinė žala, atributai, mana leech', 'Cold or physical damage, attributes, mana leech')),
      ],
      notes: T('75% atsparumai prieš pirmą žemėlapį. Iš viso reikia 90 Spirit – tiek duoda kampanija.', '75% resistances before your first map. You need 90 Spirit in total, and the campaign gives that much.'),
    },
  ],
};
