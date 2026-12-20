// Loot, zone hints and gearing advice for Acts 4-6 (character levels 45-65). Checked 2026-12-20 against 1.0.0c sources.
const T = (lt, en) => ({ lt, en });

const MAXROLL = 'https://maxroll.gg/poe2/getting-started/path-of-exile-2-campaign-guide';
const MAXROLL_LEVELING = 'https://maxroll.gg/poe2/getting-started/comprehensive-league-start-leveling-guide';
const MOBA_A4 = 'https://mobalytics.gg/poe-2/guides/campaign-layout-act-4';
const MOBA_A5 = 'https://mobalytics.gg/poe-2/guides/act-5-campaign-rewards-and-buffs';
const MOBA_CHECKLIST = 'https://mobalytics.gg/poe-2/guides/0-5-campaign-checklist-stats-rewards-skillpoints-and-more';
const MOBA_SECRETS = 'https://mobalytics.gg/poe-2/profile/animeprincess/guides/poe-2-campaign-secrets-hidden-rewards-you-shouldn-t-miss';
const MOBA_LEAGUE = 'https://mobalytics.gg/poe-2/guides/league-mechanic-campaign-reward-cheat-sheet';
const MOBA_WEAPON = 'https://mobalytics.gg/poe-2/guides/campaign-martial-weapon-crafting';
const MOBA_RES = 'https://mobalytics.gg/poe-2/guides/resistances';
const CC = 'https://conquestcapped.com/guides/path-of-exile-2/';
const CC_A4 = `${CC}act-4/`;
const CC_A5 = `${CC}act-5/`;
const CC_A6 = `${CC}act-6/`;
const CC_SPEED = `${CC}campaign-speedrun/`;
const CC_GEAR = `${CC}best-leveling-gear/`;
const CC_WEAPONS = `${CC}best-leveling-weapons/`;
const CC_RES = `${CC}resistances/`;
const CC_LEAGUE = `${CC}league-quests/`;
const GG_A4 = 'https://games.gg/path-of-exile-2/guides/path-of-exile-2-act-4-best-island-order-and-rewards/';
const GG_A56 = 'https://games.gg/path-of-exile-2/guides/path-of-exile-2-act-5-and-6-bosses-and-rewards/';
const GG_QUESTS = 'https://games.gg/path-of-exile-2/guides/all-path-of-exile-2-act-5-quests/';
const GAMERIV_A5 = 'https://gameriv.com/path-of-exile-2-act-5-permanent-bonuses/';
const GAMERIV_A6 = 'https://gameriv.com/path-of-exile-2-act-6-permanent-bonuses/';
const VGTIMES = 'https://vgtimes.ru/guides/178011-prohozhdenie-aktov-5-i-6-v-path-of-exile-2-1.0-vse-lokacii-bossy-i-nagrady.html';
const GAMINGCY = 'https://gamingcy.com/blog/poe-2-act-5-act-6-walkthrough';
const CASSIUS = 'https://gamerblurb.com/articles/poe-2-a-survivor-guide-location-rewards-and-bug-fix';
const PROTOTYPE = 'https://gamerblurb.com/articles/poe-2-discarded-prototype-location-bug-rewards';
const SEAFARER = 'https://gameshorizon.com/guides/path-of-exile-2-how-to-get-and-use-the-seafarers-key/';
const RAT_EATER = 'https://www.gamingdeputy.com/france/path-of-exile-2-rat-eater-soluce/';
const DB = (page) => `https://poe2db.tw/us/${page}`;
// Game data dumps: item drop levels and the item level each modifier tier needs.
const DATA_ITEMS = 'https://repoe-fork.github.io/poe2/base_items.json';
const DATA_MODS = 'https://repoe-fork.github.io/poe2/mods.json';
const DATA_AREAS = 'https://repoe-fork.github.io/poe2/world_areas.min.json';

// The list of first-completion league rewards is from the 0.5.5 league; its author only expects it to hold in 1.0.
const OLD_LEAGUE = T(
  'Anksčiau jį duodavo už pirmą lygos įvykį šioje zonoje. Ar galioja 1.0, nepatvirtinta.',
  'Used to be given for the first league event in this zone. Not confirmed for 1.0.',
);

