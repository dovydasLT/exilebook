// Endgame loot (character levels 65-100), plus the Conquerors of Wraeclast league from Act 1 onwards.
const T = (lt, en) => ({ lt, en });

const S = {
  notes: 'https://guidesofexile.com/poe2/patch-notes-1-0',
  notesC: 'https://patchbot.io/games/path-of-exile-2/articles/2746-100c-patch-notes',
  ggEnd: 'https://games.gg/path-of-exile-2/guides/path-of-exile-2-endgame-guide/',
  ggBasin: 'https://games.gg/path-of-exile-2/guides/path-of-exile-2-blood-basin-location-reforging-hammer/',
  mxAtlas: 'https://maxroll.gg/poe2/resources/atlas-of-worlds-and-mapping',
  mxExp: 'https://maxroll.gg/poe2/resources/expedition',
  mxBreach: 'https://maxroll.gg/poe2/resources/breach',
  mxAbyss: 'https://maxroll.gg/poe2/resources/abyss',
  mxRitual: 'https://maxroll.gg/poe2/resources/ritual',
  mxDeli: 'https://maxroll.gg/poe2/resources/delirium',
  mobTab: 'https://mobalytics.gg/poe-2/guides/towers-and-tablets',
  mobLeague: 'https://mobalytics.gg/poe-2/guides/conquerors-of-wraeclast-league-mechanic',
  dbLeague: 'https://poe2db.tw/Conquerors_of_Wraeclast_league',
  dbItems: 'https://poe2db.tw/us/Conquerors_of_Wraeclast',
  meta: 'https://metaroad.gg/poe2/walkthroughs/poe2-conquerors-of-wraeclast-league-guide',
  olQuests: 'https://outputlag.com/guides/path-of-exile-2-league-quests-conquerors-battles-knights-sword/',
  olCastles: 'https://outputlag.com/guides/path-of-exile-2-conquerors-of-wraeclast-league-guide-factions-castles/',
  olSupplies: 'https://outputlag.com/guides/path-of-exile-2-how-to-get-supplies-varric-battles/',
  olSevira: 'https://outputlag.com/guides/path-of-exile-2-sevira-sovereign-of-silas-boss-guide/',
  cyLeague: 'https://gamingcy.com/blog/poe-2-conquerors-of-wraeclast-league-guide',
  cyEnd: 'https://gamingcy.com/blog/poe-2-endgame-guide',
  farm: 'https://magicfinder.io/poe2-currency-farming-guide',
  gblurb: 'https://gamerblurb.com/articles/poe-2-10-money-making-guide-best-currency-farms',
  bosses: 'https://pathofexile2guide.com/pinnacle-bosses/',
  maps: 'https://pathofexile2guide.com/atlas/',
  nsXp: 'https://ninthskygames.com/en/poe2/guides/poe2-how-to-reach-level-100',
  nsSekh: 'https://ninthskygames.com/en/poe2/guides/poe2-trial-of-the-sekhemas',
  nsChaos: 'https://ninthskygames.com/en/poe2/guides/poe2-trial-of-chaos',
  tsChaos: 'https://timesaver.gg/guides/poe-2/trial-of-chaos',
  resin: 'https://www.poe2wiki.net/wiki/Sanguar_Resin',
  simul: 'https://guides-factory.com/guides/poe2-delirium-farming-guide',
  basin3: 'https://showgamer.com/en/guides/9574-krov-sredi-skverny-v-path-of-exile-2-prohozhdenie-zadaniya',
};

const TOWN = {
  1: 'Clearfell Encampment', 2: 'The Ardura Caravan', 3: 'Ziggurat Encampment', 4: 'Kingsmarch', 5: 'The Hideaway',
};

// Campaign battles: [area code, act, area level, name, Supplies, Army Power, commander or null, key, extra]
const BATTLES = [
  ['Conquerors_ForestCamp', 1, 5, 'Forest Outpost', 10, 42, 'Tormund, Vanguard Officer', 'Outpost Key'],
  ['Conquerors_Village_Offense', 1, 7, 'Corrupted Hamlet', 35, 80, 'Bortol, Raider Captain', 'Hutch Key'],
  ['Conquerors_NobleCemetery', 1, 8, 'Crimson Cemetery', 40, 81, 'Stenor, the Dusk Bringer + Trivian, the Dawn Caller', 'Crypt Key'],
  ['Conquerors_Village_Defence', 1, 13, 'Threatened Village', 55, 114, null, null],
  ['Conquerors_Prison', 1, 15, 'Ogham Prison', 75, 220, 'Moricar, the Fell Warden', 'Treasury Key'],
  ['Conquerors_Caravan', 2, 20, 'Bandit Caravan', 100, 157, 'Drakkan, Faridun Dekhari', 'Bandit Key'],
  ['Conquerors_FaridunGates', 2, 23, 'Fortified Gate', 125, 261, 'Vornas, the Fell Flame', 'Gate Key',
    T('Reikia siege ginklo.', 'You need a siege weapon.')],
  ['Conquerors_SerpentClan', 2, 24, 'Serpent Clan Stronghold', 125, 288, 'Elzarah, the Cobra Lord', 'Serpent Key'],
  ['Conquerors_WaterTemple', 2, 28, 'Sacred Temple', 150, 306, null, null],
  ['Conquerors_FaridunQimah', 2, 32, 'Arid Reservoir', 200, 395, 'Azmadi, the Faridun Prince', 'Reservoir Key'],
  ['Conquerors_Ziggurat', 3, 35, 'Imperilled Encampment', 225, 340, null, null],
  ['Conquerors_Carver', 3, 38, 'Azak Village', 275, 402, 'Ixlitzi, the Blood Drinker + Jikatzi, the Flesh Tearer', 'Azak Key'],
  ['Conquerors_Picts_Ritual', 3, 40, 'Menacing Ritual Site', 325, 412, 'Rakkar, the Frozen Talon', 'Ritual Key'],
  ['Conquerors_Picts_Village', 3, 44, 'Foreboding Village', 375, 549, 'Lythara, the Wayward Spear', "Cultist's Key"],
  ['Conquerors_LostMen_Ritual', 4, 47, 'Lost Men Ritual Site', 375, 725, 'Tek Bor Gug, the Bonemancer', 'Lost Men Key'],
  ['Conquerors_GoblinCamp', 4, 47, 'Kinfolk Bestiary', 375, 769, 'Gilgakire, the Sand Stalker', 'Kinfolk Key'],
  ['Conquerors_Karui_Defence', 4, 47, 'Embattled Tribe', 375, 761, null, null],
  ['Conquerors_Karui_Offence', 4, 47, 'Raider Village', 475, 801, 'Kaho, the Fallen Chieftain', 'Karui Key'],
  ['Conquerors_QuarryCamp', 5, 55, 'Enslavement Quarry', 500, 789, 'Valen, the Dread Carnifex', 'Quarry Key'],
  ['Conquerors_Lighthouse', 5, 57, 'Twilight Watchtower', 550, 932, 'Pruvius, the Unbroken', 'Watchtower Key'],
  ['Conquerors_EstateSiege', 5, 58, 'Garrisoned Estate', 600, 873, 'Tirox, Gemling Commander', 'Estate Key'],
  ['Conquerors_Temples', 5, 60, 'Heretical Temple', 650, 1231, 'Kyros, the Ruptured', 'Temple Key'],
];

