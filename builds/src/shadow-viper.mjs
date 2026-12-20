// Shadow: Viper Strike poison turned into Necrotic Poison with Viper's Bite, Assassin. The same two daggers in both weapon sets.
// Authoring file – `node tools/make-build.mjs` turns it into builds/shadow-viper.json.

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
  id: 'shadow-viper',
  name: 'Viper Strike Poison – Assassin',
  class: 'Shadow',
  ascendancy: 'Assassin',
  checkedOn: '2026-12-20',
  revision: 2,
  style: 'boss',
  ratings: { boss: 5, clear: 3, safety: 3, ease: 4, budget: 5 },
  bossNote: T(
    'Viper Strike suleidžia nuodus, Viper\'s Bite paverčia juos Necrotic Poison be limito, ir boso gyvybė tirpsta pati. Spud the King rodo T15 žemėlapio bosą, įveiktą trimis atakomis su durklais iš prekeivio, Barczi – Arbiter su pigia įranga; milijonai DPS yra pačių autorių skaičiai, nepriklausomai nepatikrinti.',
    'Viper Strike poisons the boss, Viper\'s Bite turns that into Necrotic Poison with no limit, and the life bar melts on its own. Spud the King shows a T15 map boss beaten with three attacks using vendor daggers, Barczi the Arbiter on cheap gear; the millions of DPS are the authors\' own figures, not independently checked.',
  ),
  summary: T(
    'Dūri iš Stealth, suleidi nuodus ir atsitrauki, kol jie dirba. Nuo 31 lygio bosams užtenka dviejų mygtukų: Viper Strike, tada Viper\'s Bite. Pigus ir aiškus build\'as, tik žala ateina sekunde vėliau.',
    'Stab from Stealth, poison the target and step back while it works. From level 31 bosses need two buttons: Viper Strike, then Viper\'s Bite. A cheap and clear build, only the damage comes a second later.',
  ),
  playstyle: [
    T('Shroud šalia būrio, ne į jį.', 'Shroud next to the pack, not into it.'),
    T('Viper Strike iš Stealth: nušoki prie taikinio ir užnuodiji visus aplink.', 'Viper Strike from Stealth: you dash to the target and poison everything around it.'),
    T('Eik prie kito būrio. Nuodai pabaigs patys, o nužudymas atstatys Shroud.', 'Move on to the next pack. The poison finishes the job and the kill resets Shroud.'),
    T('Prieš didelį būrį pirma Whispers of the Damned: sujungia priešus ir neišduoda tavęs.', 'Before a big pack use Whispers of the Damned first: it links the enemies and does not break Stealth.'),
    T('Bosai paprastai: Viper Strike, Viper\'s Bite ir vėl iš pradžių.', 'Bosses, the simple way: Viper Strike, Viper\'s Bite, then start again.'),
    T('Bosai pilnai: Shroud tolyn nuo boso → Ethereal Knives iš Stealth → Whispers of the Damned → Viper Strike → Viper\'s Bite.', 'Bosses, the full way: Shroud away from the boss → Ethereal Knives from Stealth → Whispers of the Damned → Viper Strike → Viper\'s Bite.'),
    T('Niekada nepradėk nuo Viper\'s Bite: jis tik paverčia jau suleistus nuodus.', 'Never open with Viper\'s Bite: it only converts poison that is already there.'),
  ],
  weakPoints: [
    T('Viper\'s Bite per Eclipse gauna nuodus ir iš kiekvieno Shade smūgio. KingPinUwU spėja, kad GGG to neplanavo, todėl gali pataisyti; build\'as veikia ir be to.', 'During Eclipse, Viper\'s Bite also collects poison from every Shade\'s hit. KingPinUwU suspects GGG did not plan this, so it may be changed; the build works without it.'),
    T('Nuodams reikia laiko. Priešas dar gali smogti, kol miršta, todėl nestovėk vietoje.', 'Poison needs time. An enemy can still hit you while it dies, so keep moving.'),
    T('Trapus pirmuose žemėlapiuose, kol neturi geros Evasion ir Energy Shield.', 'Fragile in the first maps, until your Evasion and Energy Shield are good.'),
    T('Būrius valo vidutiniškai: po 1.0 Herald of Plague plinta silpniau. GGG žada tai pagerinti, bet dar neįdiegė.', 'Average clear: since 1.0 Herald of Plague spreads less. GGG has promised to improve it, but the change is not live yet.'),
    T('Mana baigiasi greitai. Ieškok žiedo su mana leech.', 'Mana runs out fast. Look for a ring with mana leech.'),
    T('Nuomonės skiriasi: Spud the King ir Barczi šį build\'ą giria, o ARPG Meta Assassin vertina žemai – esą nuodai per ilgai kaupiasi.', 'Opinions differ: Spud the King and Barczi praise this build, while ARPG Meta rates Assassin low and says the poison takes too long to ramp up.'),
    T('Cobra Lash veikimas keisis: GGG jį paverčia būrių valymo skill\'u. 14–30 lygyje pasitikrink aprašymą žaidime.', 'Cobra Lash will change: GGG is turning it into a clearing skill. At levels 14–30 check its text in game.'),
  ],
  credits: [
    { who: 'Spud the King', what: T('endgame build\'as: bosų rotacija, Cospri\'s Will, pigūs durklai', 'endgame build: boss rotation, Cospri\'s Will, cheap daggers'), url: 'https://www.youtube.com/watch?v=OG4cly3qYZE' },
    { who: 'Kami Labs', what: T('Spud the King etapai ir support\'ai pagal aktus', 'Spud the King\'s stages and supports by act'), url: 'https://kami-labs.fr/en/path-of-exile-2/builds-path-of-exile-2/build-ombre-poison-assassin-saison-1-0/' },
    { who: 'ConquestCapped', what: T('pasyvų ir ascendancy tvarka, kampanijos atlygiai, kainos', 'passive and ascendancy order, campaign rewards, prices'), url: 'https://conquestcapped.com/guides/path-of-exile-2/viper-strike-assassin-build/' },
    { who: 'Barczi POE2 / Game8', what: T('pigi versija, nuodų ir gynybos pasyvai, Arbiter', 'budget version, poison and defence passives, Arbiter'), url: 'https://game8.co/games/Path-of-Exile-2/archives/651103' },
    { who: 'ARPG Meta', what: T('priešinga nuomonė apie Assassin', 'the opposite view on Assassin'), url: 'https://arpgmeta.com/poe-2-builds-tier-list' },
    { who: 'PoExile', what: T('GGG paskelbtų pakeitimų santrauka', 'summary of the changes GGG announced'), url: 'https://poexile.com/news/2026-12-16-official-what-we-are-working-on/' },
  ],
  sourceNote: T(
    'Skill\'ai paimti iš Spud the King build\'o, medžio ir ascendancy kryptis – iš ConquestCapped ir Game8. Taškų kelią apskaičiavo ši programa, tekstai parašyti iš naujo, žaidime build\'as netikrintas. Weapon Set taškai sudėti į bendrą eilę: tai 1 set\'as, nuodų pusė.',
    'Skills come from the Spud the King build, the direction of the tree and ascendancy from ConquestCapped and Game8. This app computed the path, the texts were written from scratch, and the build has not been tested in game. Weapon Set points are folded into one line: that is set 1, the poison side.',
  ),

  targets: [
    'Nimble Hands', 'Weak Points', 'Concussive Attack', 'Killer Instinct', 'From the Shadows', 'Distracted Target',
    'Dizzying Sweep', 'Leeching Toxins', 'Low Tolerance', 'Building Toxins', 'Escalating Toxins', 'Festering Wounds',
    'Mindful Awareness', 'Pure Chaos', 'Wither Away', 'Spectral Ward', 'Crippling Toxins', 'Subterfuge Mask',
    'Immaterial', 'Shimmering', 'Agonising Calamity', 'First Principle of the Hollow', 'The Hollowkeeper',
  ],
  ascendancyTargets: ["Prospero's Blade", "Reaper's Touch", 'Into the Shadows', 'Soul Collector'],
  ascendancySteps: [
    { node: "Prospero's Blade", choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Nuo šiol bosai meta Prospero\'s Coins. Ieškok skill\'ų lygių, Magnitude of Ailments arba papildomo Poison.', 'From now on bosses drop Prospero\'s Coins. Look for skill levels, Magnitude of Ailments or an extra Poison.') },
    { node: "Reaper's Touch", choice: '', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('15% daugiau žalos Rare ir Unique priešams, taigi ir bosams.', '15% more damage against Rare and Unique enemies, bosses included.') },
    { node: 'Into the Shadows', choice: 'Elusive Shade', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Gavęs smūgį pats dingsti į Stealth, o kol esi Stealth, Deflect\'ini visus smūgius. Svarbiausia gynyba žemėlapiuose.', 'When hit you slip into Stealth on your own, and in Stealth you Deflect every hit. The key defence in maps.') },
    { node: 'Soul Collector', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Pakeliui life ir mana už nužudymus, paskui – nužudymų serijos bonusai.', 'Life and mana on kill on the way, then killstreak bonuses.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Dexterity, o kai durklai ar gem\'ai prašo Intelligence – ją. Strength tik tiek, kiek reikia Brutality. (Mano išvada, gidai tikslios taisyklės neduoda.)',
    'Take Dexterity on attribute points, and Intelligence when daggers or gems ask for it. Strength only as much as Brutality needs. (My conclusion, the guides give no exact rule.)',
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
    G1_5: T('Ginklo pagerinimo atlygiuose rinkis durklą.', 'Pick the dagger in the weapon upgrade rewards.'),
    G1_12: T('The King in the Mists: +30 Spirit. Iškart įsijunk Jagged Edge. Charm atlygiui rinkis apsaugą nuo šalčio.', 'The King in the Mists: +30 Spirit. Turn on Jagged Edge right away. Take the cold protection charm as the reward.'),
    G2_2: T('Balbala čia duoda Barya – su ja Trial of the Sekhemas. Rinkis Assassin ir Prospero\'s Blade.', 'Balbala gives you the Barya here, the key to the Trial of the Sekhemas. Choose Assassin and Prospero\'s Blade.'),
    G2_13: T('Pirmas ascendancy: Damage against Unique Targets → Prospero\'s Blade.', 'First ascendancy: Damage against Unique Targets → Prospero\'s Blade.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo Trial of Chaos. Imk Critical Hits against Unique Targets → Reaper\'s Touch.', 'Xyclucian drops the Ultimatum for the Trial of Chaos. Take Critical Hits against Unique Targets → Reaper\'s Touch.'),
    G3_7: T('Ignagduk: +30 Spirit. Po to įsijunk Herald of Plague.', 'Ignagduk: +30 Spirit. Turn on Herald of Plague after it.'),
    G3_10: T('Antras ascendancy: Reaper\'s Touch.', 'Second ascendancy: Reaper\'s Touch.'),
    G5_8_2: T('The Blighted: +40 Spirit. Po to įsijunk Withering Presence.', 'The Blighted: +40 Spirit. Turn on Withering Presence after it.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: durk ir slėpkis', 'Act 1: stab and hide'),
      skills: [
        S('Viper Strike', ['Brutality I', 'Escalating Poison'], T('Pagrindinis skill\'as nuo pirmo lygio iki galo.', 'Your main skill from level one to the end.')),
        S('Dagger Stab', ['Lightning Attunement', 'Innervate'], T('Act 1 pavieniams priešams jis dar stipresnis už Viper Strike.', 'In Act 1 it still beats Viper Strike on single enemies.')),
        S('Shroud', ['Conceal', 'Volatile Shades'], T('Judėjimas ir Stealth. Palieka Shade, kurį puola priešai.', 'Movement and Stealth. Leaves a Shade for enemies to attack.')),
        S('Ethereal Knives', ['Brutality I', 'Rapid Attacks I'], T('Mesk tik iš Stealth: uždeda Impale ir tavęs neišduoda.', 'Throw only from Stealth: it applies Impales without giving you away.')),
        S('Jagged Edge', ['Prolonged Duration I'], T('Nuolatinis, 30 Spirit. Reikia Freythorn atlygio.', 'Persistent, 30 Spirit. Needs the Freythorn reward.'), 11),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Du durklai su kuo didesne fizine žala', 'Two daggers with as much physical damage as you can find'), T('Antrą dėkis vos radęs: nuodija abu.', 'Equip a second one as soon as you find it: both of them poison.')),
        G(T('Žiedai, pirštinės', 'Rings, gloves'), 'Ring,Gloves:dex', T('Pridėtinė fizinė žala atakoms', 'Added physical damage to attacks')),
        G(T('Šarvai', 'Body armour'), 'Body Armour:dex', T('Life ir atsparumai', 'Life and resistances'), T('Bazė kol kas nesvarbi.', 'The base does not matter yet.')),
      ],
      notes: T('Nuodų stiprumas priklauso nuo fizinės smūgio žalos. Ugnis, šaltis ir žaibas ant durklų nuodų nestiprina.', 'Poison strength comes from the physical damage of the hit. Fire, cold and lightning on daggers do not make it stronger.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: daugiau nuodų', 'Act 2: more poison'),
      skills: [
        S('Viper Strike', ['Brutality I', 'Escalating Poison', 'Deadly Poison I']),
        S('Cobra Lash', ['Corrosion', 'Brutality I'], T('Iš tolo, po Viper Strike: iki 31 lygio jis verčia nuodus Necrotic Poison.', 'From range, after Viper Strike: until level 31 it turns poison into Necrotic Poison.')),
        S('Whispers of the Damned', [], T('Prieš didelį būrį. Stealth nenutraukia.', 'Before a big pack. Does not break Stealth.')),
        S('Ethereal Knives', ['Brutality I', 'Rapid Attacks I'], T('Bosams, iš Stealth.', 'For bosses, from Stealth.')),
        S('Shroud', ['Conceal', 'Volatile Shades']),
        S('Jagged Edge', ['Prolonged Duration I']),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Du 16 lygio Skinning Knife su fizine žala', 'Two level 16 Skinning Knives with physical damage'), T('„+1 to Level of all Melee Skills" – pirmas pasirinkimas.', '"+1 to Level of all Melee Skills" comes first.')),
        G(BOOTS, 'Boots:dex', T('15% Movement Speed', '15% Movement Speed')),
        G(RINGS, 'Ring', T('Fizinė žala ir atsparumai', 'Physical damage and resistances')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), 'Body Armour:dex,Helmet:dex', T('Life ir atsparumai', 'Life and resistances'), T('Prieš Jamanra susirink Lightning Resistance.', 'Stack Lightning Resistance before Jamanra.')),
      ],
      notes: T('Trial of the Sekhemas: Assassin → Prospero\'s Blade.', 'Trial of the Sekhemas: Assassin → Prospero\'s Blade.'),
    },
    {
      fromLevel: 31, toLevel: 45, title: T('Act 3: Viper\'s Bite – bosai tirpsta', 'Act 3: Viper\'s Bite, bosses melt'),
      skills: [
        S('Viper Strike', ['Brutality I', 'Escalating Poison', 'Deadly Poison I'], T('Visada pirmas.', 'Always first.')),
        S('Viper\'s Bite', ['Brutality I', 'Corrosion', 'Swift Affliction II'], T('Visada po Viper Strike. Pirmas 9 lygio gem\'as – šitam.', 'Always after Viper Strike. Your first level 9 gem goes here.')),
        S('Ethereal Knives', ['Retreat II', 'Rapid Attacks I', 'Brutality I']),
        S('Whispers of the Damned'),
        S('Shroud', ['Conceal', 'Volatile Shades', 'Cooldown Recovery I']),
        S('Jagged Edge', ['Prolonged Duration I']),
        S('Herald of Plague', [], T('Antras nuolatinis – po +30 Spirit iš The Azak Bog. Išnešioja nuodus po būrį.', 'Second persistent, after the +30 Spirit from The Azak Bog. Spreads poison through the pack.'), 36),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('33 lygio bazės su didele fizine žala', 'Level 33 bases with high physical damage')),
        G(GLOVES, 'Gloves', T('Snakebite arba fizinė žala', 'Snakebite or physical damage'), T('Snakebite leidžia taikiniui turėti dar vieną tavo Poison. Nuo 33 lygio, neprivaloma.', 'Snakebite lets a target carry one more of your Poisons. From level 33, optional.')),
        G(T('Šalmas, šarvai', 'Helmet, body armour'), 'Helmet:dex_int,Body Armour:dex_int', T('Evasion/Energy Shield bazės su life', 'Evasion/Energy Shield bases with life')),
        G(AMULET, 'Amulet', T('+1 to Level of all Melee Skills', '+1 to Level of all Melee Skills')),
      ],
      notes: T('Trial of Chaos: Reaper\'s Touch.', 'Trial of Chaos: Reaper\'s Touch.'),
    },
    {
      fromLevel: 46, toLevel: 60, title: T('Act 4–5: stipresni nuodai', 'Act 4–5: stronger poison'),
      skills: [
        S('Viper Strike', ['Brutality II', 'Escalating Poison', 'Deadly Poison II']),
        S('Viper\'s Bite', ['Brutality II', 'Deadly Poison II', 'Swift Affliction II', 'Culmination I'], T('Culmination stiprėja nuo Viper Strike smūgių.', 'Culmination grows with your Viper Strike hits.')),
        S('Ethereal Knives', ['Retreat II', 'Rapid Attacks II', 'Brutality II'], T('Priskirk 2 set\'ui.', 'Bind it to weapon set 2.')),
        S('Whispers of the Damned', ['Cooldown Recovery II']),
        S('Shroud', ['Conceal', 'Volatile Shades', 'Cooldown Recovery II']),
        S('Jagged Edge', ['Prolonged Duration I']),
        S('Herald of Plague'),
        S('Withering Presence', ['Prolonged Duration II'], T('Trečias nuolatinis – po +40 Spirit Act 5. Veikia tik tada, kai esi matomas.', 'Third persistent, after the +40 Spirit in Act 5. Works only while you are visible.'), 58),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('45 lygio Mail Breaker su fizine žala', 'Level 45 Mail Breakers with physical damage')),
        G(T('Žiedas', 'Ring'), 'Ring', T('Fizinė žala ir „Leech Physical Attack Damage as Mana"', 'Physical damage and "Leech Physical Attack Damage as Mana"'), T('Vieno tokio užtenka.', 'One is enough.')),
        G(T('Kiekvienas šarvas', 'Every armour piece'), 'Body Armour:dex_int', T('Life ir 20%+ vieno atsparumo', 'Life and 20%+ of one resistance')),
      ],
      notes: T('Tuos pačius du durklus priskirk abiem weapon set\'ams. 2 set\'o pasyvus leisk Impale mazgams: Vivisection, Shuriken.', 'Put the same two daggers in both weapon sets. Spend set 2 passives on Impale nodes: Vivisection, Shuriken.'),
    },
    {
      fromLevel: 61, toLevel: 72, title: T('Act 6 ir pirmi žemėlapiai', 'Act 6 and first maps'),
      skills: [
        S('Viper Strike', ['Brutality II', 'Deadly Poison II', 'Escalating Poison', 'Swift Affliction II']),
        S('Viper\'s Bite', ['Brutality II', 'Deadly Poison II', 'Swift Affliction II', 'Culmination II']),
        S('Ethereal Knives', ['Rapid Attacks II', 'Brutality II', 'Retreat II'], T('2 set\'as, tik iš Stealth.', 'Weapon set 2, only from Stealth.')),
        S('Whispers of the Damned', ['Echoing Cry', 'Cooldown Recovery II', 'Magnified Area II']),
        S('Shroud', ['Conceal', 'Cooldown Recovery II', 'Volatile Shades']),
        S('Into The Shadows', ['Conceal', 'Cooldown Recovery II'], T('Ascendancy skill\'as, po trečio bandymo. Suveikia pats.', 'Ascendancy skill, after the third trial. Triggers on its own.'), 66),
        S('Jagged Edge', ['Prolonged Duration I']),
        S('Herald of Plague'),
        S('Withering Presence', ['Prolonged Duration II']),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('61 lygio Cinquedea su 80%+ increased Physical Damage', 'Level 61 Cinquedea with 80%+ increased Physical Damage'), T('Ištraukia vienu Impale daugiau.', 'Extracts one more Impale.')),
        G(T('Atsparumai', 'Resistances'), '', T('75% Fire, Cold, Lightning', '75% Fire, Cold, Lightning'), T('Prieš eidamas giliau į žemėlapius.', 'Before you go deeper into maps.')),
        G(T('Šalmas, šarvai, batai', 'Helmet, body armour, boots'), 'Helmet:dex_int,Body Armour:dex_int,Boots:dex_int', T('Evasion/Energy Shield ir life', 'Evasion/Energy Shield and life'), T('Kol bazės silpnos, life svarbiausia.', 'While the bases are weak, life comes first.')),
        G(RINGS, 'Ring', T('Fizinė žala, Chaos Damage, atsparumai', 'Physical damage, Chaos Damage, resistances')),
      ],
      notes: T('Lizdų eilė su Jeweller\'s Orb: Viper Strike, Viper\'s Bite, Ethereal Knives, Shroud.', 'Socket order for Jeweller\'s Orbs: Viper Strike, Viper\'s Bite, Ethereal Knives, Shroud.'),
    },
    {
      fromLevel: 73, toLevel: 100, title: T('Žemėlapiai su Cospri\'s Will', 'Maps with Cospri\'s Will'),
      skills: [
        S('Viper Strike', ['Brutality II', 'Deadly Poison II', 'Escalating Poison', 'Swift Affliction II', 'Close Combat II']),
        S('Viper\'s Bite', ['Brutality II', 'Deadly Poison II', 'Swift Affliction II', 'Culmination II', 'Arakaali\'s Lust']),
        S('Ethereal Knives', ['Rapid Attacks II', 'Brutality II', 'Longshot II', 'Retreat II'], T('2 set\'as, tik iš Stealth.', 'Weapon set 2, only from Stealth.')),
        S('Whispers of the Damned', ['Echoing Cry', 'Cooldown Recovery II', 'Magnified Area II', 'Reprieve']),
        S('Shroud', ['Conceal', 'Cooldown Recovery II', 'Volatile Shades', 'Beguiling Shades']),
        S('Into The Shadows', ['Conceal', 'Cooldown Recovery II', 'Resilient Shades II']),
        S('Jagged Edge', ['Prolonged Duration I']),
        S('Herald of Plague'),
        S('Ghost Dance', ['Cooldown Recovery II'], T('Vietoj Withering Presence gem\'o: jį dabar duoda patys Cospri\'s Will šarvai.', 'Replaces the Withering Presence gem, which Cospri\'s Will now grants by itself.')),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Apie 300 fizinio DPS kiekvienas, + Level of all Attack Skills', 'About 300 physical DPS each, + Level of all Attack Skills'), T('Cinquedea tinka ilgai, vėliau Storm Dagger arba Ritual Dagger.', 'Cinquedea lasts a long time, later Storm Dagger or Ritual Dagger.')),
        G(T('Šarvai', 'Body armour'), 'Body Armour:dex_int', T('Cospri\'s Will (73 lygis)', 'Cospri\'s Will (level 73)'), T('Withered ant boso nebesibaigia. Gruodžio 16 d. kainavo apie 5 Exalted.', 'Withered on the boss never runs out. Cost about 5 Exalted on December 16.')),
        G(GLOVES, 'Gloves:dex_int', T('Melee Skills lygiai, fizinė žala, life', 'Melee Skill levels, physical damage, life')),
        G(RINGS, 'Ring', T('Fizinė žala, mana leech, atsparumai', 'Physical damage, mana leech, resistances')),
        G(AMULET, 'Amulet', T('Melee Skills lygiai, atsparumai', 'Melee Skill levels, resistances'), T('Cospri\'s Will Fire, Cold ir Lightning atsparumų neduoda.', 'Cospri\'s Will gives no Fire, Cold or Lightning Resistance.')),
      ],
      notes: T('Prieš bosą kelias sekundes pabūk matomas, kad susikrautų Withered, tada pradėk rotaciją.', 'Stay visible next to the boss for a few seconds so Withered stacks up, then start the rotation.'),
    },
  ],
};