export const loot = [
  // ---------------------------------------------------------------- Act 4
  {
    id: 'a4-kin-fossilised-formation', zone: 'G4_1_1', from: 45, to: 60, kind: 'gems', once: true,
    what: T("Lesser Jeweller's Orb", "Lesser Jeweller's Orb"),
    how: T(
      'Surask Fossilised Formation prie Abandoned Delving Site ir atidaryk. Orb panaudok savo pagrindiniam skill.',
      'Find the Fossilised Formation at the Abandoned Delving Site and open it. Use the orb on your main skill.',
    ),
    good: 3, confidence: 'confirmed', sources: [MAXROLL, CC_A4, CC_SPEED, MOBA_CHECKLIST],
  },
  {
    id: 'a4-kin-beast-pen', zone: 'G4_1_1', from: 45, to: 56, kind: 'gems', once: true,
    what: T('Uncut Support Gem (Level 4)', 'Uncut Support Gem (Level 4)'),
    how: T('Nukauk retą žvėrį Beast Pen aptvare.', 'Kill the rare beast in the Beast Pen.'),
    good: 2, confidence: 'confirmed', sources: [MAXROLL, CC_A4, MOBA_A4],
  },
  {
    id: 'a4-kin-farm', zone: 'G4_1_1', from: 43, to: 50, kind: 'xp', once: false,
    what: T('Gera vieta pasivyti lygį Act 4 pradžioje', 'Good place to catch up on levels early in Act 4'),
    how: T(
      'Jei salos per sunkios, išvalyk Isle of Kin kelis kartus. Nauja zonos kopija: Ctrl + spragtelėjimas ant waypoint.',
      'If the islands feel too hard, clear Isle of Kin a few times. New instance: Ctrl-click the waypoint.',
    ),
    good: 1, confidence: 'single', sources: [CC_SPEED],
  },
  {
    id: 'a4-warrens-volcanic-nest', zone: 'G4_1_2', from: 45, to: 62, kind: 'gear', once: true,
    what: T('Ruby Ring arba Topaz Ring su gerais modais', 'Ruby Ring or Topaz Ring with good mods'),
    how: T(
      'Volcanic Nest nukauk du retus golemus. Svarbi eilė: pirma žaibo golemas – gausi Ruby Ring, pirma ugnies – Topaz Ring.',
      'Kill the two rare golems in the Volcanic Nest. The order matters: lightning golem first gives a Ruby Ring, fire golem first a Topaz Ring.',
    ),
    good: 3, confidence: 'confirmed', sources: [MOBA_SECRETS, MOBA_CHECKLIST, MAXROLL, CC_A4],
  },
  {
    id: 'a4-kedge-abandoned-ship', zone: 'G4_2_1', from: 45, to: 58, kind: 'currency', once: true,
    what: T("Skrynia, iš kurios gali iškristi Lesser Jeweller's Orb", "A chest that can drop a Lesser Jeweller's Orb"),
    how: T(
      'Užsuk į Abandoned Ship ir atidaryk skrynią. Orb negarantuotas.',
      'Step into the Abandoned Ship and open the chest. The orb is not guaranteed.',
    ),
    good: 2, confidence: 'confirmed', sources: [MAXROLL, MOBA_A4],
  },
  {
    id: 'a4-kedge-gold-cave', zone: 'G4_2_1', from: 45, to: 58, kind: 'currency', once: true,
    what: T('Ola su daug gold', 'A cave full of gold'),
    how: T(
      "Ieškok už Dead Man's Chest, kur guli Torn Map Piece. Šalia būna checkpoint.",
      "Look behind Dead Man's Chest, where the Torn Map Piece lies. It is next to a checkpoint.",
    ),
    good: 1, confidence: 'single', sources: [MOBA_A4],
  },
  {
    id: 'a4-journeys-end-gem', zone: 'G4_2_2', from: 45, to: 58, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (Level 13)', 'Uncut Skill Gem (Level 13)'),
    how: T(
      'Gausi kartu su Dark Mists taškais: nukauk Omniphobia ir pakalbėk su Tujen. Geras pagrindinio skill pakėlimas.',
      'Comes with the Dark Mists points: kill Omniphobia and talk to Tujen. A good upgrade for your main skill.',
    ),
    good: 3, confidence: 'confirmed', sources: [MAXROLL, CC_A4, DB('Act_4')],
  },
  {
    id: 'a4-prison-armoury', zone: 'G4_5_1', from: 45, to: 55, kind: 'gear', once: true,
    what: T('Kambarys, pilnas ginklų ir šarvų', 'A room full of weapons and armour'),
    how: T(
      'Surask užrakintą The Armoury ir patrauk netoliese esančią svirtį. Žiūrėk, ar nėra 45 lygio ginklo bazės tavo build.',
      'Find the locked Armoury and pull the lever nearby. Check it for a level 45 weapon base for your build.',
    ),
    good: 2, confidence: 'confirmed', sources: [MAXROLL, CC_A4, DB('Abandoned_Prison')],
  },
  {
    id: 'a4-whakapanu-crab', zone: 'G4_3_1', from: 45, to: 56, kind: 'gems', once: true,
    what: T('Uncut Support Gem (Level 4)', 'Uncut Support Gem (Level 4)'),
    how: T('Crabshell Cavern oloje nukauk retą krabą.', 'Kill the rare crab in Crabshell Cavern.'),
    good: 2, confidence: 'confirmed', sources: [MAXROLL, CC_A4, MOBA_A4],
  },
  {
    id: 'a4-caverns-clam', zone: 'G4_3_2', from: 45, to: 64, kind: 'gear', once: true,
    what: T('Rare Pearlescent Amulet (visi elemental resistance)', 'Rare Pearlescent Amulet (all elemental resistances)'),
    how: T(
      'Iš Beckoning Clam paimk Humming Pearl ir nunešk Rog į Kingsmarch. Dažnai tai rimtas amuleto pagerinimas.',
      'Take the Humming Pearl from the Beckoning Clam and bring it to Rog in Kingsmarch. Often a real amulet upgrade.',
    ),
    good: 3, confidence: 'confirmed', sources: [MAXROLL, MOBA_CHECKLIST, MOBA_A4, CC_A4],
  },
  {
    id: 'a4-caverns-egg-cave', zone: 'G4_3_2', from: 45, to: 56, kind: 'gems', once: true,
    what: T('Uncut Support Gem', 'Uncut Support Gem'),
    how: T(
      'Nukauk retą monstrą, saugantį Egg Cave. Ji dažniausiai priešingoje pusėje nei Beckoning Clam.',
      'Kill the rare monster guarding the Egg Cave. It is usually on the opposite side from the Beckoning Clam.',
    ),
    good: 1, confidence: 'single', sources: [MOBA_A4],
  },
  {
    id: 'a4-arastas-bells', zone: 'G4_8b', from: 45, to: 65, kind: 'currency', once: true,
    what: T('3 Exalted Orbs ir 3 Regal Orbs', '3 Exalted Orbs and 3 Regal Orbs'),
    how: T(
      'Paskambink abiem auksiniais varpais: Morning Bell (Town Square) duoda Regal, Evening Bell (Cliffside) – Exalted. Pasilik juos kitam ginklui.',
      'Ring both golden bells: the Morning Bell (Town Square) gives the Regals, the Evening Bell (Cliffside) the Exalts. Save them for your next weapon.',
    ),
    good: 3, confidence: 'confirmed', sources: [MAXROLL, MOBA_SECRETS, MOBA_CHECKLIST, CC_A4],
  },
  {
    id: 'a4-arastas-marius', zone: 'G4_8b', from: 46, to: 56, kind: 'vendor', once: false,
    what: T('Servitor Marius – caster daiktai', 'Servitor Marius – caster gear'),
    how: T(
      'Jei žaidi su wand, staff ar Energy Shield, patikrink jo prekes. Pakilęs lygį užsuk dar kartą.',
      'If you use a wand, staff or Energy Shield, check his stock. Look again after a level up.',
    ),
    good: 2, confidence: 'confirmed', sources: [MAXROLL, CC_A4, CC_SPEED],
  },
  {
    id: 'a4-excavation-farm', zone: 'G4_10', from: 46, to: 55, kind: 'xp', once: false,
    what: T('Geras XP prieš Ngakanu ir Act 5', 'Good experience before Ngakanu and Act 5'),
    how: T(
      'Išvalyk visą kelią iki Benedictus, o jei atsilieki lygiais – pakartok.',
      'Clear the whole way down to Benedictus, and repeat it if you are behind on levels.',
    ),
    good: 2, confidence: 'single', sources: [CC_SPEED],
  },
  {
    id: 'a4-ngakanu-abyss', zone: 'G4_11_1b', from: 46, to: 65, kind: 'gems', once: true,
    what: T("Garantuotas Abyss; minimas ir Greater Jeweller's Orb", "Guaranteed Abyss; a Greater Jeweller's Orb is reported"),
    how: T(
      "Užbaik Abyss šioje zonoje. Patį Abyss patvirtina žaidimo duomenys, o Greater Jeweller's Orb – tik Mobalytics sąrašai.",
      "Finish the Abyss in this zone. Game data confirms the Abyss itself; the Greater Jeweller's Orb comes only from Mobalytics lists.",
    ),
    good: 3, confidence: 'single', sources: [DB('Ngakanu'), DATA_AREAS, MOBA_SECRETS, MOBA_LEAGUE],
  },
  {
    id: 'a4-ngakanu-ruhaki', zone: 'G4_11_1b', from: 46, to: 56, kind: 'vendor', once: false,
    what: T('Ruhaki – ginklai ir šarvai', 'Ruhaki – weapons and armour'),
    how: T(
      'Peržvelk prekes prieš Tavakai. Ieškok naujesnės ginklo bazės ir batų su 25% movement speed.',
      'Check the stock before Tavakai. Look for a newer weapon base and boots with 25% movement speed.',
    ),
    good: 2, confidence: 'confirmed', sources: [MAXROLL, CC_A4, CC_SPEED],
  },
  {
    id: 'a4-tribe-meeting-house', zone: 'G4_11_2', from: 46, to: 58, kind: 'gear', once: true,
    what: T('Kelios skrynios prieš akto bosą', 'Several chests before the act boss'),
    how: T('Užsuk į Meeting House, atidaryk skrynias ir tik tada eik pas Tavakai.', 'Open the chests in the Meeting House, then go to Tavakai.'),
    good: 2, confidence: 'confirmed', sources: [MAXROLL, DB('Heart_of_the_Tribe')],
  },
  {
    id: 'a4-kingsmarch-vendors', zone: 'G4_town', from: 45, to: 54, kind: 'vendor', once: false,
    what: T('Batai su 25% movement speed ir naujas ginklas', 'Boots with 25% movement speed and a new weapon'),
    how: T(
      'Dannig turi ginklus ir šarvus, Rog – caster daiktus, flasks, žiedus, amuletus ir charms. Tikrink po kiekvieno lygio nuo 46.',
      'Dannig has weapons and armour; Rog has caster gear, flasks, rings, amulets and charms. Check after every level from 46 on.',
    ),
    good: 3, confidence: 'confirmed', sources: [MAXROLL, MAXROLL_LEVELING, CC_SPEED, CC_A4],
  },
  {
    id: 'a4-kingsmarch-tujen', zone: 'G4_town', from: 46, to: 56, kind: 'vendor', once: false,
    what: T('Tujen – gambling už gold', 'Tujen – gambling for gold'),
    how: T(
      'Verta tik tada, kai turi gold perteklių ir ieškai vieno konkretaus daikto, pvz., naujos ginklo bazės.',
      'Worth it only with spare gold and one specific slot in mind, such as a new weapon base.',
    ),
    good: 1, confidence: 'confirmed', sources: [MAXROLL, MAXROLL_LEVELING, CC_WEAPONS],
  },
  {
    id: 'a4-kingsmarch-currency-exchange', zone: 'G4_town', from: 45, to: 60, kind: 'vendor', once: true,
    what: T('Currency Exchange ir hideout', 'Currency Exchange and a hideout'),
    how: T(
      'Prieš išplaukdamas pakalbėk su Ange (Hostile Takeover), tada nukauk Diamora Singing Caverns zonoje ir grįžk.',
      'Talk to Ange before you sail (Hostile Takeover), then kill Diamora in Singing Caverns and come back.',
    ),
    good: 2, confidence: 'confirmed', sources: [GG_A4, MAXROLL],
  },
  {
    id: 'a4-varric-treasuries', zone: 'G4_town', from: 46, to: 56, kind: 'gear', once: true,
    what: T('3 treasury su loot ir Reward Chests', '3 treasuries of loot and Reward Chests'),
    how: T(
      'Laimėk keturis Varric mūšius iš Kingsmarch (zonų lygis 47). Supplies rinkis iš saugomų caches, po mūšio pasiimk raktą ir atrakink treasury.',
      'Win the four Varric battles from Kingsmarch (area level 47). Gather Supplies from guarded caches, then take the key after a battle and open the treasury.',
    ),
    good: 2, confidence: 'single', sources: [CC_LEAGUE],
  },
  {
    id: 'a4-plunders-point', zone: 'G4_13', from: 48, to: 60, kind: 'currency', once: true,
    what: T('300 Verisium ir Expedition skrynios', '300 Verisium and Expedition chests'),
    how: T(
      'Atsidaro surinkus keturis Torn Map Pieces. Išdėliok sprogmenis, susprogdink ir išgyvenk, o Verisium pasiimk iš Farrow miestelyje.',
      'Opens with the four Torn Map Pieces. Place the explosives, detonate and survive, then take the Verisium from Farrow in town.',
    ),
    good: 2, confidence: 'confirmed', sources: ['https://poe2db.tw/The_Runeseeker', MAXROLL, CC_A4],
  },
  {
    id: 'a4-kin-league-gcp', zone: 'G4_1_1', from: 45, to: 58, kind: 'currency', once: true,
    what: T("Gemcutter's Prism (senesnių lygų sąrašas)", "Gemcutter's Prism (list from older leagues)"),
    how: OLD_LEAGUE, good: 1, confidence: 'old', sources: [MOBA_LEAGUE],
  },
  {
    id: 'a4-kedge-league-exalt', zone: 'G4_2_1', from: 45, to: 58, kind: 'currency', once: true,
    what: T('Exalted Orb (senesnių lygų sąrašas)', 'Exalted Orb (list from older leagues)'),
    how: OLD_LEAGUE, good: 1, confidence: 'old', sources: [MOBA_LEAGUE],
  },
  {
    id: 'a4-prison-league-exalt', zone: 'G4_5_1', from: 45, to: 58, kind: 'currency', once: true,
    what: T('Exalted Orb (senesnių lygų sąrašas)', 'Exalted Orb (list from older leagues)'),
    how: OLD_LEAGUE, good: 1, confidence: 'old', sources: [MOBA_LEAGUE],
  },
  {
    id: 'a4-hinekora-league-chaos', zone: 'G4_4_1', from: 45, to: 58, kind: 'currency', once: true,
    what: T('Chaos Orb (senesnių lygų sąrašas)', 'Chaos Orb (list from older leagues)'),
    how: OLD_LEAGUE, good: 1, confidence: 'old', sources: [MOBA_LEAGUE, MOBA_SECRETS],
  },
  {
    id: 'a4-excavation-league-amulet', zone: 'G4_10', from: 46, to: 58, kind: 'gear', once: true,
    what: T('Rare amuletas (senesnių lygų sąrašas)', 'Rare amulet (list from older leagues)'),
    how: OLD_LEAGUE, good: 1, confidence: 'old', sources: [MOBA_LEAGUE],
  },
  {
    id: 'a4-tribe-league-spirit-gem', zone: 'G4_11_2', from: 46, to: 58, kind: 'gems', once: true,
    what: T('Uncut Spirit Gem (Level 12), senesnių lygų sąrašas', 'Uncut Spirit Gem (Level 12), list from older leagues'),
    how: OLD_LEAGUE, good: 1, confidence: 'old', sources: [MOBA_LEAGUE],
  },

  // ---------------------------------------------------------------- Act 5
  {
    id: 'a5-harbour-fair-marylene', zone: 'G5_1', from: 48, to: 65, kind: 'jewels', once: true,
    what: T('Užrakinta skrynia laive: rare daiktai, minimi 3 rare jewels', 'Locked ship chest: rare items, 3 rare jewels reported'),
    how: T(
      "Nukauk retą Admiral, paimk Seafarer's Key ir toje pačioje zonoje atrakink skrynią laive The Fair Marylene.",
      "Kill the rare Admiral, take the Seafarer's Key and open the trunk on The Fair Marylene in the same zone.",
    ),
    good: 3, confidence: 'confirmed', sources: [MOBA_A5, SEAFARER, CC_A5, VGTIMES],
  },
  {
    id: 'a5-slums-cellars', zone: 'G5_2', from: 48, to: 60, kind: 'gear', once: true,
    what: T("Trys Smuggler's Cellars: žiedas ir du ginklai", "Three Smuggler's Cellars: a ring and two weapons"),
    how: T(
      'Pakeliui į The Cisterns užsuk į rūsius ir atidaryk dėžes. Zonoje nėra waypoint, tad viską padaryk vienu kartu.',
      'Open the crates in the cellars on your way to The Cisterns. The zone has no waypoint, so do it in one run.',
    ),
    good: 2, confidence: 'single', sources: [MOBA_A5, DB('Slums_of_Theopolis')],
  },
  {
    id: 'a5-slums-ursea', zone: 'G5_2', from: 50, to: 65, kind: 'gems', once: true,
    what: T("Ursea: minimas Greater Jeweller's Orb", "Ursea: a Greater Jeweller's Orb is reported"),
    how: T(
      'Nukauk neprivalomą bosą Ursea, Matron of the Slumborn. Apie orb rašo tik vienas autorius, tad garantijos nėra.',
      'Kill the optional boss Ursea, Matron of the Slumborn. Only one author reports the orb, so it is not certain.',
    ),
    good: 2, confidence: 'single', sources: [MOBA_SECRETS],
  },
  {
    id: 'a5-cisterns-rafe-stash', zone: 'G5_3_1', from: 52, to: 65, kind: 'gems', once: true,
    what: T('Uncut Spirit Gem (Level 13) ir kitas loot', 'Uncut Spirit Gem (Level 13) and other loot'),
    how: T(
      "Pirma pakalbėk su Rafe (The Undercroft, Makeshift Prison). Tada grįžk į The Cisterns, sienoje surask jungiklį ir atidaryk Rafe's Stash.",
      "First talk to Rafe (The Undercroft, Makeshift Prison). Then return to The Cisterns, find the switch in the wall and open Rafe's Stash.",
    ),
    good: 3, confidence: 'confirmed', sources: [MOBA_A5, VGTIMES, RAT_EATER, GG_QUESTS],
  },
  {
    id: 'a5-arena-cassius', zone: 'G5_6', from: 49, to: 60, kind: 'gear', once: true,
    what: T('Cassius ekipuotė – keli daiktai iš karto', "Cassius' equipment – several pieces at once"),
    how: T(
      'Surask prie sienos prismeigtą gladiatorių Cassius, the Wounded (žymė „A Survivor...?“) ir pasiimk jo daiktus.',
      'Find the gladiator pinned to a wall, Cassius, the Wounded (marker "A Survivor...?"), and take his gear.',
    ),
    good: 2, confidence: 'confirmed', sources: [CASSIUS, MOBA_A5],
  },
  {
    id: 'a5-pantheon-statues', zone: 'G5_7', from: 49, to: 65, kind: 'uniques', once: true,
    what: T('Galvosūkio skrynia – gali būti unique', 'Puzzle chest – it can hold a unique'),
    how: T(
      'Ring of Statues: pakelk visų aštuonių statulų lazdas. Statula apverčia save ir abi kaimynes, tad tris nuleistas iš eilės sutvarkysi per vidurinę.',
      'Ring of Statues: raise the staffs of all eight statues. A statue flips itself and both neighbours, so fix three lowered in a row through the middle one.',
    ),
    good: 3, confidence: 'confirmed', sources: [CC_A5, MOBA_A5, GAMINGCY, VGTIMES],
  },
  {
    id: 'a5-pantheon-dark-brother', zone: 'G5_7', from: 49, to: 62, kind: 'uniques', once: true,
    what: T('Slaptas kambarys Shrine of the Dark Brother', 'Hidden room: Shrine of the Dark Brother'),
    how: T(
      'Ieškok jungiklio katedros gale. Autorius pats nebuvo tikras, ar iš ten krenta unique.',
      'Look for a switch at the back of a cathedral. The author was not sure whether it drops a unique.',
    ),
    good: 1, confidence: 'single', sources: [MOBA_A5],
  },
  {
    id: 'a5-tombs-cemetery-block', zone: 'G5_8_1', from: 50, to: 60, kind: 'gear', once: true,
    what: T('Karsto skrynia su pasala', 'Coffin chest with an ambush'),
    how: T(
      'Cemetery Block atidaryk karstą, bet pirma pasiruošk: iššoks monstrai.',
      'Open the coffin in the Cemetery Block, but be ready: it springs a trap of monsters.',
    ),
    good: 1, confidence: 'confirmed', sources: [CC_A5, GG_QUESTS, DB('The_Hallowed_Tombs')],
  },
  {
    id: 'a5-crypt-skill-gem', zone: 'G5_8_2', from: 51, to: 65, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (Level 14)', 'Uncut Skill Gem (Level 14)'),
    how: T(
      'Užbaigęs The Blighted pakalbėk su Elwynian ir pasiimk gem pagrindiniam skill.',
      'After finishing The Blighted, talk to Elwynian and take the gem for your main skill.',
    ),
    good: 3, confidence: 'confirmed', sources: [GAMERIV_A5, MOBA_CHECKLIST, GG_A56, VGTIMES],
  },
  {
    id: 'a5-gardens-chests', zone: 'G5_9', from: 50, to: 60, kind: 'gear', once: true,
    what: T('Skrynios Hedge Maze ir Unfinished Match', 'Chests in the Hedge Maze and at the Unfinished Match'),
    how: T(
      'Boso čia nėra, tad pakeliui apeik labirintą ir šachmatų stalą.',
      'There is no boss here, so check the maze and the chess table on the way.',
    ),
    good: 2, confidence: 'confirmed', sources: [CC_A5, GG_QUESTS, DB('Act_5')],
  },
  {
    id: 'a5-gardens-painter', zone: 'G5_9', from: 50, to: 62, kind: 'gear', once: true,
    what: T('Anatolia, the Dawn Artist: galbūt Prismatic Ring', 'Anatolia, the Dawn Artist: maybe a Prismatic Ring'),
    how: T(
      'Nukauk retą tapytoją. Žiedą mini vienas šaltinis ir pats žymi klaustuku.',
      'Kill the rare painter. One source lists the ring and marks it with a question mark.',
    ),
    good: 1, confidence: 'single', sources: [MOBA_A5, DB('Act_5')],
  },
  {
    id: 'a5-estates-wine-cellar', zone: 'G5_10', from: 50, to: 60, kind: 'gear', once: true,
    what: T('Skrynia Wine Cellar rūsyje', 'A chest in the Wine Cellar'),
    how: T('Nulipk laiptais į rūsį ir atidaryk skrynią.', 'Take the stairs down to the cellar and open the chest.'),
    good: 1, confidence: 'confirmed', sources: [CC_A5, MOBA_A5, DB('Act_5')],
  },
  {
    id: 'a5-den-markers', zone: 'G5_4', from: 52, to: 65, kind: 'currency', once: true,
    what: T("5 Rogue's Markers", "5 Rogue's Markers"),
    how: T(
      'Gausi kartu su passive taškais, kai nukausi Armando, the Showman.',
      'You get them together with the passive points for killing Armando, the Showman.',
    ),
    good: 1, confidence: 'confirmed', sources: [GAMERIV_A5, GG_A56, CC_A5],
  },
  {
    id: 'a5-templar-gemling-apparatus', zone: 'G5_11', from: 51, to: 65, kind: 'currency', once: true,
    what: T("Gemling Apparatus: Gemcutter's Prism", "Gemling Apparatus: Gemcutter's Prism"),
    how: T(
      'Panaudok aparatą dvare ir pasiimk daiktą. Prism dėk į pagrindinį skill.',
      'Use the machine in the estate and take the item. Put the Prism into your main skill.',
    ),
    good: 2, confidence: 'single', sources: [MOBA_A5, CC_A5, DB('Estate_of_the_High_Templar')],
  },
  {
    id: 'a5-templar-wealth', zone: 'G5_11', from: 51, to: 62, kind: 'gear', once: true,
    what: T("Dominus' Bedchamber, Exhibit of Wealth ir currency skrynios", "Dominus' Bedchamber, Exhibit of Wealth and currency chests"),
    how: T(
      'Busts vis tiek ieškosi po visą dvarą, tad pakeliui atidaryk spintą miegamajame, stiklines vitrinas ir skrynias.',
      'You search the whole estate for the Busts anyway, so open the bedroom wardrobe, the glass cases and the chests on the way.',
    ),
    good: 2, confidence: 'confirmed', sources: [CC_A5, DB('Estate_of_the_High_Templar'), GG_A56],
  },
  {
    id: 'a5-undercroft-gold', zone: 'G5_12', from: 52, to: 62, kind: 'currency', once: true,
    what: T("Smuggler's Stash – skrynia su daug gold", "Smuggler's Stash – a chest with a lot of gold"),
    how: T(
      'Ieškok jos eidamas pas Rafe. Gold pravers naujiems flasks ir ginklui.',
      'Look for it on the way to Rafe. The gold helps with new flasks and a weapon.',
    ),
    good: 2, confidence: 'single', sources: [MOBA_A5, DB('Act_5')],
  },
  {
    id: 'a5-cradle-office', zone: 'G5_13', from: 52, to: 62, kind: 'gear', once: true,
    what: T("Skrynia Oriana's Office kabinete", "A chest in Oriana's Office"),
    how: T(
      "Pakeliui pas Paulius užsuk į Oriana's Office. Children's Library perskaityk Twilight Doctrine – duos šiek tiek XP.",
      "Stop at Oriana's Office on the way to Paulius. In the Children's Library read the Twilight Doctrine for a little experience.",
    ),
    good: 1, confidence: 'confirmed', sources: [CC_A5, MOBA_A5, DB('Act_5')],
  },
  {
    id: 'a5-procession-currency', zone: 'G5_14', from: 53, to: 64, kind: 'currency', once: true,
    what: T('Currency skrynios', 'Currency chests'),
    how: T(
      'Apžiūrėk zoną prieš Nero. Anksčiau kai kurios skrynios neatsidarydavo, bet 1.0.0c tai sutvarkė.',
      'Look around the zone before Nero. Some chests would not open at first, but 1.0.0c fixed that.',
    ),
    good: 2, confidence: 'single', sources: [GG_A56],
  },
  {
    id: 'a5-terraces-bells', zone: 'G5_15', from: 53, to: 65, kind: 'currency', once: true,
    what: T('Trys varpai: Orb of Chance, Orb of Alchemy, Greater Regal Orb', 'Three bells: Orb of Chance, Orb of Alchemy, Greater Regal Orb'),
    how: T(
      'Surask ir paskambink visais Tolling Bells. Greater Regal pasilik geram ginklui prieš maps.',
      'Find and ring all the Tolling Bells. Keep the Greater Regal for a good weapon before maps.',
    ),
    good: 3, confidence: 'single', sources: [MOBA_A5, CC_A5, DB('Act_5')],
  },
  {
    id: 'a5-square-bureaus', zone: 'G5_16', from: 54, to: 64, kind: 'gear', once: true,
    what: T('Twilight Bureaus – skrynios prieš bosą', 'Twilight Bureaus – chests before the boss'),
    how: T('Atidaryk jas prieš eidamas pas Lumerius.', 'Open them before you go to Lumerius.'),
    good: 1, confidence: 'confirmed', sources: [CC_A5, DB('Act_5')],
  },
  {
    id: 'a5-side-zones-farm', zone: 'G5_8_2', from: 50, to: 58, kind: 'xp', once: false,
    what: T('XP, jei atsilieki lygiais', 'Experience if you are behind on levels'),
    how: T(
      'Iki galo išvalyk Blighted Crypt, The Grand Arena ir Den of Pleasure (56–59 lygio zonos, visos su waypoint). Ten pat ir permanent atlygiai.',
      'Fully clear the Blighted Crypt, The Grand Arena and the Den of Pleasure (area levels 56-59, all with a waypoint). The permanent rewards are there too.',
    ),
    good: 2, confidence: 'single', sources: [CC_SPEED, GG_A56],
  },
  {
    id: 'a5-varric-treasuries', zone: 'G5_town', from: 53, to: 65, kind: 'gear', once: true,
    what: T('4 treasury su loot', '4 treasuries of loot'),
    how: T(
      'Laimėk keturis Varric mūšius iš The Hideaway (zonų lygis 55–60) ir raktais atrakink treasury. Prieš mūšį pasisamdyk visus galimus karius.',
      'Win the four Varric battles from The Hideaway (area levels 55-60) and open the treasuries with the keys. Hire every troop you can before a battle.',
    ),
    good: 2, confidence: 'single', sources: [CC_LEAGUE],
  },

  // ---------------------------------------------------------------- Act 6 and getting ready for maps
  {
    id: 'a6-asala-kaladi', zone: 'G6_2', from: 56, to: 65, kind: 'uniques', once: true,
    what: T('Pasirenki unique daiktą', 'Your pick of a unique item'),
    how: T(
      'Surask Serene Interloper, išlaisvink Kaladi, the Water Priestess ir pakalbėk su ja. Pasirinkimą mini vienas šaltinis, pačią Kaladi – keli.',
      'Find the Serene Interloper, free Kaladi, the Water Priestess and talk to her. One source describes the choice; several confirm Kaladi herself.',
    ),
    good: 3, confidence: 'single', sources: [GAMERIV_A6, VGTIMES, CC_A6, DB('Asalas_Dream')],
  },
  {
    id: 'a6-dreams-farm', zone: 'G6_1', from: 55, to: 63, kind: 'xp', once: false,
    what: T('XP prieš The Beast', 'Experience before The Beast'),
    how: T(
      'Kartok tris sapnų zonas (visos 61 lygio, su waypoint). Jei trūksta resistance, rinkis Tavakai: jis daro daugiausia physical žalos.',
      'Repeat the three dream zones (all level 61, with waypoints). If your resistances are low, pick Tavakai: he deals mostly physical damage.',
    ),
    good: 2, confidence: 'single', sources: [CC_SPEED, CC_A6],
  },
  {
    id: 'a6-weapon-base', zone: 'G6_1', from: 58, to: 65, kind: 'craft', once: false,
    what: T('Ginklų bazės paskutiniam kampanijos craft', 'Weapon bases for your last campaign craft'),
    how: T(
      'Nuo item level 60 atsidaro aukštesnė flat ir % physical damage pakopa, o čia viskas krenta 61 lygio. Rink baltas ir magic savo ginklo bazes.',
      'From item level 60 a higher tier of flat and % physical damage opens, and everything here drops at 61. Collect white and magic bases of your weapon type.',
    ),
    good: 2, confidence: 'confirmed', sources: [DATA_MODS, DB('Corrupted_Expanse'), CC_WEAPONS],
  },
  {
    id: 'a6-domain-essences', zone: 'G6_6_1', from: 57, to: 65, kind: 'craft', once: true,
    what: T('Essences pakeliui pas The Beast', 'Essences on the way to The Beast'),
    how: T(
      'Atidaryk visus Essence kristalus. Essence prideda garantuotą modą, tad tinka trūkstamam resistance ar ginklo damage.',
      'Open every Essence crystal. An Essence adds a guaranteed mod, so use it for a missing resistance or weapon damage.',
    ),
    good: 3, confidence: 'confirmed', sources: [CC_A6, VGTIMES, GAMERIV_A6, DB('Domain_of_the_Beast')],
  },
  {
    id: 'a6-nexus-chests', zone: 'G6_6_2', from: 58, to: 65, kind: 'gear', once: true,
    what: T('Strongboxes ir The Beast skrynia', "Strongboxes and The Beast's loot chest"),
    how: T(
      'Nukovęs The Beast neišskubėk: pirma atidaryk boso skrynią ir strongboxes, tik tada keliauk toliau su Doryani.',
      'Do not rush off after killing The Beast: open the boss chest and the strongboxes first, then move on with Doryani.',
    ),
    good: 3, confidence: 'confirmed', sources: [CC_A6, VGTIMES, GAMERIV_A6, DB('Nexus_of_Nightmare')],
  },
];