const battleLoot = BATTLES.map(([zone, act, level, name, supplies, power, boss, key, extra]) => ({
  id: 'eg-conq-' + name.toLowerCase().replace(/[^a-z]+/g, '-'),
  zone,
  from: level,
  to: level + 6,
  kind: boss ? 'craft' : 'gear',
  once: true,
  what: boss
    ? T(`${name}: iždas su auksu, daiktais ir Reforging medžiagomis`, `${name}: treasury with gold, gear and Reforging materials`)
    : T(`${name}: Reward Chests stovykloje`, `${name}: Reward Chests in the camp`),
  how: boss
    ? T(
      `Mūšį pradėk pas Varric (${TOWN[act]}): kaina ${supplies} Supplies, nurodyta Army Power ${power}. Nukauk: ${boss}. Iškart paimk ${key} ir atrakink iždą prieš išeidamas.${extra ? ' ' + extra.lt : ''}`,
      `Start the battle from Varric (${TOWN[act]}): it costs ${supplies} Supplies, listed Army Power ${power}. Kill ${boss}, pick up the ${key} at once and open the treasury before you leave.${extra ? ' ' + extra.en : ''}`)
    : T(
      `Mūšį pradėk pas Varric (${TOWN[act]}): kaina ${supplies} Supplies, nurodyta Army Power ${power}. Apgink stovyklą ir prieš išeidamas atidaryk skrynias. Vado su raktu čia nėra.`,
      `Start the battle from Varric (${TOWN[act]}): it costs ${supplies} Supplies, listed Army Power ${power}. Defend the camp and open the chests before you leave. There is no commander with a key here.`),
  good: 2,
  confidence: 'confirmed',
  sources: [S.dbLeague, S.olQuests, S.meta],
}));

const citadels = [
  ['iron', 'MapUberBoss_IronCitadel', 'The Iron Citadel', 'Count Geonor', 'Ezomyte City'],
  ['copper', 'MapUberBoss_CopperCitadel', 'The Copper Citadel', 'Jamanra', 'Faridun City'],
  ['stone', 'MapUberBoss_StoneCitadel', 'The Stone Citadel', 'Doryani', 'Vaal City'],
].map(([id, zone, name, boss, biome]) => ({
  id: `eg-citadel-${id}`, zone, from: 84, to: 100, kind: 'currency', once: false,
  what: T(`${name}: Crisis Fragment, raktas pas Arbiter of Ash`, `${name}: a Crisis Fragment, a key to the Arbiter of Ash`),
  how: T(`Ieškok ${biome} biome. Reikia T15+ Waystone ir turi tik vieną bandymą, todėl imk saugų Waystone. Nukauk: ${boss}. Jei su pačiu Arbiter nekovosi, fragmentą parduok.`,
    `Look in the ${biome} biome. It needs a T15+ Waystone and you get one attempt, so use a safe one. Kill ${boss}. If you will not fight the Arbiter yourself, sell the fragment.`),
  good: 3, confidence: 'confirmed', sources: [S.maps, S.bosses, S.cyEnd],
}));

const castles = [
  ['rathmire', 'Conquerors_Castle_Ezomyte', 'Rathmire Castle', 'Rathmire Vault Key'],
  ['lazarin', 'Conquerors_Castle_Maraketh', 'Lazarin Castle', 'Lazarin Vault Key'],
  ['morukoa', 'Conquerors_Castle_Karui', 'Morukoa Castle', 'Morukoa Vault Key'],
].map(([id, zone, name, key]) => ({
  id: `eg-conq-${id}`, zone, from: 70, to: 100, kind: 'craft', once: false,
  what: T(`${name}: iždas, Sevira's Signet ir belaisvis, kuris tampa Commander`, `${name}: vault, one of Sevira's Signets and a prisoner who becomes a Commander`),
  how: T(`Užimk aplinkines map, atsivesk didelę armiją su siege ginklais ir nukauk pilies valdovą. Paimk ${key}, atrakink iždą ir išlaisvink belaisvį. Tris pilis gali užimti bet kokia tvarka.`,
    `Take the maps around it, bring a large army with siege weapons and kill the castle lord. Pick up the ${key}, open the vault and free the prisoner. You can take the three castles in any order.`),
  good: 3, confidence: 'confirmed', sources: [S.meta, S.olSevira, S.olCastles],
}));

