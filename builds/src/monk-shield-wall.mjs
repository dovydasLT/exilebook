// Monk: Martial Artist with a mace and shield. Hollow Form images raise Shield Walls, a slam shatters them.
// Authoring file – `node tools/make-build.mjs` turns it into builds/monk-shield-wall.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const STAFF = T('Quarterstaff', 'Quarterstaff');
const MACE = T('Buožė ir skydas', 'Mace and shield');
const RINGS = T('Žiedai', 'Rings');
const GLOVES = T('Pirštinės', 'Gloves');
const ARMOUR = T('Šalmas, šarvai, batai', 'Helmet, body armour, boots');

export default {
  id: 'monk-shield-wall',
  name: 'Hollow Form Shield Wall – Martial Artist',
  class: 'Monk',
  ascendancy: 'Martial Artist',
  checkedOn: '2026-12-20',
  revision: 2,
  style: 'safe',
  ratings: { boss: 4, clear: 3, safety: 5, ease: 3, budget: 5 },
  bossNote: T(
    'Hollow Form atvaizdai aplink bosą pastato kelias sienas, o tavo smūgis jas visas susprogdina iškart. Everseen rašo hardcore lygoje įveikęs užduoties Arbiter of Divinity vos su +3 buože ir 743 Armour skydu. Jo personažas 1.0 hardcore lygoje jau 97 lygio. Tarp stiprybių jis mini ir galimybę nuimti vienu smūgiu, bet nužudymo laiko ar įrašo neduoda.',
    'Hollow Form images raise several walls around the boss and your slam shatters them all at once. Everseen writes that he beat the quest Arbiter of Divinity in a hardcore league with only a +3 mace and a 743 Armour shield. His character in the 1.0 hardcore league is already level 97. He lists one-shot potential among the strengths, but gives no kill time or footage for it.',
  ),
  summary: T(
    'Monk su buože ir skydu: atvaizdai stato sienas, tu jas sudaužai, ir jos sprogsta. Žala ateina iš skydo Armour, todėl geras skydas svarbiau už ginklą. Labai tvirtas ir pigus, bet žemėlapiuose lėtesnis už kitus.',
    'A Monk with a mace and shield: your images raise walls, you smash them and they explode. The damage comes from the Armour on your shield, so a good shield matters more than the weapon. Very sturdy and cheap, but slower in maps than most.',
  ),
  playstyle: [
    T('Iki Act 4 žaisk su quarterstaff: Frozen Locus būriams, Falling Thunder bosams.', 'Play with a quarterstaff until Act 4: Frozen Locus for packs, Falling Thunder for bosses.'),
    T('Po perėjimo: trumpai palaikyk Hollow Form, kol atvaizdai pastatys sienas.', 'After the swap: hold Hollow Form briefly until the images have raised walls.'),
    T('Tada Volcanic Fissure. Smūgis sudaužo visas sienas iškart, o tavo paties sudaužyta siena daro dvigubą žalą.', 'Then Volcanic Fissure. The slam shatters every wall at once, and a wall you break yourself deals double damage.'),
    T('Nelaikyk Hollow Form be perstojo: kol jis veikia, Power Charges negauni.', 'Do not hold Hollow Form all the time: you gain no Power Charges while it runs.'),
    T('Bosai: Rend dėl papildomos Lightning žalos, tada ratu sienos ir Volcanic Fissure.', 'Bosses: Rend for extra Lightning damage, then walls and Volcanic Fissure in a loop.'),
    T('Sienos stabdo ir šūvius. Pavojuje statyk jas tarp savęs ir priešo.', 'The walls also stop projectiles. In danger, put them between you and the enemy.'),
  ],
  weakPoints: [
    T('Žemėlapius valo lėčiau nei dauguma, tai pripažįsta ir autorius.', 'Clears maps slower than most builds. The author says so himself.'),
    T('Maždaug 33 lygyje reikia perdėlioti pasyvus. Turėk 30–40 tūkst. Gold.', 'Around level 33 you have to respec. Have 30–40k Gold ready.'),
    T('Buožei, skydui ir gem\'ams reikia Strength, kurio Monk neturi. Rink jį iš žiedų ir runų.', 'The mace, the shield and the gems want Strength, which a Monk lacks. Get it from rings and runes.'),
    T('Suryja daug manos. Volcanic Fissure ir Sunder nekelk aukščiau 9 lygio.', 'It eats a lot of mana. Do not level Volcanic Fissure and Sunder past 9.'),
    T('Su Lochtonial Caress tavo paties sienos duoda charges, jei Hollow Form atleidi laiku. 1.0 aprašymas sako, kad jo metu Power Charges negauni, tad GGG šitą kelią gali uždaryti. Build\'as veikia ir be jo, tik atvaizdų bus mažiau.', 'With Lochtonial Caress your own walls give you charges if you let go of Hollow Form in time. The 1.0 text says you gain no Power Charges during the skill, so GGG may close this route. The build works without it, only with fewer images.'),
  ],
  credits: [
    { who: 'everseen', what: T('visas build\'as nuo Act 1 iki 97 lygio, charges triukas, Arbiter', 'the whole build from Act 1 to level 97, the charge trick, Arbiter'), url: 'https://mobalytics.gg/poe-2/profile/everseen/builds/everseen-s-hollow-form-shield-wall-martial-artist-for-hcssf' },
    { who: 'WesteyWest', what: T('build\'o idėja, kaip nurodo everseen', 'the idea of the build, as credited by everseen'), url: 'https://mobalytics.gg/poe-2/profile/grim-flower-rcg8fc/builds/6284ed8d-2726-46a8-953c-1cc4b2f80b30' },
    { who: 'Ulfhednar', what: T('brangi versija su Nebuloch (0.5)', 'the expensive version with Nebuloch (0.5)'), url: 'https://mobalytics.gg/poe-2/builds/ulf-s-shield-wall-hollow-form-monk' },
    { who: 'allthings.how', what: T('kaip skaičiuojama sienų žala (0.5)', 'how wall damage is calculated (0.5)'), url: 'https://allthings.how/path-of-exile-2-how-the-shield-wall-martial-artist-build-works/' },
  ],
  sourceNote: T(
    'Etapai, gem\'ai ir medžio kryptis – iš everseen 1.0 planner\'io (atnaujintas gruodžio 20 d.). Ankstesnėje versijoje bosams čia buvo Concentrated Area vietoj Magnified Area II, nes pagal gem\'ų skaičius tai ×1,9 vietoj ×1,5. Grąžinau autoriaus Magnified Area II: jis rašo, kad sienų sprogimai turi persidengti ir tam reikia ploto, o Concentrated Area plotą mažina perpus. Ascendancy skiriasi nuo jo: su Lochtonial Caress jis ima Hollow Form, Way of the Stonefist, Runic Meridians ir du mažus taškus, o aš palieku Hollow Focus dėl varpų. Taškų kelią apskaičiavo ši programa, žaidime build\'as netikrintas.',
    'Stages, gems and the direction of the tree come from everseen\'s 1.0 planner (updated on December 20). An earlier version of this page used Concentrated Area instead of Magnified Area II for bosses, because by the gem numbers that is ×1.9 instead of ×1.5. I went back to the author\'s Magnified Area II: he writes that the wall explosions have to overlap and need area for that, and Concentrated Area halves the area. The ascendancy differs from his: with Lochtonial Caress he takes Hollow Form, Way of the Stonefist, Runic Meridians and two small points, while I keep Hollow Focus for the bells. This app computed the path; the build has not been tested in game.',
  ),

  targets: [
    'Flow Like Water', 'Flow State', 'Blinding Strike', 'Agile Succession', 'Dizzying Sweep', 'Tenfold Attacks', 'Killer Instinct',
    'Stylebender', 'Resolute Reach', 'Concussive Attack', 'Conservative Casting', 'Chakra of Thought', 'Mindful Awareness',
    'Step Like Mist', 'Subterfuge Mask', 'First Principle of the Hollow', 'First Teachings of the Keeper', 'The Hollowkeeper',
    'Inner Faith', 'Spectral Ward', 'Shimmering', 'Immaterial', 'High Alert', 'Deep Trance', 'The Soul Meridian',
    'Tempered Mind', 'Patient Barrier', 'Chaos Inoculation',
  ],
  ascendancyTargets: ['Hollow Focus Technique', 'Hollow Form Technique', 'Runic Meridians', 'Way of the Stonefist'],
  ascendancySteps: [
    { node: 'Hollow Focus Technique', choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Aplink tave atsiranda varpai, kuriuos sudaužo bet koks smūgis. Su Killing Palm iš jų gauni Power Charges.', 'Bells appear around you and any hit breaks them. Killing Palm turns them into Power Charges.') },
    { node: 'Hollow Form Technique', choice: '', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Be jo nėra build\'o: į Hollow Form įdėsi Shield Wall.', 'There is no build without it: Shield Wall goes inside Hollow Form.') },
    { node: 'Runic Meridians', choice: '', when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Penki papildomi runų lizdai atsparumams ir trūkstamiems atributams.', 'Five extra rune sockets for resistances and missing attributes.') },
    { node: 'Way of the Stonefist', choice: '', when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Imk, kai turi Lochtonial Caress: šitos pirštinės ima duoti charges už pataikymą. Kol jų neturi, everseen čia ima Martial Adept.', 'Take it once you have Lochtonial Caress: these gloves start giving charges on hit. Until you own them, everseen takes Martial Adept here.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Strength: jo prašo buožė, skydas ir support\'ai. Iki perėjimo – tiek Dexterity ir Intelligence, kiek prašo quarterstaff.',
    'Take Strength on attribute points: the mace, the shield and the supports ask for it. Before the swap, as much Dexterity and Intelligence as your quarterstaff needs.',
  ),

  rewardChoices: {
    'a2-relic-altar': 0,
    'a3-venom-draught': 0,
    'a4-tribal-medicine': 1,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 0,
    'a4-goddess-of-justice': 1,
  },
  areaNotes: {
    G1_12: T('The King in the Mists: +30 Spirit. Įsijunk Herald of Ice.', 'The King in the Mists: +30 Spirit. Turn on Herald of Ice.'),
    G2_2: T('Balbala čia duoda Barya – su ja eik į Trial of the Sekhemas.', 'Balbala gives a Barya here. Use it for the Trial of the Sekhemas.'),
    G2_13: T('Pirmas ascendancy: Area of Effect → Hollow Focus Technique.', 'First ascendancy: Area of Effect → Hollow Focus Technique.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo eisi į Trial of Chaos.', 'Xyclucian drops an Ultimatum. It opens the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Po perėjimo užteks ir Magma Barrier, ir Wind Dancer.', 'Ignagduk: +30 Spirit. After the swap you can run both Magma Barrier and Wind Dancer.'),
    G3_10: T('Antras ascendancy: Additional Power Charge Chance → Hollow Form Technique.', 'Second ascendancy: Additional Power Charge Chance → Hollow Form Technique.'),
    G4_1_1: T('Čia pereik į buožę ir skydą. Reikės Uncut Skill Gem (Shield Wall, Volcanic Fissure) ir 30–40 tūkst. Gold.', 'Swap to mace and shield here. You need Uncut Skill Gems (Shield Wall, Volcanic Fissure) and 30–40k Gold.'),
    G5_8_2: T('The Blighted: +40 Spirit. Įsijunk Ghost Dance.', 'The Blighted: +40 Spirit. Turn on Ghost Dance.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: quarterstaff ir ledas', 'Act 1: quarterstaff and ice'),
      skills: [
        S('Quarterstaff Strike', ['Rage I', 'Rapid Attacks I'], T('Pavieniams priešams.', 'For single enemies.')),
        S('Frozen Locus', ['Ice Bite I', 'Elemental Armament I'], T('Būriams: pastatyk kristalą ir sudaužyk.', 'For packs: place the crystal and break it.')),
        S('Falling Thunder', ['Lightning Attunement', 'Elemental Armament I'], T('Stiprus smūgis, kai turi Power Charges.', 'A heavy hit when you have Power Charges.')),
        S('Killing Palm', [], T('Pribaik silpną priešą ir gausi Power Charge.', 'Finish a weak enemy to gain a Power Charge.')),
        S('Tempest Bell', ['Concentrated Area'], T('Bosams, kai susikaupia Combo.', 'For bosses, once Combo is built.'), 6),
        S('Herald of Ice', ['Magnified Area I'], T('30 Spirit iš Freythorn. Sudužę priešai sprogsta.', '30 Spirit from Freythorn. Shattered enemies explode.'), 11),
      ],
      gear: [
        G(STAFF, 'Warstaff', T('Kuo daugiau bet kokios žalos', 'As much damage of any kind as possible')),
        G(RINGS, 'Ring', T('Pridėtinė žala atakoms', 'Added damage to attacks')),
        G(T('Batai', 'Boots'), 'Boots:dex_int', T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Frozen Locus palik žemo lygio, kad kristalą sudaužytum vienu smūgiu.', 'Keep Frozen Locus at a low level so one hit breaks the crystal.'),
    },
    {
      fromLevel: 14, toLevel: 32, title: T('Act 2–3: Storm Wave ir varpai', 'Act 2–3: Storm Wave and bells'),
      skills: [
        S('Falling Thunder', ['Lightning Attunement', 'Elemental Armament II'], T('Bosams, su trimis Power Charges.', 'For bosses, with three Power Charges.')),
        S('Frozen Locus', ['Ice Bite I', 'Elemental Armament II']),
        S('Tempest Bell', ['Concentrated Area']),
        S('Killing Palm', ['Charge Profusion I'], T('Mušk Hollow Focus varpus: iš kiekvieno gauni charge.', 'Hit the Hollow Focus bells: each one gives a charge.')),
        S('Herald of Ice', ['Magnified Area I', 'Cold Attunement']),
        S('Storm Wave', ['Shock', 'Rage I'], T('Nuo 22 lygio: banga per visą būrį.', 'From level 22: a wave through the whole pack.'), 22),
        S('Siphoning Strike', ['Concentrated Area', 'Elemental Armament II'], T('Bosams, kai jie Shocked.', 'For bosses while they are Shocked.'), 22),
        S('Hollow Focus', ['Cooldown Recovery I'], T('Iš pirmo ascendancy.', 'From the first ascendancy.'), 22),
      ],
      gear: [
        G(STAFF, 'Warstaff', T('Elementinė žala, + Level of all Melee Skills', 'Elemental damage, + Level of all Melee Skills')),
        G(GLOVES, 'Gloves:dex_int', T('Pridėtinė žala, Attack Speed', 'Added damage, Attack Speed')),
        G(T('Šarvai', 'Body armour'), 'Body Armour:dex_int', T('Life ir atsparumai', 'Life and resistances')),
      ],
      notes: T('Jau dabar atsidėk vienarankę buožę ir skydą su daug Armour.', 'Start saving a one-handed mace and a shield with a lot of Armour now.'),
    },
    {
      fromLevel: 33, toLevel: 57, title: T('Act 4–5: Shield Wall', 'Act 4–5: Shield Wall'),
      skills: [
        S('Hollow Form', ['Rapid Attacks II'], T('Į vidų įdėk Shield Wall ir jo support\'us. Laikyk trumpai.', 'Socket Shield Wall and its supports inside it. Hold it briefly.')),
        S('Shield Wall', ['Overabundance I'], T('Eina į Hollow Form kartu su support\'ais, pats jo nespaudi.', 'Goes into Hollow Form together with its supports; you never press it yourself.')),
        S('Volcanic Fissure', ['Rage I', 'Rapid Attacks II'], T('Sudaužo sienas. Gem\'ą laikyk žemo lygio, kad kainuotų mažiau manos.', 'Breaks the walls. Keep the gem at a low level so it costs less mana.')),
        S('Hollow Focus', ['Cooldown Recovery II', 'Overabundance II']),
        S('Shockwave Totem', ['Prolonged Duration I', 'Overabundance I'], T('Daužo sienas už tave, kai negali stovėti šalia.', 'Breaks walls for you when you cannot stand close.')),
        S('Rend', ['Prolonged Duration II', 'Heightened Charges'], T('2 set\'as, Talisman. Už Power Charge gauni 50% žalos kaip Lightning.', 'Set 2, Talisman. For a Power Charge you gain 50% of damage as Lightning.')),
        S('Magma Barrier', [], T('30 Spirit, gynybai su skydu.', '30 Spirit, defence with a shield.')),
        S('Wind Dancer', ['Maim', 'Surprise Attack'], T('30 Spirit, po The Azak Bog.', '30 Spirit, after The Azak Bog.'), 36),
      ],
      gear: [
        G(MACE, 'One Hand Mace,TowerShield', T('Skydas su kuo daugiau Armour, buožė su + Level of all Melee Skills', 'A shield with as much Armour as possible, a mace with + Level of all Melee Skills'), T('Kas 15 skydo Armour prideda 5–7 žalos. Pačios buožės žala nesvarbi.', 'Every 15 Armour on the shield adds 5–7 damage. The damage on the mace itself does not matter.')),
        G(T('2 set\'as', 'Weapon set 2'), 'Talisman', T('Bet koks Talisman', 'Any Talisman'), T('Tik dėl Rend.', 'Only for Rend.')),
        G(ARMOUR, 'Helmet:dex_int,Body Armour:dex_int,Boots:dex_int', T('Evasion/Energy Shield bazės, life, atsparumai', 'Evasion/Energy Shield bases, life, resistances')),
        G(RINGS, 'Ring', T('Strength, mana leech', 'Strength, mana leech')),
      ],
      notes: T('Jei naują sieną per pusę sekundės sudaužo priešas, jos žala krenta 80%. Daužyk pats ir iškart.', 'If an enemy breaks a new wall within half a second, its damage drops by 80%. Break it yourself, right away.'),
    },
    {
      fromLevel: 58, toLevel: 72, title: T('Act 6 ir pirmi žemėlapiai', 'Act 6 and first maps'),
      skills: [
        S('Hollow Form', ['Rapid Attacks II']),
        S('Shield Wall', ['Overabundance II', 'Heft'], T('Hollow Form viduje. Su Overabundance II vienu metu stovi trys sienos.', 'Inside Hollow Form. With Overabundance II three walls stand at once.')),
        S('Volcanic Fissure', ['Rage I', 'Rapid Attacks II', 'Surprise Attack']),
        S('Hollow Focus', ['Cooldown Recovery II', 'Overabundance II', 'Surprise Attack']),
        S('Shockwave Totem', ['Prolonged Duration II', 'Overabundance II', 'Efficiency II']),
        S('Rend', ['Prolonged Duration II', 'Heightened Charges']),
        S('Devour', ['Charge Profusion II', 'Magnified Area II'], T('2 set\'as. Power Charges iš lavonų ir varpų.', 'Set 2. Power Charges from corpses and bells.')),
        S('Ghost Dance', ['Cooldown Recovery II', 'Clarity II'], T('30 Spirit po Act 5.', '30 Spirit after Act 5.')),
        S('Magma Barrier', ['Clarity I']),
        S('Wind Dancer', ['Maim', 'Surprise Attack']),
      ],
      gear: [
        G(MACE, 'One Hand Mace,TowerShield', T('Skydas su 700+ Armour, buožė su +3 Melee Skills ir Attack Speed', 'A shield with 700+ Armour, a mace with +3 Melee Skills and Attack Speed'), T('Tokių užteko everseen prieš užduoties Arbiter of Divinity.', 'That was enough for everseen against the quest Arbiter of Divinity.')),
        G(T('2 set\'as', 'Weapon set 2'), 'Talisman', T('Bet koks Talisman', 'Any Talisman')),
        G(ARMOUR, 'Helmet:dex_int,Body Armour:dex_int,Boots:dex_int', T('Evasion/Energy Shield, 75% Fire, Cold, Lightning', 'Evasion/Energy Shield, 75% Fire, Cold, Lightning')),
        G(T('Runos', 'Runes'), '', T('Atsparumai ir Strength per Runic Meridians', 'Resistances and Strength through Runic Meridians')),
      ],
      notes: T('Pradžioje venk žemėlapių su Elemental Penetration ir mažesniu maksimaliu atsparumu.', 'At first avoid maps with elemental penetration and lower maximum resistances.'),
    },
    {
      fromLevel: 73, toLevel: 100, title: T('Žemėlapiai: tvirtas kaip siena', 'Maps: solid as a wall'),
      skills: [
        S('Hollow Form', ['Rapid Attacks II']),
        S('Shield Wall', ['Overabundance II', 'Pure Brutality', 'Magnified Area II'], T('Hollow Form viduje. Didesnis plotas reiškia, kad kelių sienų sprogimai persidengia ant to paties priešo. Concentrated Area popieriuje duoda 30% daugiau, bet plotą mažina perpus – bandyk tik ant didelio boso, žaidime netikrinta. Pure Brutality panaikina kitokią žalą, todėl Rend čia nebereikia.', 'Inside Hollow Form. More area means the explosions of several walls overlap on the same enemy. Concentrated Area gives 30% more on paper but halves the area: try it only on a large boss, it is untested. Pure Brutality removes other damage types, so you drop Rend here.')),
        S('Volcanic Fissure', ['Rage III', 'Rapid Attacks II', 'Jagged Ground', 'Brambleslam', 'Surprise Attack'], T('Gem\'as 7–9 lygio: jis tik daužo sienas.', 'Gem level 7–9: it is only there to break walls.')),
        S('Sunder', ['Rapid Attacks II'], T('Kartą į bosą, kurio Armour visiškai sulaužytas: fizinė žala jam dar padidėja.', 'Once on a boss with fully broken Armour: it then takes even more physical damage.')),
        S('Hollow Focus', ['Cooldown Recovery II', 'Overabundance II', 'Magnified Area II']),
        S('Devour', ['Charge Profusion II', 'Magnified Area II'], T('2 set\'as. Kol neturi Lochtonial Caress, charges imk iš čia.', 'Set 2. Your source of charges until you have Lochtonial Caress.')),
        S('Ghost Dance', ['Cooldown Recovery II', 'Clarity II']),
        S('Magma Barrier', ['Clarity I']),
        S('Wind Dancer', ['Maim', 'Magnified Area II']),
      ],
      gear: [
        G(MACE, 'One Hand Mace,TowerShield', T('Skydas su 1000+ Armour, buožė su Melee Skills lygiais ir Armour Break', 'A shield with 1,000+ Armour, a mace with Melee Skill levels and Armour Break')),
        G(GLOVES, 'Gloves', T('Lochtonial Caress', 'Lochtonial Caress'), T('Su Way of the Stonefist duoda charges už pataikymą, net į savo sienas.', 'With Way of the Stonefist it gives charges on hit, even on your own walls.')),
        G(ARMOUR, 'Helmet:dex_int,Body Armour:dex_int,Boots:dex_int', T('Daug Evasion ir Energy Shield', 'High Evasion and Energy Shield')),
        G(T('Amuletas', 'Amulet'), 'Amulet', T('Melee Skills lygiai, anoint Combat Prowess', 'Melee Skill levels, Combat Prowess anoint')),
        G(T('Mana flask', 'Mana flask'), '', T('Lavianga\'s Spirits', 'Lavianga\'s Spirits'), T('Išsprendžia manos bėdą.', 'Solves the mana problem.')),
      ],
      notes: T('Chaos Inoculation imk tik turėdamas bent 5000 Energy Shield.', 'Take Chaos Inoculation only with at least 5,000 Energy Shield.'),
    },
  ],
};
