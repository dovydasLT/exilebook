// Witch: Essence Drain and Contagion, Lich. Damage over time spreads through packs; Soulrend or Soul Extraction finish bosses.
// Authoring file – `node tools/make-build.mjs` turns it into builds/witch-essence-drain.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// `item` is the game item class (and armour kind) whose picture and base the app shows for the row.
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const STAFF = T('Lazda', 'Staff');
const RINGS = T('Žiedai', 'Rings');
const AMULET = T('Amuletas', 'Amulet');

export default {
  id: 'witch-essence-drain',
  name: 'Essence Drain Contagion – Lich',
  class: 'Witch',
  ascendancy: 'Lich',
  checkedOn: '2026-12-20',
  revision: 2,
  style: 'clear',
  ratings: { boss: 3, clear: 4, safety: 5, ease: 4, budget: 4 },
  bossNote: T(
    'Bosai miršta saugiai, bet ne per sekundes: Essence Drain ir Contagion uždeda Decay, o Soulrend arba Soul Extraction jį suvartoja ir smogia daug stipriau. Gido komentaruose žaidėjai rašo, kad T15 žemėlapiai su visais modifikatoriais praeinami. Tikslaus boso nužudymo laiko 1.0 versijoje neradau.',
    'Bosses die safely, not in seconds: Essence Drain and Contagion apply Decay, and Soulrend or Soul Extraction eat it to hit much harder. Players in the guide comments report clearing T15 maps with all modifiers. I found no exact boss kill time for 1.0.',
  ),
  summary: T(
    'Užkreti vieną priešą, ir liga nusineša visą būrį. Du mygtukai būriams, didelis Energy Shield, kampanijoje jokių privalomų unikalių daiktų. Ramiausias Witch kelias nuo pirmo lygio iki T15.',
    'Infect one enemy and the disease takes the whole pack. Two buttons for packs, a big Energy Shield and no required uniques in the campaign. The calmest road for a Witch from level one to T15.',
  ),
  playstyle: [
    T('Būriai: Contagion į silpną priešą, tada Essence Drain į tą patį. Eik toliau, kol jie krenta.', 'Packs: Contagion on a weak enemy, then Essence Drain on the same one. Walk on while they fall.'),
    T('Tvarka svarbi: Essence Drain plinta tik kartu su Contagion.', 'Order matters: Essence Drain only spreads together with Contagion.'),
    T('Bosai: Despair, Dark Effigy, Essence Drain, Contagion, tada Soulrend arba Soul Extraction.', 'Bosses: Despair, Dark Effigy, Essence Drain, Contagion, then Soulrend or Soul Extraction.'),
    T('Soul Extraction laikyk trumpai: Decay ant boso baigiasi greitai. Atnaujink Essence Drain ir kartok.', 'Channel Soul Extraction in short bursts: the Decay on the boss runs out fast. Refresh Essence Drain and repeat.'),
    T('Essence Drain ir Contagion ant boso turi veikti visą laiką, net kai bėgi nuo smūgių.', 'Keep Essence Drain and Contagion on the boss at all times, even while you dodge.'),
  ],
  weakPoints: [
    T('Mana dingsta greitai, o Soulless Form atima įprastą manos regeneraciją. Turėk gerą mana flask.', 'Mana goes fast, and Soulless Form removes normal mana regeneration. Carry a good mana flask.'),
    T('Kol turi Energy Shield, Eternal Life laiko tavo gyvybę vietoje. Kai skydas baigiasi, miršti staiga.', 'While you have Energy Shield, Eternal Life keeps your life in place. Once the shield is gone, you die suddenly.'),
    T("Neimk Eldritch Empowerment: DEADRABB1T rašo, kad jis sugedęs ir eikvoja Energy Shield nuo bet kokių skill'ų. 1.0.0c pataisų sąrašuose pataisymo neradau.", 'Do not take Eldritch Empowerment: DEADRABB1T reports it is bugged and drains Energy Shield with random skills. I found no fix in the 1.0.0c notes.'),
    T('Bosams reikia penkių mygtukų.', 'Bosses take five buttons.'),
    T('ARPG Meta žemėlapių tempą vadina tolygiu, ne sprogstamu. Jei nori greičio, rinkis Fire Demon.', 'ARPG Meta calls the mapping speed steady rather than explosive. If you want speed, pick Fire Demon.'),
  ],
  credits: [
    { who: 'DEADRABB1T', what: T("visas build'as: gem'ai, medis, ascendancy, įranga pagal aktus", 'the whole build: gems, tree, ascendancy, gear by act'), url: 'https://mobalytics.gg/poe-2/builds/chaos-dot-lich-starter-deadrabbit' },
    { who: 'DEADRABB1T (YouTube)', what: T('video gidas abiem Witch versijoms', 'video guide for both Witch versions'), url: 'https://www.youtube.com/watch?v=XzJ48I2ZVy8' },
    { who: 'PaintMasterPoE', what: T('Crystalline Phylactery jewel pasirinkimas', 'what jewel to put in Crystalline Phylactery'), url: 'https://mobalytics.gg/poe-2/builds/paintmaster-lich-comet-recoup' },
    { who: 'GameBrief', what: T('kas yra Decay', 'what Decay is'), url: 'https://www.gamebrief.net/blog/path-of-exile-2-decay-mechanic-explained' },
    { who: 'ARPG Meta', what: T('vertinimas ir silpnos vietos', 'rating and weak spots'), url: 'https://arpgmeta.com/poe-2-builds-tier-list' },
  ],
  sourceNote: T(
    "Skill'ai, medžio kryptis ir pirmi šeši ascendancy taškai – iš DEADRABB1T gido. Paskutinius du parinkau pats, nes Eldritch Empowerment dabar sugedęs. Taškų kelią apskaičiavo programa, Weapon Set taškai sudėti į vieną eilę, tekstai parašyti iš naujo, žaidime build'as netikrintas.",
    "Skills, tree direction and the first six ascendancy points come from DEADRABB1T's guide. I chose the last two myself, because Eldritch Empowerment is bugged right now. This app computed the path, Weapon Set points are folded into one line, the texts were written from scratch, and the build has not been tested in game.",
  ),

  targets: [
    'Entropy', 'Potent Incantation', 'Lingering Horror', 'Dark Entries', 'Practiced Signs', 'Pure Energy', 'Heavy Buffer', 'Void',
    'Whispers of Doom', 'Enhanced Barrier', 'Patient Barrier', 'Pure Chaos', 'Wither Away', 'Dampening Shield', 'Melding',
    'Insightfulness', 'Efficient Casting', 'Ingenuity', 'Necrolyte', 'Apostle of Decay', 'Spiral into Insanity',
    'Master of Hexes', 'Lingering Whispers', 'Zone of Control',
  ],
  ascendancyTargets: ['Soulless Form', 'Eternal Life', 'Rupture the Soul', 'Crystalline Phylactery'],
  ascendancySteps: [
    { node: 'Soulless Form', choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Mana atsistato pagal tavo life, o dalis žalos apeina Energy Shield.', 'Mana recovers based on your life, and part of the damage skips Energy Shield.') },
    { node: 'Eternal Life', choice: '', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Kol turi Energy Shield, gyvybė nesikeičia, tad skydą apeinanti žala tiesiog dingsta.', 'While you have Energy Shield your life cannot change, so the damage that skips the shield is simply lost.') },
    { node: 'Rupture the Soul', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Trečdalis prakeiktų priešų mirdami sprogsta chaos žala.', 'A third of the cursed enemies explode in chaos damage when they die.') },
    { node: 'Crystalline Phylactery', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Vienas paprastas jewel veikia dvigubai. Dėk Sapphire su Energy Shield ir Spell arba Chaos Damage.', 'One ordinary jewel works at double strength. Use a Sapphire with Energy Shield and Spell or Chaos Damage.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Intelligence. Act 1 vieną tašką skirk Strength, kad galėtum naudoti Volcano.',
    'Take Intelligence on attribute points. In Act 1 put one point into Strength so you can use Volcano.',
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
    G1_5: T('The Rust King duoda Uncut Skill Gem – pjauk Essence Drain.', 'The Rust King drops an Uncut Skill Gem: cut Essence Drain.'),
    G1_12: T('The King in the Mists: +30 Spirit. Įsijunk Withering Presence.', 'The King in the Mists: +30 Spirit. Turn on Withering Presence.'),
    G1_14: T('14 lygis: pjauk Bonestorm bosams.', 'Level 14: cut Bonestorm for bosses.'),
    G2_2: T('Balbala čia duoda Barya – su ja Trial of the Sekhemas.', 'Balbala gives you the Barya here, the key to the Trial of the Sekhemas.'),
    G2_13: T('Pirmas ascendancy: Lich → Soulless Form.', 'First ascendancy: Lich → Soulless Form.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo Trial of Chaos.', 'Xyclucian drops the Ultimatum for the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Withering Presence keisk į Blasphemy su Temporal Chains.', 'Ignagduk: +30 Spirit. Swap Withering Presence for Blasphemy with Temporal Chains.'),
    G3_10: T('Antras ascendancy: Eternal Life.', 'Second ascendancy: Eternal Life.'),
    G5_8_2: T('The Blighted: +40 Spirit. Vėl įsijunk Withering Presence šalia Blasphemy.', 'The Blighted: +40 Spirit. Turn Withering Presence back on next to Blasphemy.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: užkrėsk ir eik', 'Act 1: infect and walk on'),
      skills: [
        S('Contagion', ['Unleash', 'Magnified Area I'], T('Visada pirmas, į silpniausią priešą.', 'Always first, on the weakest enemy.')),
        S('Essence Drain', ['Swift Affliction I', 'Chain I'], T('Iškart po Contagion, į tą patį priešą.', 'Right after Contagion, on the same enemy.'), 6),
        S('Volcano', ['Burgeon I'], T('Bosams ir stipriems priešams.', 'For bosses and tough enemies.')),
        S('Unearth', [], T('Iš lavonų pakelia kaulų padėjėjus, kurie atitraukia priešus.', 'Raises bone helpers from corpses to distract enemies.')),
        S('Withering Presence', ['Prolonged Duration I'], T('Nuolatinis, 30 Spirit.', 'Persistent, 30 Spirit.'), 11),
      ],
      gear: [
        G(T('Lazdelė ir focus', 'Wand and focus'), 'Wand,Focus', T('+ Level of all Chaos arba Spell Skills', '+ Level of all Chaos or Spell Skills'), T('Tinka Withered Wand: jos Chaos Bolt uždeda bosams Withered.', 'Withered Wand is a good pick: its Chaos Bolt applies Withered to bosses.')),
        G(T('Šarvai', 'Body armour'), 'Body Armour:int', T('Life, Cold Resistance', 'Life, Cold Resistance')),
        G(T('Batai', 'Boots'), 'Boots:int', T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Pirmus gem lygius skirk Essence Drain, tada Contagion.', 'Give your first gem levels to Essence Drain, then Contagion.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: Bonestorm bosams', 'Act 2: Bonestorm for bosses'),
      skills: [
        S('Essence Drain', ['Swift Affliction I', 'Chain II', 'Zenith I'], T('Pagrindinis. Zenith veikia, kai mana virš 90%.', 'Your main skill. Zenith works while mana is above 90%.')),
        S('Contagion', ['Unleash', 'Magnified Area I']),
        S('Bonestorm', ['Zenith I', 'Burgeon I', 'Considered Casting'], T('Bosams. Laikyk ilgiau, kad išlėktų daugiau kaulų.', 'For bosses. Hold it longer to fire more bones.')),
        S('Unearth'),
        S('Withering Presence', ['Prolonged Duration I']),
      ],
      gear: [
        G(T('Lazdelė ir focus', 'Wand and focus'), 'Wand,Focus', T('+ Chaos Spell lygiai, Spell Damage, Cast Speed', '+ Chaos Spell levels, Spell Damage, Cast Speed')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), 'Body Armour:int,Helmet:int', T('Life, atsparumai, Energy Shield', 'Life, resistances, Energy Shield')),
        G(AMULET, 'Amulet', T('+ Spell Skill lygiai', '+ Spell Skill levels')),
      ],
      notes: T('Trial of the Sekhemas: Soulless Form.', 'Trial of the Sekhemas: Soulless Form.'),
    },
    {
      fromLevel: 31, toLevel: 40, title: T('Act 3: Dark Effigy ir Despair', 'Act 3: Dark Effigy and Despair'),
      skills: [
        S('Essence Drain', ['Swift Affliction II', 'Chain II', 'Zenith II']),
        S('Contagion', ['Unleash', 'Magnified Area II', 'Chaotic Freeze']),
        S('Dark Effigy', ['Overabundance I', 'Urgent Totems I', 'Controlled Destruction'], T('Totemas šaudo į užkrėstus priešus, kol tu bėgi.', 'A totem that shoots infected enemies while you run.')),
        S('Despair', ['Heightened Curse', 'Decaying Hex'], T('Bosams: mažina Chaos Resistance ir prideda Decay.', 'For bosses: lowers Chaos Resistance and adds Decay.')),
        S('Soulrend', ['Deliberation', 'Swift Affliction II', 'Acrimony'], T('Duoda Rending Staff. Neturi jos – naudok Bonestorm.', 'Granted by Rending Staff. Without one keep using Bonestorm.'), 33),
        S('Bonestorm', ['Zenith II', 'Considered Casting', 'Burgeon I'], T('Kol neturi Soulrend ar Soul Extraction.', 'Until you have Soulrend or Soul Extraction.')),
        S('Withering Presence', ['Prolonged Duration I'], T('Kol neturi antro +30 Spirit. Po to išjunk: Blasphemy paima visus 60.', 'Until the second +30 Spirit. Then turn it off: Blasphemy takes all 60.')),
        S('Blasphemy', ['Ritualistic Curse'], T('Po Ignagduk (+30 Spirit), 60 Spirit. Viduje – Temporal Chains: lėtina visus aplink.', 'After Ignagduk (+30 Spirit), 60 Spirit. Put Temporal Chains inside: slows everyone around you.'), 40),
      ],
      gear: [
        G(STAFF, 'Staff', T('Rending Staff (33 lygis), + Chaos Spell lygiai', 'Rending Staff (level 33), + Chaos Spell levels'), T("Geriausias bosų ginklas šiam build'ui.", 'The best boss weapon for this build.')),
        G(T('Šarvai, batai', 'Body armour, boots'), 'Body Armour:int,Boots:int', T('Energy Shield, life, atsparumai', 'Energy Shield, life, resistances')),
        G(RINGS, 'Ring', T('Chaos Damage, atsparumai, mana', 'Chaos Damage, resistances, mana')),
      ],
      notes: T('Trial of Chaos: Eternal Life. Nuo čia svarbiausia gynyba – Energy Shield, ne life.', 'Trial of Chaos: Eternal Life. From here on your main defence is Energy Shield, not life.'),
    },
    {
      fromLevel: 41, toLevel: 64, title: T('Act 4–6: Decay rotacija', 'Act 4–6: the Decay rotation'),
      skills: [
        S('Essence Drain', ['Swift Affliction II', 'Chain II', 'Zenith II', 'Considered Casting']),
        S('Contagion', ['Unleash', 'Magnified Area II', 'Chaotic Freeze']),
        S('Soul Extraction', ['Swift Affliction II', 'Acrimony', 'Considered Casting', 'Burgeon II'], T('Jei neturi Rending Staff. Užtenka vieno iš dviejų.', 'If you have no Rending Staff. One of the two is enough.')),
        S('Soulrend', ['Deliberation', 'Swift Affliction II', 'Acrimony', 'Derange'], T('Su Rending Staff. Patogiau, nes mėtai bėgdamas.', 'With Rending Staff. Easier, because you cast it while moving.')),
        S('Dark Effigy', ['Overabundance I', 'Urgent Totems I', 'Controlled Destruction']),
        S('Despair', ['Heightened Curse', 'Decaying Hex'], T("Priskirk 2 set'ui.", 'Bind it to weapon set 2.')),
        S('Blasphemy', ['Ritualistic Curse', 'Magnified Area II'], T('Viduje – Temporal Chains: lėtina visus aplink.', 'Put Temporal Chains inside: slows everyone around you.')),
        S('Withering Presence', ['Prolonged Duration II'], T('Grįžta po +40 Spirit Act 5.', 'Comes back after the +40 Spirit in Act 5.'), 58),
      ],
      gear: [
        G(STAFF, 'Staff', T('+ Chaos Spell lygiai, more Spell Damage', '+ Chaos Spell levels, more Spell Damage')),
        G(T('Šalmas', 'Helmet'), 'Helmet:int', T("Atziri's Disdain (40 lygis)", "Atziri's Disdain (level 40)"), T('Life virsta papildomu Energy Shield, o dalis žalos skydą apeina ir dėl Eternal Life dingsta.', 'Life adds Energy Shield, and part of the damage skips the shield and is lost thanks to Eternal Life.')),
        G(T('Kiti šarvai', 'Other armour'), 'Body Armour:int,Gloves:int,Boots:int', T('Energy Shield, 20%+ atsparumo', 'Energy Shield, 20%+ resistance')),
        G(AMULET, 'Amulet', T('+ Chaos arba Spell lygiai', '+ Chaos or Spell levels')),
      ],
      notes: T("Abiejuose weapon set'uose laikyk tą pačią lazdą. 2 set'o pasyvus skirk prakeiksmams: jie stiprina Despair.", 'Keep the same staff in both weapon sets. Spend set 2 passives on curses: they make Despair stronger.'),
    },
    {
      fromLevel: 65, toLevel: 100, title: T('Žemėlapiai: 75% atsparumai ir pirmyn', 'Maps: 75% resistances and go'),
      skills: [
        S('Essence Drain', ['Chain III', 'Swift Affliction II', 'Acrimony', 'Deliberation', 'Considered Casting']),
        S('Contagion', ['Unleash', 'Rapid Casting II', 'Efficiency II', 'Arcane Surge', 'Decay'], T("Dar neturi Decay support'o? Dėk Magnified Area II.", 'No Decay support yet? Use Magnified Area II.')),
        S('Soulrend', ['Swift Affliction II', 'Deliberation', 'Acrimony', 'Derange', 'Chaos Mastery'], T("Arba Soul Extraction su tais pačiais support'ais.", 'Or Soul Extraction with the same supports.')),
        S('Dark Effigy', ['Urgent Totems II', 'Overabundance II', 'Efficiency II', 'Withering Touch', 'Concentrated Area'], T('Krauna Withered, nuo jo stiprėja visa žala per laiką.', 'Stacks Withered, which raises all damage over time.')),
        S('Despair', ['Heightened Curse', 'Decaying Hex', 'Impending Doom', 'Efficiency II', 'Cursed Ground'], T("2 set'as. Vėliau vietoj Cursed Ground – Doedre's Undoing.", "Weapon set 2. Later swap Cursed Ground for Doedre's Undoing.")),
        S('Blasphemy', ['Ritualistic Curse', 'Magnified Area II', 'Slow Potency'], T('Viduje – Temporal Chains.', 'Temporal Chains goes inside.')),
        S('Withering Presence', ['Prolonged Duration II']),
        S('Convalescence', ['Cooldown Recovery II', 'Prolonged Duration II'], T('Kai iš įrangos turi dar 20 Spirit. Pavojuje atstato Energy Shield.', 'Once gear gives you 20 more Spirit. Restores Energy Shield in danger.')),
      ],
      gear: [
        G(STAFF, 'Staff', T('Rending Staff: Chaos lygiai, more Spell Damage, Cast Speed', 'Rending Staff: Chaos levels, more Spell Damage, Cast Speed'), T('Didžiausias žalos šuolis.', 'The biggest jump in damage.')),
        G(T('Šalmas', 'Helmet'), 'Helmet:int', T("Atziri's Disdain", "Atziri's Disdain")),
        G(T('Šarvai, batai, pirštinės', 'Body armour, boots, gloves'), 'Body Armour:int,Boots:int,Gloves:int', T('Kuo daugiau Energy Shield, atsparumai', 'As much Energy Shield as possible, resistances')),
        G(AMULET, 'Amulet', T('+ Chaos Skill lygiai, Energy Shield, Spirit', '+ Chaos Skill levels, Energy Shield, Spirit')),
        G(RINGS, 'Ring', T('Chaos Damage, Cast Speed, atsparumai', 'Chaos Damage, Cast Speed, resistances')),
      ],
      notes: T("Gem'ų aprašymuose (20 lygis) Soulrend per sekundę suvartoja apie 1780 Decay, Soul Extraction – apie 2670, o Essence Drain su Contagion uždeda tik apie 275. Todėl pirma krauk, tada smok. DEADRABB1T turi ir brangią Low Life versiją; vienas komentatorius ją vertina bent 50 Divine, bet čia jos nereikia.", 'By the gem texts (level 20) Soulrend eats about 1780 Decay per second and Soul Extraction about 2670, while Essence Drain with Contagion adds only about 275. So build it up first, then spend it. DEADRABB1T also has an expensive Low Life version; one commenter puts it at 50 Divines or more, but you do not need it here.'),
    },
  ],
};