export const loot = [
  // ---- The League during the campaign ----
  {
    id: 'eg-conq-supplies', zone: null, from: 2, to: 60, kind: 'currency', once: false,
    what: T('Supplies Varric mūšiams', "Supplies for Varric's battles"),
    how: T('Act 1-5 zonose ieškok monstrų saugomų Supplies atsargų: nukauk sargybą ir pasiimk. Pritrūkęs grįžk į ankstesnes to akto zonas, kur jų nepaėmei.',
      'In Act 1-5 zones look for Supplies caches guarded by monsters: kill the guards and take them. If you run short, go back to earlier zones of the same act where you skipped some.'),
    good: 2, confidence: 'confirmed', sources: [S.olSupplies, S.meta, S.notesC],
  },
  {
    id: 'eg-conq-basin-a1', zone: 'G1_8', from: 8, to: 15, kind: 'craft', once: true,
    what: T('Reforging Hammer: atrakina Reforging Bench, dar gauni Sanguar Resin ir ginklą', 'Reforging Hammer: unlocks the Reforging Bench, plus Sanguar Resin and a weapon'),
    how: T('Žemėlapyje ieškok „Rite of Blood“, kambarys būna prie išorinės kapo sienos. Paspausk jungiklį ant kolonos šalia, aktyvuok Blood Basin, nukauk Sanguar Acolyte ir nešk Hammer Varric.',
      'Look for "Rite of Blood" on the map, the room sits by an outer wall of the tomb. Use the switch on the pillar outside it, activate the Blood Basin, kill the Sanguar Acolyte and bring the Hammer to Varric.'),
    good: 3, confidence: 'confirmed', sources: [S.ggBasin, S.olQuests, S.meta],
  },
  {
    id: 'eg-conq-upgrade-marks', zone: null, from: 9, to: 35, kind: 'craft', once: false,
    what: T('Sanguar Resin, Thread ir Oil: pakelia pasirinkto modifier tier', 'Sanguar Resin, Thread and Oil: raise the tier of a modifier you choose'),
    how: T('Resin tinka ginklams ir quiver, Thread šarvams ir belt, Oil amulet ir ring. Veikia tik ant daiktų iki item level 35, todėl išleisk juos Act 1-2, o ne taupyk. Gauni iš Varric užduočių ir iždų.',
      'Resin is for weapons and quivers, Thread for armour and belts, Oil for amulets and rings. They only work on items up to item level 35, so spend them in Act 1-2 and do not save them. They come from Varric quests and treasuries.'),
    good: 3, confidence: 'confirmed', sources: [S.resin, S.notesC, S.meta],
  },
  {
    id: 'eg-conq-forgemarks', zone: null, from: 30, to: 64, kind: 'craft', once: false,
    what: T('Crimson Iron, Scarlet Hide, Vermilion Gold: blogą modifier pakeičia kitu', 'Crimson Iron, Scarlet Hide, Vermilion Gold: swap a bad modifier for another one'),
    how: T('Krenta mūšių ižduose. Pažymėk blogiausią gero rare daikto modifier ir naudok Reforging Bench. Rezultatas atsitiktinis ir užsirakina (Fractured), antrą kartą to daikto taip nepakeisi.',
      'Found in battle treasuries. Mark the worst modifier on an otherwise good rare item and use the Reforging Bench. The result is random and locked (Fractured), and you cannot do it again on that item.'),
    good: 2, confidence: 'confirmed', sources: [S.dbItems, S.meta, S.mobLeague],
  },
  ...battleLoot,
  {
    id: 'eg-conq-basin-a2', zone: 'G2_10_2', from: 18, to: 26, kind: 'gear', once: true,
    what: T('Crimson Amulet iš Sanguar Acolyte', 'Crimson Amulet from the Sanguar Acolyte'),
    how: T('Varric užduotis What Lies Sealed. Šoniniuose takuose rask checkpoint prie išsišakojimo, detonatoriumi susprogdink įtartiną sieną ir aktyvuok Blood Basin už jos.',
      'Varric quest What Lies Sealed. On the side paths find a checkpoint by a fork, blow up the suspicious wall with the detonator and activate the Blood Basin behind it.'),
    good: 1, confidence: 'single', sources: [S.ggBasin, 'https://game8.co/games/Path-of-Exile-2/archives/649803'],
  },
  {
    id: 'eg-conq-basin-a3', zone: 'G3_11', from: 41, to: 48, kind: 'gear', once: true,
    what: T('Crimson Amulet ir atsitiktinis grobis iš Sanguar Acolyte', 'Crimson Amulet and random loot from the Sanguar Acolyte'),
    how: T('Varric užduotis Blood Among the Filth. Rask laiptus į Gnawing Alcove, netoli jų būna checkpoint, ir urvo gale aktyvuok Blood Basin.',
      'Varric quest Blood Among the Filth. Find the stairs to the Gnawing Alcove, usually near a checkpoint, and activate the Blood Basin at the back of the cave.'),
    good: 1, confidence: 'confirmed', sources: [S.basin3, S.meta],
  },
  {
    id: 'eg-conq-basin-a4', zone: 'G4_5_2', from: 47, to: 54, kind: 'gear', once: true,
    what: T('Crimson Amulet ir auksas iš Sanguar Acolyte', 'Crimson Amulet and gold from the Sanguar Acolyte'),
    how: T('Varric užduotis Blood Behind Bars. Rask Blood Basin, aktyvuok jį ir nukauk Sanguar Acolyte.',
      'Varric quest Blood Behind Bars. Find the Blood Basin, activate it and kill the Sanguar Acolyte.'),
    good: 1, confidence: 'single', sources: [S.meta, 'https://game8.co/games/Path-of-Exile-2/archives/649876'],
  },
  {
    id: 'eg-conq-basin-a5', zone: 'G5_8_1', from: 56, to: 62, kind: 'gear', once: true,
    what: T('Crimson Amulet iš Sanguar Acolyte', 'Crimson Amulet from the Sanguar Acolyte'),
    how: T('Varric užduotis Blood Beneath the Tombs. Rask Blood Basin, aktyvuok jį ir nukauk Sanguar Acolyte.',
      'Varric quest Blood Beneath the Tombs. Find the Blood Basin, activate it and kill the Sanguar Acolyte.'),
    good: 1, confidence: 'single', sources: [S.meta, 'https://game8.co/games/Path-of-Exile-2/archives/649759'],
  },

  // ---- First maps ----
  {
    id: 'eg-doryani-start', zone: null, from: 64, to: 68, kind: 'vendor', once: true,
    what: T('Book of Specialisation (2 Weapon Set taškai) ir pirmas Waystone', 'Book of Specialisation (2 Weapon Set points) and your first Waystone'),
    how: T('Po The Beast keliauk į The Ziggurat Refuge ir pakalbėk su Doryani. Su duotu Waystone įveik pirmą map ir grįžk pas jį.',
      'After The Beast travel to The Ziggurat Refuge and talk to Doryani. Clear your first map with the Waystone he gives you and go back to him.'),
    good: 3, confidence: 'single', sources: [S.ggEnd],
  },
  {
    id: 'eg-doryani-waystones', zone: null, from: 65, to: 85, kind: 'vendor', once: false,
    what: T('Waystone pas Doryani, vienu tier žemesni už tavo geriausią', 'Waystones from Doryani, one tier below your best'),
    how: T('Pritrūkęs map užsuk pas Doryani į The Ziggurat Refuge: jis parduoda Waystone vienu tier žemesnius už aukščiausią tavo įveiktą map.',
      'When you run out of maps check Doryani in The Ziggurat Refuge: he sells Waystones one tier below the highest map you have completed.'),
    good: 2, confidence: 'single', sources: [S.cyEnd, 'https://mobalytics.gg/poe-2/guides/endgame-atlas-progression-guide'],
  },
  {
    id: 'eg-powerful-bosses', zone: null, from: 65, to: 90, kind: 'currency', once: false,
    what: T('Aukštesnio tier Waystone iš Powerful Map Boss', 'Higher tier Waystones from Powerful Map Bosses'),
    how: T('Atlas rinkis map su Powerful Map Boss ikona: toks bosas visada numeta Waystone vienu tier aukščiau (iki T15). Tai patikimiausias būdas kilti ir nepritrūkti map.',
      'On the Atlas pick maps with the Powerful Map Boss icon: that boss always drops a Waystone one tier higher (up to T15). It is the most reliable way to climb and not run out of maps.'),
    good: 3, confidence: 'confirmed', sources: [S.mxAtlas, S.ggEnd, S.cyEnd],
  },
  {
    id: 'eg-waystone-combine', zone: null, from: 65, to: 85, kind: 'craft', once: false,
    what: T('3 vienodo tier Waystone = 1 aukštesnio tier', '3 Waystones of one tier = 1 of the next tier'),
    how: T("Nereikalingus žemus Waystone po tris dėk į Forgemaster's Bench. Veikia iki T15. T16 gausi tik ant T15 panaudojęs Vaal Orb, ir tai loterija.",
      "Put spare low Waystones three at a time into the Forgemaster's Bench. It works up to T15. T16 only comes from using a Vaal Orb on a T15, and that is a gamble."),
    good: 2, confidence: 'confirmed', sources: [S.ggEnd, S.mxAtlas],
  },
  {
    id: 'eg-t1-t5', zone: null, from: 65, to: 72, kind: 'gear', once: false,
    what: T('T1-T5 map (area level 65-69): pirmi endgame daiktai', 'T1-T5 maps (area level 65-69): first endgame gear'),
    how: T('Eik tiesiai link artimiausio Precursor Tower ir map su bosais, kad tier greitai kiltų. Čia neužsibūk: ieškok life ir trūkstamų resist, kol visi trys bus 75%.',
      'Head straight for the nearest Precursor Tower and maps with bosses so your tier climbs fast. Do not stay long: look for life and missing resists until all three are at 75%.'),
    good: 2, confidence: 'confirmed', sources: [S.ggEnd, S.mxAtlas, S.cyEnd],
  },
  {
    id: 'eg-t6-t10', zone: null, from: 70, to: 79, kind: 'currency', once: false,
    what: T('T6-T10 map (area level 70-74): atsidaro Grand Expedition', 'T6-T10 maps (area level 70-74): Grand Expedition opens up'),
    how: T('Nuo T6 gali eiti į Grand Expedition salas. Kol resist nepilni, naudok Waystone su ne daugiau kaip 5 modifier, kad liktų atsarginių portalų.',
      'From T6 you can enter Grand Expedition islands. Until your resists are capped keep Waystones at 5 modifiers or fewer so you have spare portals.'),
    good: 2, confidence: 'confirmed', sources: [S.ggEnd, S.mxExp, S.cyEnd],
  },
  {
    id: 'eg-t11-t14', zone: null, from: 76, to: 86, kind: 'gear', once: false,
    what: T('T11-T14 map (area level 75-78): raktai į ilgiausius Trials ir geresnės bazės', 'T11-T14 maps (area level 75-78): keys for the longest Trials and better bases'),
    how: T('Nuo area level 75 krenta 4 aukštų Djinn Barya ir 10 kambarių Inscribed Ultimatum. Kelk tier tik tol, kol map įveiki nemirdamas.',
      'From area level 75 you find 4-floor Djinn Barya and 10-room Inscribed Ultimatums. Raise the tier only while you clear maps without dying.'),
    good: 2, confidence: 'confirmed', sources: [S.ggEnd, S.nsSekh, S.nsChaos],
  },
  {
    id: 'eg-t15', zone: null, from: 82, to: 100, kind: 'currency', once: false,
    what: T('T15 map (area level 79): pagrindinė farminimo vieta', 'T15 maps (area level 79): the main place to farm'),
    how: T('Ant kiekvieno Waystone naudok bent Orb of Alchemy, paprastų neleisk. Rarity ir monster rarity ant Waystone naudingiau nei dar daugiau rarity ant daiktų.',
      'Use at least an Orb of Alchemy on every Waystone, never run a plain one. Rarity and monster rarity on the Waystone help more than stacking even more rarity on your gear.'),
    good: 3, confidence: 'confirmed', sources: [S.farm, S.ggEnd, S.mxAtlas],
  },
  {
    id: 'eg-towers', zone: 'MapLostTowers', from: 65, to: 95, kind: 'currency', once: false,
    what: T('Garantuotas Tablet iš Precursor Tower', 'A guaranteed Tablet from a Precursor Tower'),
    how: T('Nueik iki Tower map galo (Lost Towers, Bluff, Mesa, Sinking Spire, Alpine Ridge) ir aktyvuok Precursor Beacon: gausi Tablet ir pamatysi didelę Atlas dalį.',
      'Reach the end of a Tower map (Lost Towers, Bluff, Mesa, Sinking Spire, Alpine Ridge) and activate the Precursor Beacon: you get a Tablet and reveal a large part of the Atlas.'),
    good: 2, confidence: 'confirmed', sources: [S.mobTab, S.mxAtlas],
  },
  {
    id: 'eg-tablets', zone: null, from: 70, to: 100, kind: 'currency', once: false,
    what: T('Tablet prie Waystone: daugiau pasirinktos mechanikos ir grobio', 'Tablets next to the Waystone: more of the mechanic you want and more loot'),
    how: T('Tablet dedi kartu su Waystone: 0-2 modifier duoda 1 vietą, 3-5 dvi, 6 tris. Paprastas Tablet turi 10 panaudojimų. Naudojant vienos mechanikos Tablet krenta daugiau tokių pat.',
      'Tablets go in together with the Waystone: 0-2 modifiers give 1 slot, 3-5 give two, 6 give three. A normal Tablet has 10 uses. Using Tablets of one mechanic drops more of the same.'),
    good: 2, confidence: 'confirmed', sources: [S.mobTab, S.mxAtlas],
  },
  {
    id: 'eg-fortress', zone: null, from: 66, to: 90, kind: 'xp', once: true,
    what: T('Atlas passive taškai: visam medžiui reikia 75', 'Atlas passive points: 75 fill the tree'),
    how: T('Pirmas Tower atidaro Precursor Fortress. Taškus duoda tik Fortress map su Atlas ikona ir užduotys (pagrindinė Legacy of the Precursors), todėl pirmiausia eik ten, o ne į atsitiktines map.',
      'The first Tower opens the Precursor Fortress. Points only come from Fortress maps with an Atlas icon and from quests (the main one is Legacy of the Precursors), so go there first instead of random maps.'),
    good: 3, confidence: 'confirmed', sources: [S.notes, S.ggEnd, S.mxAtlas],
  },

  // ---- Mechanics ----
  {
    id: 'eg-grand-expedition', zone: null, from: 70, to: 100, kind: 'currency', once: false,
    what: T('Grand Expedition currency skrynios: geriausias pradžios farmas', 'Grand Expedition currency chests: the best early farm'),
    how: T('Salos dantytais kraštais, reikia T6+ (geriausia T15) Waystone su Orb of Alchemy. Apžiūrėk visą map, 15 sprogmenų dėk nuo skrynios iki skrynios ir praleisk ilgas pavojingas Remnant grandines.',
      'Islands with jagged edges, you need a T6+ (ideally T15) Waystone with an Orb of Alchemy used on it. Scout the whole map, lay the 15 explosives from chest to chest and skip long risky Remnant chains.'),
    good: 3, confidence: 'confirmed', sources: [S.farm, S.mxExp],
  },
  {
    id: 'eg-expedition-unlock', zone: null, from: 65, to: 75, kind: 'currency', once: true,
    what: T('Expedition atrakinimas ir pirmi Logbook', 'Unlocking Expedition and your first Logbooks'),
    how: T('The Ziggurat Refuge pakalbėk su Expedition žmonėmis ir keliauk į Ruins of Kingsmarch (pietryčiuose nuo starto). Nugalėti bosai duoda Logbook, kurie atidaro daugiau vandenyno.',
      'Talk to the Expedition crew in The Ziggurat Refuge and travel to the Ruins of Kingsmarch (southeast of the start). Beaten bosses give Logbooks that open more of the ocean.'),
    good: 3, confidence: 'confirmed', sources: [S.mxExp, 'https://metaroad.gg/poe2/database/quests/the-grand-expedition'],
  },
  {
    id: 'eg-expedition-buff', zone: null, from: 70, to: 100, kind: 'xp', once: true,
    what: T('Vienkartinis Remnant: +1 passive taškas, +10 Spirit arba +5% elemental resist', 'One-time Remnant: +1 passive point, +10 Spirit or +5% elemental resists'),
    how: T('Per Expedition patikrink kiekvieno Remnant atlygį prieš dėdamas sprogmenis. Pamatęs nuolatinį bonusą imk jį, net jei kova bus sunkesnė.',
      'In Expeditions check the reward on every Remnant before placing explosives. If you see the permanent bonus take it, even if it means a harder fight.'),
    good: 3, confidence: 'single', sources: [S.mxExp],
  },
  {
    id: 'eg-abyss', zone: null, from: 68, to: 100, kind: 'craft', once: false,
    what: T('Abyss: bones, Omens ir currency skrynios', 'Abyss: bones, Omens and currency chests'),
    how: T('Uždaryk visas map duobes: paskutinė gali atidaryti Abyssal Depths, pilną rare monstrų. Tinka beveik bet kuriam buildui. Omen of Light brangus, bet nuo 1.0 Omens krenta rečiau.',
      'Close every pit in the map: the last one can open the Abyssal Depths, full of rare monsters. Works for almost any build. Omen of Light is valuable, but since 1.0 Omens drop less often.'),
    good: 3, confidence: 'confirmed', sources: [S.mxAbyss, S.farm, S.notes],
  },
  {
    id: 'eg-breach', zone: null, from: 72, to: 100, kind: 'gear', once: false,
    what: T('Breach: ring, amulet ir belt iš Genesis Tree', 'Breach: rings, amulets and belts from the Genesis Tree'),
    how: T('Monastery of the Keepers yra į pietus nuo starto. Mušk Hiveborn, rink Hiveblood ir Wombgift, tada išperink juos Genesis Tree: Signet duoda ring, Ornate amulet, Banded belt, Lavish currency.',
      'The Monastery of the Keepers is south of the start. Kill Hiveborn, collect Hiveblood and Wombgifts, then hatch them at the Genesis Tree: Signet gives rings, Ornate amulets, Banded belts, Lavish currency.'),
    good: 2, confidence: 'confirmed', sources: [S.mxBreach, S.farm, S.gblurb],
  },
  {
    id: 'eg-ritual', zone: null, from: 70, to: 100, kind: 'craft', once: false,
    what: T('Ritual: brangūs Omens ir Uniques už Tribute', 'Ritual: valuable Omens and Uniques for Tribute'),
    how: T('Užbaik visus altorius ir po paskutinio reroll pasilik bent 1000 Tribute. Kam neužtenka, spausk Defer: daiktas grįš kitame Ritual pigiau. Visada imk Annulment, Erasure ir Whittling Omens.',
      'Finish every altar and keep at least 1000 Tribute after your last reroll. Defer what you cannot afford: it returns in a later Ritual for less. Always take Annulment, Erasure and Whittling Omens.'),
    good: 2, confidence: 'confirmed', sources: [S.mxRitual, S.farm],
  },
  {
    id: 'eg-delirium', zone: null, from: 78, to: 100, kind: 'currency', once: false,
    what: T('Delirium: Liquid Emotions ir Simulacrum Splinter', 'Delirium: Liquid Emotions and Simulacrum Splinters'),
    how: T('Splinter krenta area level 75+ map (T11+), kai Delirium medyje paimi „Is this about me... or you?“. Nuo 1.0 jie krenta iškart kovos metu, todėl net trumpas Delirium ką nors duoda.',
      'Splinters drop in area level 75+ maps (T11+) once you take "Is this about me... or you?" on the Delirium tree. Since 1.0 they drop during the fight, so even a short Delirium pays something.'),
    good: 2, confidence: 'confirmed', sources: [S.simul, S.mxDeli, S.notes],
  },
  {
    id: 'eg-simulacrum', zone: null, from: 85, to: 100, kind: 'uniques', once: false,
    what: T("Simulacrum: unikalūs jewel (Megalomaniac, Voices) ir Raven's Reflection", "Simulacrum: unique jewels (Megalomaniac, Voices) and Raven's Reflection"),
    how: T('Sudėk 300 Splinter į Simulacrum ir įveik 7 bangas, deliriousness auga nuo 100% iki 200%. Eik tik su tvirtu buildu. Jei dar per sunku, Simulacrum parduok.',
      'Combine 300 Splinters into a Simulacrum and beat 7 waves, deliriousness grows from 100% to 200%. Only go with a sturdy build. If it is still too hard, sell the Simulacrum.'),
    good: 2, confidence: 'confirmed', sources: [S.mxDeli, S.simul, S.bosses],
  },
  {
    id: 'eg-essence', zone: null, from: 65, to: 100, kind: 'craft', once: false,
    what: T('Essences: pigus pradžios uždarbis', 'Essences: cheap early income'),
    how: T('Radęs map Essence, išlaisvink monstrą ir nukauk. Nereikalingas Essences parduok. Perfect Essences atsiranda nuo T8 map.',
      'When a map has an Essence, free the monster and kill it. Sell the Essences you do not need. Perfect Essences start from T8 maps.'),
    good: 2, confidence: 'single', sources: [S.gblurb],
  },

  // ---- Unique maps ----
  {
    id: 'eg-untainted-paradise', zone: 'MapUniqueUntaintedParadise', from: 66, to: 95, kind: 'xp', once: false,
    what: T('Untainted Paradise: labai daug XP, bet daiktai nekrenta', 'Untainted Paradise: a lot of XP, but no item drops'),
    how: T('Reta unikali map prie vandens. Pamatęs ją Atlas būtinai įeik ir išvalyk visą. Geriausia tada, kai iki kito lygio dar daug trūksta.',
      'A rare unique map by the water. If you see it on the Atlas, always go and clear all of it. Best when you still need a lot for the next level.'),
    good: 3, confidence: 'confirmed', sources: [S.mxAtlas, S.maps],
  },
  {
    id: 'eg-castaway', zone: 'MapUniqueCastaway', from: 65, to: 100, kind: 'currency', once: false,
    what: T('Castaway: milžiniškas kiekis aukso', 'Castaway: a huge amount of gold'),
    how: T('Reta unikali map prie vandens: visi daiktai virsta auksu, o aukso randi 500-1000% daugiau. Nukauk Torrek of the Drowned Fleet. Auksas labai praverčia Conquerors kariams ir respec.',
      'A rare unique map by the water: all items turn into gold and you find 500-1000% more of it. Kill Torrek of the Drowned Fleet. The gold is very useful for Conquerors troops and respecs.'),
    good: 3, confidence: 'confirmed', sources: [S.farm, S.maps, 'https://game8.co/games/Path-of-Exile-2/archives/514757'],
  },
  {
    id: 'eg-moment-of-zen', zone: null, from: 65, to: 100, kind: 'uniques', once: false,
    what: T('Moment of Zen: vienas nemokamas unique', 'Moment of Zen: one free unique'),
    how: T('Taiki map be kovos. Pakalbėk su Nameless Seer ir iš jo lango pasirink vieną unique. Prieš imdamas pasitikrink kainas.',
      'A peaceful map with no fighting. Talk to the Nameless Seer and choose one unique from his window. Check prices before you pick.'),
    good: 3, confidence: 'single', sources: [S.mxAtlas, 'https://game8.co/games/Path-of-Exile-2/archives/493451'],
  },
  {
    id: 'eg-vaults-of-kamasa', zone: 'MapUniqueVault', from: 70, to: 100, kind: 'gear', once: false,
    what: T('Vaults of Kamasa: pilna skrynių, be monstrų', 'Vaults of Kamasa: full of chests, no monsters'),
    how: T('Būna Vaal City biome prie The Stone Citadel. Atidaryk skrynias, o kad map užsiskaitytų, atidaryk ir Kamasa iždą.',
      "Found in the Vaal City biome near The Stone Citadel. Open the chests, and open Kamasa's treasury too so the map counts as completed."),
    good: 2, confidence: 'single', sources: [S.maps, 'https://game8.co/games/Path-of-Exile-2/archives/494703'],
  },

  // ---- Bosses ----
  {
    id: 'eg-arbiter-of-ash', zone: 'MapUberBoss_Monolith', from: 78, to: 100, kind: 'uniques', once: false,
    what: T('Arbiter of Ash: Morior Invictus, Prism of Belief, Sacred Flame ir kiti', 'Arbiter of Ash: Morior Invictus, Prism of Belief, Sacred Flame and more'),
    how: T('Pirmai kovai raktus gauni Fortress užduotyje iš Count Geonor ir Doryani. Vėliau reikia 3 Crisis Fragment iš trijų Citadel. Kiekviena pergalė duoda Atlas taškų.',
      'For the first fight the keys come from Count Geonor and Doryani in the Fortress quest. Later you need 3 Crisis Fragments from the three Citadels. Every kill gives Atlas points.'),
    good: 3, confidence: 'confirmed', sources: [S.bosses, S.ggEnd, S.cyEnd],
  },
  {
    id: 'eg-arbiter-of-divinity', zone: 'MapUberBoss_Divinity', from: 82, to: 100, kind: 'uniques', once: false,
    what: T('Arbiter of Divinity: Decree uniques, The Ordained, Immaculate Adherence', 'Arbiter of Divinity: the Decree uniques, The Ordained, Immaculate Adherence'),
    how: T('Origin Spark gausi The Patriarch Halls, Origin Cradle The Matriarch Halls. Sudėk į Origin Core ir eik į The Origin Tower. Pirma kova lengvesnė, tad nebijok pabandyti.',
      'The Origin Spark comes from The Patriarch Halls, the Origin Cradle from The Matriarch Halls. Combine them into an Origin Core and go to The Origin Tower. The first fight is easier, so do not be afraid to try.'),
    good: 3, confidence: 'confirmed', sources: [S.bosses, S.ggEnd, S.mxAtlas],
  },
  ...citadels,
  {
    id: 'eg-xesht', zone: 'BreachDomain_01', from: 85, to: 100, kind: 'uniques', once: false,
    what: T("Xesht: Hand of Wisdom and Action, Xoph's Blood, Skin of the Loyal, The Pandemonius", "Xesht: Hand of Wisdom and Action, Xoph's Blood, Skin of the Loyal, The Pandemonius"),
    how: T('Hive Colony nugalėk It That Was Tul ir It That Was Esh, gausi Breachlord Sac. Padėk jį už Dreamer, Monastery of the Keepers.',
      'Beat It That Was Tul and It That Was Esh in a Hive Colony to get a Breachlord Sac. Place it behind the Dreamer in the Monastery of the Keepers.'),
    good: 2, confidence: 'confirmed', sources: [S.mxBreach, S.bosses],
  },
  {
    id: 'eg-king-in-the-mists', zone: 'RitualLeagueBoss', from: 82, to: 100, kind: 'uniques', once: false,
    what: T('The King in the Mists: Ingenuity, The Burden of Shadows, From Nothing', 'The King in the Mists: Ingenuity, The Burden of Shadows, From Nothing'),
    how: T('Ritual altoriuose aukok Tribute, kol gausi Audience ir Atlas atsiras Crux of Nothingness. Jis visada palieka Head of the King, nešk ją Aoife į Caer Tarth.',
      'Offer Tribute at Ritual altars until you earn an Audience and the Crux of Nothingness appears on the Atlas. He always leaves the Head of the King, bring it to Aoife in Caer Tarth.'),
    good: 2, confidence: 'confirmed', sources: [S.mxRitual, S.bosses],
  },
  {
    id: 'eg-raven-trickster', zone: 'MapUberBoss_Delirium', from: 86, to: 100, kind: 'uniques', once: false,
    what: T("Tangmazu, the Raven Trickster: The Auspex, Horror's Flight, Split Personality", "Tangmazu, the Raven Trickster: The Auspex, Horror's Flight, Split Personality"),
    how: T("Raven's Reflection iš Simulacrum nunešk prie veidrodžio į The Withered Willow. Jei buildas dar silpnas, raktą parduok.",
      "Take Raven's Reflection from a Simulacrum to the Mirror in The Withered Willow. If your build is still weak, sell the key."),
    good: 2, confidence: 'confirmed', sources: [S.mxDeli, S.bosses],
  },
  {
    id: 'eg-kulemak', zone: 'Abyss_Pinnacle', from: 84, to: 100, kind: 'uniques', once: false,
    what: T('Vessel of Kulemak: Grip of Kulemak ir Ancient bones', 'Vessel of Kulemak: Grip of Kulemak and Ancient bones'),
    how: T("Kulemak's Invitation gauni iš Abyssal Depths bosų, naudok ją The Well of Souls. Po pergalės rinkis „Take the Finger“ ir baik, arba vok Lich galią: Grip of Kulemak gaus daugiau modifier, bet kova sunkės.",
      "Kulemak's Invitation comes from the Abyssal Depths bosses, use it at The Well of Souls. After the kill choose \"Take the Finger\" and stop, or steal Lich power: Grip of Kulemak gets more modifiers, but the fight gets harder."),
    good: 2, confidence: 'confirmed', sources: [S.mxAbyss, S.bosses],
  },
  {
    id: 'eg-aberration', zone: 'MapUberBoss_FallenStar', from: 84, to: 100, kind: 'craft', once: false,
    what: T('The Aberration: Starlit Ore ir Twisted Empyrean', 'The Aberration: Starlit Ore and Twisted Empyrean'),
    how: T('Olroth numeta Shattered Triskelion. Sutaisyk ją ant Verisium Anvil ir pakalbėk su Makoru Ruins of Kingsmarch. Kitų mechanikų bosams Atlas taškus sumažino, Expedition jie liko.',
      'Olroth drops the Shattered Triskelion. Repair it at the Verisium Anvil and talk to Makoru in the Ruins of Kingsmarch. Other mechanics had their boss Atlas points cut, Expedition kept them.'),
    good: 2, confidence: 'confirmed', sources: [S.mxExp, S.bosses, S.notes],
  },

  // ---- Trials ----
  {
    id: 'eg-sekhemas-first', zone: 'Sanctum_1', from: 22, to: 35, kind: 'gems', once: true,
    what: T('Uncut Spirit Gem iš Rattlecage, pirmą kartą nukovus', 'Uncut Spirit Gem from Rattlecage on the first kill'),
    how: T("Su Balbala's Barya įveik pirmą Trial of the Sekhemas aukštą. Kartu gausi ir 2 Ascendancy taškus. Nepavykus Barya grįžta, tad bandyk drąsiai.",
      "Beat the first floor of the Trial of the Sekhemas with Balbala's Barya. You also get 2 Ascendancy points. If you fail the Barya comes back, so just try."),
    good: 3, confidence: 'confirmed', sources: [S.notes, S.nsSekh],
  },
  {
    id: 'eg-sekhemas-caches', zone: 'Sanctum_3', from: 65, to: 85, kind: 'currency', once: false,
    what: T('Trial of the Sekhemas skrynios: currency, jewels, Waystone, auksas', 'Trial of the Sekhemas caches: currency, jewels, Waystones, gold'),
    how: T('Area level 60-74 Djinn Barya turi 3 aukštus, 75+ keturis. Rink raktus, o po boso likęs Sacred Water virsta raktais. Ant Relic pirmiausia ieškok Honour Resistance, siek apie 75%.',
      'An area level 60-74 Djinn Barya has 3 floors, 75+ has four. Collect keys, and leftover Sacred Water turns into keys after the boss. On Relics look for Honour Resistance first, aim for about 75%.'),
    good: 2, confidence: 'single', sources: [S.nsSekh],
  },
  {
    id: 'eg-zarokh', zone: 'Sanctum_4', from: 80, to: 100, kind: 'uniques', once: false,
    what: T('Zarokh: unikalūs Relics, Sandstorm Visage, Against the Darkness, Temporalis', 'Zarokh: unique Relics, Sandstorm Visage, Against the Darkness, Temporalis'),
    how: T('Ketvirto aukšto bosas, reikia area level 75+ Djinn Barya. Kiekvienas unique susietas su konkrečiu unikaliu Relic, kurį atsineši į kitą ėjimą. Laikrodžio fazėje surink visus 6 smėlio laikrodžius.',
      'The fourth floor boss, you need an area level 75+ Djinn Barya. Each unique is tied to a specific unique Relic that you bring on a later run. In the clock phase collect all 6 hourglasses.'),
    good: 3, confidence: 'confirmed', sources: [S.nsSekh, S.bosses],
  },
  {
    id: 'eg-chaos-run', zone: 'G3_10_Airlock', from: 65, to: 100, kind: 'runes', once: false,
    what: T('Trial of Chaos: Soul Cores ir currency', 'Trial of Chaos: Soul Cores and currency'),
    how: T('Inscribed Ultimatum krenta bet kur: area level 60-74 duoda 7 kambarius, 75+ dešimt. Iš trijų modifier rinkis tą, kuris mažiausiai kenkia tavo buildui, nes jie kaupiasi. Pralaimėjęs netenki sukaupto atlygio.',
      'Inscribed Ultimatums drop anywhere: area level 60-74 gives 7 rooms, 75+ gives ten. Of the three modifiers take the one that hurts your build least, because they stack. If you fail you lose the stored rewards.'),
    good: 2, confidence: 'confirmed', sources: [S.nsChaos, S.tsChaos],
  },
  {
    id: 'eg-trialmaster', zone: 'G3_10_Airlock', from: 82, to: 100, kind: 'uniques', once: false,
    what: T("The Trialmaster: Glimpse of Chaos, Mahuxotl's Machination, The Adorned, Hateforge", "The Trialmaster: Glimpse of Chaos, Mahuxotl's Machination, The Adorned, Hateforge"),
    how: T('Reikia Cowardly, Deadly ir Victorious Fate, juos numeta kas dešimto kambario bosai. Ėjimą gali tęsti iki 30 kambario ir surinkti visus tris iš karto. Vieną iš penkių uniques jis numeta visada.',
      'You need the Cowardly, Deadly and Victorious Fate, dropped by the bosses of every tenth room. You can extend a run to room 30 and get all three at once. He always drops one of five uniques.'),
    good: 3, confidence: 'confirmed', sources: [S.nsChaos, S.tsChaos, S.bosses],
  },

  // ---- The League in the endgame ----
  {
    id: 'eg-conq-last-bastion', zone: 'Conquerors_Castle_Unclaimed', from: 65, to: 75, kind: 'craft', once: true,
    what: T('Tavo tvirtovė ir frakcija: nuolat ruošiami nauji kariai', 'Your stronghold and faction: a steady supply of troops'),
    how: T('Užimk The Last Bastion į rytus nuo Ziggurat, laimėk Besieged Village ir rinkis Karui, Ezomyte arba Maraketh. Statai už Supplies: map jie pasirodo nukovus bosą ir radus checkpoint.',
      'Take The Last Bastion east of the Ziggurat, win Besieged Village and choose Karui, Ezomyte or Maraketh. You build with Supplies: in maps they show up once the boss is dead and the checkpoints are found.'),
    good: 2, confidence: 'confirmed', sources: [S.meta, S.olCastles, S.notesC],
  },
  {
    id: 'eg-conq-missions', zone: null, from: 68, to: 100, kind: 'currency', once: false,
    what: T('Endgame Conquerors mūšiai: auksas misijos gale', 'Endgame Conquerors battles: gold at the end of each mission'),
    how: T('Nuo 1.0.0c kiekvienos misijos gale map savininkas gauna aukso atsargą, o kariai kainuoja perpus pigiau. Stipresnių Veteran ir Elite karių ieškok Recruitment Outpost.',
      'Since 1.0.0c every mission ends with a gold cache for the map owner, and troops cost half as much. Look for stronger Veteran and Elite troops at Recruitment Outposts.'),
    good: 2, confidence: 'confirmed', sources: [S.notesC, S.cyLeague, S.meta],
  },
  {
    id: 'eg-conq-greater-marks', zone: null, from: 65, to: 100, kind: 'craft', once: false,
    what: T('Greater ir Perfect Forgemark: modifier ne žemesnis nei level 35 arba 50', 'Greater and Perfect Forgemarks: modifiers of at least level 35 or 50'),
    how: T('Greater (Sanguine Iron, Incurable Hide, Auric Gold) krenta nuo level 65, Perfect (Sovereign Iron, Undying Hide, Eternal Gold) nuo 75. Naudok tik ant labai gero daikto arba parduok.',
      'Greater (Sanguine Iron, Incurable Hide, Auric Gold) drops from level 65, Perfect (Sovereign Iron, Undying Hide, Eternal Gold) from 75. Use them only on a very good item or sell them.'),
    good: 3, confidence: 'confirmed', sources: [S.dbItems, S.meta],
  },
  ...castles,
  {
    id: 'eg-conq-sevira', zone: 'Conquerors_Castle_Vampire_Arena', from: 80, to: 100, kind: 'uniques', once: false,
    what: T("Sevira: Pale Sovereign's Demand, Belmund's Bane, Cradle of Blood, Bloodvial of Sevira", "Sevira: Pale Sovereign's Demand, Belmund's Bane, Cradle of Blood, Bloodvial of Sevira"),
    how: T("Reikia visų trijų Sevira's Signet, kiekvienam kartui naujų. Visa jos žala physical, todėl resist nepadės: reikia daug life ar Energy Shield ir armour arba evasion.",
      "You need all three of Sevira's Signets, a fresh set each time. All her damage is physical, so resists do not help: bring a lot of life or Energy Shield plus armour or evasion."),
    good: 3, confidence: 'confirmed', sources: [S.olSevira, S.meta],
  },
  {
    id: 'eg-conq-commanders', zone: null, from: 70, to: 100, kind: 'currency', once: false,
    what: T('Commander: iki trijų, išvalo map už tave', 'Commanders: up to three, they clear maps for you'),
    how: T('Duok karių ir atliekamų Waystone, vėliau pasiimk daiktus. Auksą jie pasilieka, o žuvusius karius turi papildyti pats, todėl siųsk tik su Waystone, kurių tau nereikia.',
      'Give them troops and spare Waystones and collect the items later. They keep the gold and lost troops must be replaced, so only send Waystones you do not need yourself.'),
    good: 2, confidence: 'confirmed', sources: [S.olCastles, S.gblurb, S.mobLeague],
  },
  {
    id: 'eg-conq-hunting-grounds', zone: null, from: 80, to: 100, kind: 'gear', once: false,
    what: T('Hunting Grounds prie tavo frakcijos pilių: map su premijomis', "Hunting Grounds near your faction's castles: bonus maps"),
    how: T('Po Sevira istorijos Atlas ieškok savo frakcijos pilių ir eik į map šalia. Gali gauti Enriched Crimson Amulet, Enriched Bloodstone Amulet, Bat Idol ar Sanguar Essences. Pilies savininkas gauna ir daugiau rarity.',
      'After the Sevira story look on the Atlas for castles your faction holds and run the maps next to them. You can get an Enriched Crimson Amulet, Enriched Bloodstone Amulet, Bat Idol or Sanguar Essences. The castle owner also gets more rarity.'),
    good: 2, confidence: 'confirmed', sources: [S.cyLeague, S.meta, S.olCastles],
  },

  // ---- XP ----
  {
    id: 'eg-xp-90', zone: null, from: 88, to: 100, kind: 'xp', once: false,
    what: T('Greičiausias XP nuo 90 lygio: T15-T16 map su daug monstrų', 'Fastest XP from level 90: T15-T16 maps packed with monsters'),
    how: T('Breach ir Delirium duoda daugiausia monstrų, pridėk pack size ir XP ant Tablet. Rinkis saugius Waystone modifier: viena mirtis kainuoja 10% lygio juostos, todėl išgyventi svarbiau nei skubėti.',
      'Breach and Delirium give the most monsters, add pack size and XP on Tablets. Pick safe Waystone modifiers: one death costs 10% of the level bar, so staying alive matters more than speed.'),
    good: 2, confidence: 'single', sources: [S.nsXp],
  },
  {
    id: 'eg-omen-amelioration', zone: null, from: 85, to: 100, kind: 'xp', once: false,
    what: T('Omen of Amelioration: miręs prarandi 75% mažiau XP', 'Omen of Amelioration: lose 75% less XP when you die'),
    how: T('Pasitaiko tarp Ritual atlygių. Laikyk jį inventory prieš bosą ar sunkią map, ypač kai lygio juosta beveik pilna.',
      'Shows up among Ritual rewards. Keep it in your inventory before a boss or a hard map, especially when your level bar is almost full.'),
    good: 2, confidence: 'confirmed', sources: [S.nsXp, S.mxRitual],
  },
];