export const hints = {
  // Act 4
  G4_1_1: {
    text: T(
      'Nuo prieplaukos eik į priešingą pusę. Volcanic Warrens ir Primal Arena (The Blind Beast) dažniausiai būna prie tolimiausios sienos.',
      'Walk away from the dock. Volcanic Warrens and the Primal Arena (The Blind Beast) are usually along the far wall.',
    ),
    confidence: 'single', sources: [MOBA_A4],
  },
  G4_1_2: {
    text: T(
      'Čia lengva pasiklysti. Bosas dažniausiai priešingoje pusėje nei įėjimas, o prieš Volcanic Nest būna checkpoint.',
      'Easy to get lost here. The boss is usually on the side opposite the entrance, and the Volcanic Nest has a checkpoint in front of it.',
    ),
    confidence: 'single', sources: [MOBA_A4],
  },
  G4_2_1: {
    text: T(
      "Sek taku iki kito salos galo, ten Journey's End. Prie šoninių vietų būna checkpoint; prie vieno jų – Dead Man's Chest su Torn Map Piece.",
      "Follow the path to the other end of the island, where Journey's End is. Side spots usually have a checkpoint outside; Dead Man's Chest with the Torn Map Piece is at one of them.",
    ),
    confidence: 'single', sources: [MOBA_A4],
  },
  G4_2_2: {
    text: T(
      'Ilga vingiuota zona: bosas dažniausiai toliausiai nuo įėjimo. Nukovęs Hartlin panaudok Karui Totems, kitaip Omniphobia nepasirodys.',
      'A long winding zone: the boss is usually furthest from the entrance. After Hartlin, use the Karui Totems, or Omniphobia will not appear.',
    ),
    confidence: 'single', sources: [MOBA_A4, MAXROLL],
  },
  G4_3_1: {
    text: T(
      'Paprasto ženklo, kur Singing Caverns, nėra, tad teks paklaidžioti. Išnaudok tai XP ir pasiimk Torn Map Piece iš Petrified Pirate.',
      'There is no simple tell for Singing Caverns, so expect to wander. Use it for experience and grab the Torn Map Piece from the Petrified Pirate.',
    ),
    confidence: 'single', sources: [MOBA_A4],
  },
  G4_3_2: {
    text: T(
      'Zona apskritimo ar rombo formos, bosas dažniausiai kitoje pusėje. Pas Diamora eik su Thawing Charm, o po kovos išlaisvink Matiki – jis atrakina Eye of Hinekora.',
      'The zone is a ring or diamond with the boss usually on the far side. Wear a Thawing Charm for Diamora, then free Matiki: he unlocks the Eye of Hinekora.',
    ),
    confidence: 'confirmed', sources: [MOBA_A4, MAXROLL, CC_A4],
  },
  G4_4_1: {
    text: T(
      'Vienas vingiuotas kelias su trimis išbandymais. Po trečio jis išsišakoja: viena šaka veda į The Silent Hall (mana), kita į Halls of the Dead.',
      'One winding path with three tests. After the third it splits: one branch leads to The Silent Hall (mana), the other to Halls of the Dead.',
    ),
    confidence: 'confirmed', sources: [MOBA_A4, CC_SPEED, MAXROLL],
  },
  G4_4_2: {
    text: T(
      'Įsivaizduok aukštą stačiakampį: trys totemai dažniausiai jo kampuose. Laikykis kairės sienos, o radęs pirmą totemą – eik ta pačia siena toliau.',
      'Picture a tall rectangle: the three totems are usually in its corners. Hug the left wall, and after the first totem keep to the same wall.',
    ),
    confidence: 'single', sources: [MOBA_A4],
  },
  G4_5_1: {
    text: T(
      'Chapel Key iškrenta iš atsitiktinio monstro, tad valyk zoną, kol jį gausi. The Chapel dažniausiai pakeliui į Solitary Confinement.',
      'The Chapel Key drops from a random monster, so clear until you have it. The Chapel is usually on the way down to Solitary Confinement.',
    ),
    confidence: 'single', sources: [MOBA_A4, CC_SPEED],
  },
  G4_5_2: {
    text: T(
      'Zona tiesi: laikykis sienos, į kurią daužosi bangos, ir prieisi bosą.',
      'A linear zone: hug the wall that the waves crash into and you reach the boss.',
    ),
    confidence: 'single', sources: [MOBA_A4],
  },
  G4_7: {
    text: T(
      'Vienas ilgas kelias iki boso, pasiklysti sunku. Corpse Nest su Torn Map Piece būna šalia checkpoint.',
      'One long road to the boss, so it is hard to get lost. The Corpse Nest with the Torn Map Piece is beside a checkpoint.',
    ),
    confidence: 'single', sources: [MOBA_A4],
  },
  G4_8b: {
    text: T(
      'Iš miesto išeik į pakrantės ruožą. Varpai dažniausiai priešingose jo pusėse, prie vieno yra checkpoint. Tada pagrindiniu keliu eik pas Torvian.',
      'Leave the town for the coastal ridge. The bells are usually on opposite sides of it, one by a checkpoint. Then take the main path to Torvian.',
    ),
    confidence: 'single', sources: [MOBA_A4],
  },
  G4_10: {
    text: T(
      'Du dideli blokai, sujungti maža aikštele, kur dažniausiai yra checkpoint. Laikykis vienos sienos: bosas būna antro bloko pakraštyje.',
      'Two big blocks joined by a small square that usually has a checkpoint. Hug one wall: the boss is at the edge of the second block.',
    ),
    confidence: 'single', sources: [MOBA_A4],
  },
  G4_11_1b: {
    text: T(
      'Perėjęs didelį pastatą ir tvoros vartus, surask zonos kraštą ir sek juo – dažniausiai jis atveda tiesiai į Heart of the Tribe.',
      'Go through the large building and the gate in the fence, then find the edge of the zone and follow it. It usually leads straight to Heart of the Tribe.',
    ),
    confidence: 'single', sources: [MOBA_A4],
  },
  G4_11_2: {
    text: T(
      'Dažniausiai reikia eiti į šiaurę. Pamatęs checkpoint, eik į priešingą pusę nuo jo.',
      'Usually head north. When you see a checkpoint, walk in the opposite direction from it.',
    ),
    confidence: 'single', sources: [MOBA_A4],
  },
  // Act 5
  G5_1: {
    text: T(
      'Tikslas – miesto sienos: ten išlaisvini Cedrus ir kausiesi su Odyg. Checkpoint būna ir prie Admiral, ir prie laivo The Fair Marylene.',
      'Head for the city walls, where you free Cedrus and fight Odyg. There is usually a checkpoint near both the Admiral and The Fair Marylene.',
    ),
    confidence: 'confirmed', sources: [CC_SPEED, CC_A5, SEAFARER],
  },
  G5_2: {
    text: T(
      'Vienintelė Act 5 kovos zona be waypoint. Nepalik jos pusiaukelėje – ieškok kopėčių žemyn į The Cisterns.',
      'The only Act 5 combat zone without a waypoint. Do not leave halfway: look for the ladder down to The Cisterns.',
    ),
    confidence: 'confirmed', sources: [CC_A5, GAMINGCY, VGTIMES, GG_QUESTS],
  },
  G5_3_1: {
    text: T(
      "Waterwheel stovi vandens kanaluose ir pažymėtas žemėlapyje. Rafe's Stash jungiklio ieškok sienose netoli waypoint (žymė neryški).",
      "The Waterwheel stands in the water channels and is marked on the map. Look for the Rafe's Stash switch on the walls near the waypoint (the marker is faint).",
    ),
    confidence: 'single', sources: [CC_SPEED, RAT_EATER],
  },
  G5_5: {
    text: T(
      'Du išėjimai: The Grand Arena ir Eternal Pantheon. Iškviesk Cedrus ir pirma padaryk The Grand Arena – tai aklavietė su 2 taškais.',
      'Two exits: The Grand Arena and Eternal Pantheon. Summon Cedrus and do The Grand Arena first; it is a dead end with 2 points.',
    ),
    confidence: 'confirmed', sources: [CC_SPEED, GG_A56, GAMINGCY],
  },
  G5_6: {
    text: T(
      'Cassius – vienintelis prie sienos prismeigtas gladiatorius, kiti vaikšto. Jei žymė neužsiskaito, sukurk naują zonos kopiją.',
      'Cassius is the only gladiator pinned to a wall; the others roam. If the marker does not complete, make a new instance.',
    ),
    confidence: 'single', sources: [CASSIUS],
  },
  G5_8_1: {
    text: T(
      'Prieš Gardens of Cecilia surask šoninį kelią į Blighted Crypt: ten vienintelis šio akto Spirit. Monstrai ten dviem lygiais aukštesni.',
      'Before Gardens of Cecilia, find the side path to the Blighted Crypt: the only Spirit of the act. Monsters there are two levels higher.',
    ),
    confidence: 'confirmed', sources: [CC_SPEED, GG_A56, VGTIMES],
  },
  G5_10: {
    text: T(
      "Į Den of Pleasure pateksi iš čia arba iš The Undercroft. Viduje pirma Valora (Madam's Quarters), tada Armando (Theater of Flesh).",
      "You can enter the Den of Pleasure from here or from The Undercroft. Inside, beat Valora (Madam's Quarters) first, then Armando (Theater of Flesh).",
    ),
    confidence: 'confirmed', sources: [CC_A5, GAMERIV_A5, GG_QUESTS],
  },
  G5_11: {
    text: T(
      'Keturi Busts: po du kiekviename aukšte, žemėlapyje pažymėti žaliais šauktukais. Nešk juos į The Dining Hall pas Siro.',
      'Four Busts, two per floor, marked with green exclamation marks on the map. Take them to The Dining Hall for Siro.',
    ),
    confidence: 'single', sources: [GG_QUESTS, CC_A5],
  },
  G5_12: {
    text: T(
      "Makeshift Prison su Rafe dažniausiai viename iš zonos kampų. Pakalbėk su juo: be to negausi Rafe's Stash The Cisterns zonoje.",
      "The Makeshift Prison with Rafe is usually in one of the corners of the zone. Talk to him, or you cannot get Rafe's Stash in The Cisterns.",
    ),
    confidence: 'single', sources: [RAT_EATER, GG_QUESTS],
  },
  G5_14: {
    text: T(
      'Nero turi labai didelį lightning resistance. Jei žaidi žaibais, kovai pasiruošk kitą damage tipą.',
      'Nero has very high lightning resistance. If you play lightning, bring another damage type for the fight.',
    ),
    confidence: 'confirmed', sources: [GAMINGCY, CC_A5, VGTIMES],
  },
  G5_16: {
    text: T(
      'Prieš Lumerius pirma pasikelk lightning resistance iki 75%, tada fire. Jo smūgių į žemę neblokuok – išsiridenk.',
      'For Lumerius, cap lightning resistance first, then fire. Dodge his ground slams; they cannot be blocked.',
    ),
    confidence: 'confirmed', sources: [GG_A56, GAMINGCY, CC_A5],
  },
  // Act 6
  G6_1: {
    text: T(
      "Čia visi trys sapnų įėjimai, o vėliau The Hooded One atidaro Oriana's Dream. Radęs sapną iškart pasiimk jo waypoint.",
      "All three dream entrances are here, and later the Hooded One opens Oriana's Dream. Take each dream's waypoint as soon as you find it.",
    ),
    confidence: 'confirmed', sources: [CC_SPEED, GAMINGCY, GAMERIV_A6],
  },
  G6_2: {
    text: T(
      'Asala daro daugiausia cold žalos, tad pasikelk cold resistance. Po boso atidaryk Cocoon ir pakalbėk su ja, kitaip quest neužsiskaitys.',
      'Asala deals mostly cold damage, so raise cold resistance. After the boss open the Cocoon and talk to her, or the quest does not count.',
    ),
    confidence: 'confirmed', sources: [CC_A6, VGTIMES, GAMERIV_A6],
  },
  G6_3: {
    text: T(
      'Doryani kaitalioja fire ir lightning. Discarded Prototype gali nepasirodyti (žaidėjai praneša apie klaidą), tad ilgai jo neieškok.',
      'Doryani alternates fire and lightning. The Discarded Prototype may not spawn (players report a bug), so do not search for long.',
    ),
    confidence: 'confirmed', sources: [CC_A6, VGTIMES, PROTOTYPE],
  },
  G6_4: {
    text: T(
      'Tavakai daro daugiausia physical žalos: padeda armour ir life. Geras pirmas sapnas, jei resistance dar žemi.',
      'Tavakai deals mostly physical damage, so armour and life help. A good first dream if your resistances are still low.',
    ),
    confidence: 'confirmed', sources: [CC_A6, VGTIMES],
  },
  G6_5: {
    text: T(
      'Oriana laukia Church of the Fractured. Jei kova su ja labai užsitęsia, prieš The Beast pirma pasigerink ginklą.',
      'Oriana waits in the Church of the Fractured. If she takes very long to kill, upgrade your weapon before The Beast.',
    ),
    confidence: 'confirmed', sources: [CC_SPEED, GAMINGCY, GAMERIV_A6],
  },
  G6_6_1: {
    text: T(
      'Pakeliui pas The Beast stovi Essence kristalai. Atidaryk juos ir pasigerink daiktus dar prieš bosą.',
      'Essence crystals stand along the way to The Beast. Open them and upgrade your gear before the boss.',
    ),
    confidence: 'confirmed', sources: [CC_SPEED, CC_A6, VGTIMES],
  },
  G6_6_2: {
    text: T(
      'The Beast turi tris fazes: pradžioje daugiausia physical, vėliau fire, cold ir lightning. Ateik su 75% visų trijų resistance ir pilnais flasks.',
      'The Beast has three phases: mostly physical at first, then fire, cold and lightning. Come with all three resistances at 75% and full flasks.',
    ),
    confidence: 'confirmed', sources: [GG_A56, GAMINGCY, CC_A6],
  },
};