const KEY_HINT = T(
  'Pralaužk priešo armiją ir eik gilyn į tvirtovę: vadas paprastai laukia už įtvirtinimų. Jis numeta raktą nuo netoliese esančio iždo. Paimk jį iškart, nes miręs gali jo netekti.',
  'Break the enemy army and push deeper into the fort: the commander usually waits behind the fortifications. He drops the key to a treasury nearby. Take it at once, you can lose it if you die.');
const CHEST_HINT = T(
  'Čia gynyba: laikykis prie savo karių ir atmušk puolimą. Po pergalės stovykloje atidaryk Reward Chests.',
  'This is a defence: stay near your troops and beat the attack. After the win open the Reward Chests in the camp.');
const KEY_SRC = [S.mobLeague, S.olQuests, S.olCastles];
const each = (zones, hint) => Object.fromEntries(zones.map((zone) => [zone, hint]));

export const hints = {
  ...each(BATTLES.filter((b) => b[6]).map((b) => b[0]), { text: KEY_HINT, confidence: 'confirmed', sources: KEY_SRC }),
  ...each(BATTLES.filter((b) => !b[6]).map((b) => b[0]), { text: CHEST_HINT, confidence: 'confirmed', sources: [S.olQuests, S.meta] }),
  // The same battles under a second area code.
  ...each(['Conquerors_Picts_Village2', 'Conquerors_Lighthouse2', 'Conquerors_Docks'], { text: KEY_HINT, confidence: 'confirmed', sources: KEY_SRC }),
  Conquerors_Castle_Vampire_Arena: {
    text: T('Nukovęs Sevira neik pro duris arenos gale, jos grąžina į map pradžią. Praeik pro šalį, iždas yra toliau.',
      'After killing Sevira do not take the door at the end of the arena, it sends you back to the start of the map. Walk past it, the vault is further on.'),
    confidence: 'single', sources: [S.olSevira],
  },
  ...each(['MapLostTowers', 'MapSwampTower', 'MapAlpineRidge', 'MapMesa', 'MapBluff'], {
    text: T('Tikslas yra map gale: ten aktyvuok Precursor Beacon, kuris duoda Tablet ir atidengia dalį Atlas.',
      'The goal is at the end of the map: activate the Precursor Beacon there, it gives a Tablet and reveals part of the Atlas.'),
    confidence: 'confirmed', sources: [S.mobTab, S.mxAtlas],
  }),
  ...each(['MapUberBoss_JadeCitadel', 'MapCavernCity', 'MapDerelictMansion', 'MapVaalVault', 'MapMothersoul_Male', 'MapMothersoul_Female'], {
    text: T('Atsargiai: miręs šios map pakartoti nebegalėsi. Ateik su pilnais resist ir saugiu Waystone.',
      'Careful: if you die you cannot repeat this map. Come with capped resists and a safe Waystone.'),
    confidence: 'confirmed', sources: [S.notes, S.ggEnd],
  }),
};

export const advice = [
  {
    from: 2, to: 60,
    text: T('Varric mūšius daryk, kai tik jie atsidaro: Reforging medžiagos ir daiktai naudingiausi iškart. Prieš mūšį samdyk kuo daugiau karių ir visus išstatyk, nes skaičiuojami tik išstatyti.',
      "Do Varric's battles as soon as they open: the Reforging materials and gear help most right away. Before a battle hire as many troops as you can and place them all, only deployed ones count."),
    sources: [S.olQuests, S.meta],
  },
  {
    from: 64, to: 70,
    text: T('Prieš pirmą map susitvarkyk resist: fire, cold ir lightning po 75%, ir batus su 25-30% movement speed. Po Act 6 turi -60% elemental resist baudą, todėl senų daiktų gali neužtekti.',
      'Before your first map fix your resists: fire, cold and lightning at 75%, and boots with 25-30% movement speed. After Act 6 you have a -60% elemental resist penalty, so your old gear may not be enough.'),
    sources: [S.cyEnd, S.ggEnd],
  },
  {
    from: 65, to: 80,
    text: T('Eiliškumas: pirmas Tower, tada Precursor Fortress map su Atlas ikona, o pakeliui bosai dėl aukštesnių Waystone. Rinkis vieną mechaniką ir taškus dėk į ją. Pradžiai tinka Expedition arba Abyss.',
      'Order: the first Tower, then Precursor Fortress maps with an Atlas icon, with bosses on the way for higher Waystones. Pick one mechanic and put your points there. Expedition or Abyss are good starts.'),
    sources: [S.ggEnd, S.farm, S.mxAtlas],
  },
  {
    from: 65, to: 100,
    text: T('Kiekvienas Waystone modifier duoda daugiau grobio, bet mažiau portalų. Su 6 modifier lieka vienas portalas, tad viena mirtis baigia map. Su silpnais daiktais laikykis 5 ar mažiau.',
      'More Waystone modifiers mean more loot but fewer portals. With 6 modifiers you have one portal, so one death ends the map. With weak gear stay at 5 or fewer.'),
    sources: [S.ggEnd, S.cyEnd],
  },
  {
    from: 65, to: 85,
    text: T('Pirmomis lygos savaitėmis parduok iškart: boss fragmentus, Reforging medžiagas, atliekamus Waystone. Dauguma jų vėliau pinga. Currency keisk per Currency Exchange.',
      'In the first weeks of the league sell right away: boss fragments, Reforging materials, spare Waystones. Most of them get cheaper later. Trade currency on the Currency Exchange.'),
    sources: [S.farm, S.gblurb],
  },
  {
    from: 70, to: 100,
    text: T('Rarity ant daiktų kelk iki maždaug 100-150%, toliau nauda menka. Skrynioms tavo daiktų rarity neveikia, joms svarbu rarity ant Waystone ir Tablet.',
      'Raise rarity on your gear to about 100-150%, more gives little. Your gear rarity does not affect chests, for those you need rarity on the Waystone and Tablets.'),
    sources: [S.farm],
  },
  {
    from: 65, to: 100,
    text: T('Auksas dabar svarbesnis, nes jo reikia Conquerors kariams. Pasilik atsargą prekybai ir respec, o kariams leisk likutį. Aukso duoda iždai, misijų pabaigos ir Tablet su Gold found.',
      'Gold matters more now because Conquerors troops cost it. Keep a reserve for trading and respecs and spend the rest on troops. Treasuries, mission ends and Tablets with Gold found give it.'),
    sources: [S.farm, S.gblurb, S.notesC],
  },
  {
    from: 65, to: 100,
    text: T('Mirtis map (area level 65+) atima 10% lygio juostos, bet paties lygio neprarasi. Ar XP dingsta pinnacle bosų kovose, šaltiniai nesutaria, todėl eik pas juos ką tik pakilęs lygį.',
      'Dying in maps (area level 65+) costs 10% of your level bar, but you never lose the level itself. Sources disagree on whether pinnacle boss fights cost XP, so fight them right after you level up.'),
    sources: [S.nsXp, S.olSevira],
  },
  {
    from: 80, to: 100,
    text: T('Pilną XP gauni tik tada, kai zonos lygis artimas tavo: riba apie 3 + lygis/16. Nuo 90 lygio eik į T15-T16, žemesnės map beveik nebekelia.',
      'You only get full XP when the area level is close to yours: the limit is about 3 + level/16. From level 90 run T15-T16, lower maps barely move the bar.'),
    sources: [S.nsXp],
  },
];