export const advice = [
  {
    from: 45, to: 50,
    text: T(
      "Act 4 salų eilė dėl loot: 1) Isle of Kin + Volcanic Warrens (Lesser Jeweller's Orb, support gem, Greater Rune, žiedas); 2) Kedge Bay + Journey's End (2 taškai, 13 lygio gem); 3) Abandoned Prison (Armoury, flask bonusas, amuletas); 4) Whakapanu + Singing Caverns (amuletas iš Rog, atrakina Eye of Hinekora).",
      "Act 4 island order for loot: 1) Isle of Kin + Volcanic Warrens (Lesser Jeweller's Orb, support gem, Greater Rune, ring); 2) Kedge Bay + Journey's End (2 points, level 13 gem); 3) Abandoned Prison (Armoury, flask bonus, amulet); 4) Whakapanu + Singing Caverns (amulet from Rog, unlocks the Eye of Hinekora).",
    ),
    sources: [CC_A4, MAXROLL, GG_A4, MOBA_A4],
  },
  {
    from: 46, to: 54,
    text: T(
      'Toliau: 5) Shrike Island (resistance žiedas); 6) Eye of Hinekora + Halls of the Dead (mana, tatuiruotės, 2 taškai); 7) Arastas + The Excavation (6 orbs iš varpų, Marius); 8) Ngakanu + Heart of the Tribe (Abyss, Ruhaki, Tavakai). Per sunku? Palik bosą, padaryk kitą salą ir grįžk.',
      'Then: 5) Shrike Island (resistance ring); 6) Eye of Hinekora + Halls of the Dead (mana, tattoos, 2 points); 7) Arastas + The Excavation (6 orbs from the bells, Marius); 8) Ngakanu + Heart of the Tribe (Abyss, Ruhaki, Tavakai). Too hard? Leave the boss, do another island and come back.',
    ),
    sources: [CC_A4, MAXROLL, GG_A4, MOBA_A4],
  },
  {
    from: 45, to: 52,
    text: T(
      'Iš Shrike Island imk žiedą su tuo resistance, kurio labiausiai trūksta. Iš tatuiruočių irgi rinkis resistance, nebent trūksta atributų ginklui ar gem.',
      'From Shrike Island take the ring for the resistance you lack most. Take resistance from the tattoos too, unless you are short on attributes for a weapon or gem.',
    ),
    sources: [DB('Shrike_Island'), CC_A4, GG_A4],
  },
  {
    from: 45, to: 53,
    text: T(
      'Nuo 45 lygio prasideda naujos ginklų bazės. Paprasta magic nauja bazė su geru damage modu dažnai lenkia seną rare, tad Act 3 ginklą laikyk tik tol, kol tokią rasi.',
      'New weapon bases start at level 45. A plain magic one with a good damage mod often beats your old rare, so keep the Act 3 weapon only until you find one.',
    ),
    sources: [CC_WEAPONS, MOBA_WEAPON, DATA_ITEMS],
  },
  {
    from: 46, to: 65,
    text: T(
      'Nuo item level 46 batai gali turėti 25% movement speed. Ant tinkamų batų naudok Transmutation ir Augmentation, o gavęs greitį su resistance – Regal. 30% atsiranda tik nuo item level 65, t. y. pirmuose maps.',
      'From item level 46 boots can roll 25% movement speed. Use Transmutation and Augmentation on every fitting pair; with speed plus a resistance, add a Regal. 30% only starts at item level 65, in your first maps.',
    ),
    sources: [MAXROLL_LEVELING, CC_GEAR, DATA_MODS],
  },
  {
    from: 45, to: 65,
    text: T(
      'Pakilus lygiui vendor prekės atsinaujina, tad grįžęs į miestą visada jas peržvelk. Ieškok vieno dalyko: ginklo, greitų batų ar trūkstamo resistance.',
      'Vendor stock refreshes when you level up, so look through it on every town visit. Search for one thing: a weapon, fast boots or a missing resistance.',
    ),
    sources: [MAXROLL_LEVELING, CC_SPEED, CC_GEAR],
  },
  {
    from: 45, to: 65,
    text: T(
      'Rink currency, rare žiedus, amuletus, diržus, batus ir savo tipo ginklų bazes. Nereikalingus rare disenchant (gausi Regal), magic parduok už gold, o daiktus su sockets ar quality – salvage.',
      'Pick up currency, rare rings, amulets, belts and boots, and weapon bases of your type. Disenchant rares you do not need (for Regals), sell magic items for gold, and salvage items with sockets or quality.',
    ),
    sources: [MAXROLL_LEVELING],
  },
  {
    from: 50, to: 65,
    text: T(
      'Flasks: 50 lygyje pereik prie Transcendent, 60 lygyje – prie Ultimate Life ir Mana Flask. Į Ultimate verta dėti orbs ir quality, nes su jais eisi ir į maps.',
      'Flasks: move to Transcendent at level 50 and to Ultimate Life and Mana Flasks at level 60. Ultimate ones are worth orbs and quality, because you will take them into maps.',
    ),
    sources: [MAXROLL_LEVELING, CC_GEAR],
  },
  {
    from: 50, to: 60,
    text: T(
      "Act 5 visus keturis permanent atlygius pasiimk prieš Lumerius. Pakeliui verta sustoti: The Fair Marylene, Ring of Statues, Rafe's Stash ir Noble Terraces varpai.",
      "In Act 5 take all four permanent rewards before Lumerius. Worth a stop on the way: The Fair Marylene, the Ring of Statues, Rafe's Stash and the Noble Terraces bells.",
    ),
    sources: [CC_A5, MOBA_A5, GAMERIV_A5],
  },
  {
    from: 52, to: 65,
    text: T(
      'Greater Runes krenta tik nuo 52 lygio zonų. Nedėk jų į daiktus, kuriuos tuoj keisi. Tris vienodas paprastas Runes gali sujungti į vieną Greater per Reforging Bench.',
      'Greater Runes only drop from area level 52. Do not put them into gear you will soon replace. Three identical normal Runes can be combined into one Greater Rune at the Reforging Bench.',
    ),
    sources: [DB('Greater_Iron_Rune'), DATA_ITEMS, MAXROLL_LEVELING],
  },
  {
    from: 54, to: 65,
    text: T(
      'Elemental resistance bauda auga pagal zonos lygį: –40% nuo 54, –50% nuo 60, –60% nuo 65 (pirmi maps). Kad maps turėtum 75%, reikia surinkti 135%, o paėmus visus kampanijos resistance atlygius iš daiktų ir passives lieka 120%.',
      'The elemental resistance penalty grows with area level: -40% from 54, -50% from 60, -60% from 65 (first maps). To have 75% in maps you need 135% in total, or 120% from gear and passives if you took every campaign resistance reward.',
    ),
    sources: [CC_RES, CC_GEAR, MOBA_RES],
  },
  {
    from: 55, to: 63,
    text: T(
      'Act 6 nėra Varric užduočių, tad pabaik Act 5 mūšius. Act 6 gold skirk flasks, ginklui ir kariams.',
      'Varric has no quest in Act 6, so finish the Act 5 battles. Spend your Act 6 gold on flasks, a weapon and troops.',
    ),
    sources: [CC_LEAGUE],
  },
  {
    from: 59, to: 65,
    text: T(
      'Ginklas prieš maps: imk naujausią bazę, kurią gali nešioti, item level 60+. Pradėk nuo magic su stipriu damage prefix, dėk Essence (ne Lesser) arba Regal, tada Exalted, kol bus trys damage prefixes. Quality pakelk su Whetstones.',
      'Weapon before maps: take the newest base you can equip, item level 60+. Start from a magic one with a strong damage prefix, add an Essence (not a Lesser one) or a Regal, then Exalts until you have three damage prefixes. Raise quality with Whetstones.',
    ),
    sources: [MOBA_WEAPON, CC_WEAPONS, DATA_MODS],
  },
  {
    from: 59, to: 65,
    text: T(
      "Sockets prieš maps: ieškok ginklo su dviem sockets ir dėk damage Runes; jei socket nėra, pridėk su Artificer's Orb. Į šarvus pirma dėk resistance Runes, kol turėsi 75%, tik tada life.",
      "Sockets before maps: look for a weapon with two sockets and fill them with damage Runes; if it has none, add one with an Artificer's Orb. In armour use resistance Runes until you reach 75%, and only then life.",
    ),
    sources: [MAXROLL_LEVELING, CC_GEAR],
  },
  {
    from: 60, to: 65,
    text: T(
      'Nuo item level 60 vienas resistance modas gali duoti iki 35%. Act 6 rink žiedus, diržus ir batus: spragas greičiausiai užlopo du žiedai su resistance baze.',
      'From item level 60 a single resistance mod can roll up to 35%. Collect rings, belts and boots in Act 6: two rings with a resistance base close the gaps fastest.',
    ),
    sources: [DATA_MODS, CC_GEAR, CC_RES],
  },
  {
    from: 60, to: 65,
    text: T(
      "Geresni gems prasideda vėlai: 14 lygio Uncut Skill Gem krenta nuo 59 lygio zonų, 15 lygio – nuo 62. Todėl jų ieškok Oriana's Dream ir Domain of the Beast, o ne ankstyvame Act 5.",
      "Better gems start late: the level 14 Uncut Skill Gem drops from area level 59 and level 15 from 62. So look for them in Oriana's Dream and Domain of the Beast, not in early Act 5.",
    ),
    sources: [DATA_ITEMS],
  },
  {
    from: 61, to: 65,
    text: T(
      'Prieš pirmą map patikrink: visi trys elemental resistance po 75% (jau su –60% bauda), batai su 25%+ greičiu, šviežias ginklas, Ultimate flasks ir jokios nepanaudotos Book of Specialisation krepšyje.',
      'Checklist before your first map: all three elemental resistances at 75% (with the -60% penalty), boots with 25%+ speed, a fresh weapon, Ultimate flasks, and no unused Book of Specialisation in your inventory.',
    ),
    sources: [MAXROLL_LEVELING, CC_RES, GG_A56],
  },
];
