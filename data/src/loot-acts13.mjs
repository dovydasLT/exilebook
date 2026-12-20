// Loot, way-finding hints and advice for Acts 1-3 (character levels 1-45). Researched 2026-12-20 for 1.0.0c.
const T = (lt, en) => ({ lt, en });

// Sources
const WALK = 'https://maxroll.gg/poe2/getting-started/path-of-exile-2-campaign-guide';
const LEVEL = 'https://maxroll.gg/poe2/getting-started/comprehensive-league-start-leveling-guide';
const SEC1 = 'https://maxroll.gg/poe2/getting-started/act-1-campaign-secrets';
const SEC2 = 'https://maxroll.gg/poe2/getting-started/act-2-campaign-secrets';
const SEC3 = 'https://maxroll.gg/poe2/getting-started/act-3-campaign-secrets';
const MLOOT = 'https://mobalytics.gg/poe-2/guides/campaign-loot-normal';
const LAY1 = 'https://mobalytics.gg/poe-2/guides/campaign-layout-act-1';
const LAY2 = 'https://mobalytics.gg/poe-2/guides/campaign-layout-act-2';
const LAY3 = 'https://mobalytics.gg/poe-2/guides/campaign-layout-act-3';
const GTD2 = 'https://mobalytics.gg/poe-2/guides/guythatdies-how-to-complete-act-2';
const WCRAFT = 'https://mobalytics.gg/poe-2/guides/campaign-martial-weapon-crafting';
const EXP = 'https://mobalytics.gg/poe-2/profile/guythatdies/guides/how-to-campaign-exp';
const CC1 = 'https://conquestcapped.com/guides/path-of-exile-2/act-1/';
const CC2 = 'https://conquestcapped.com/guides/path-of-exile-2/act-2/';
const CC3 = 'https://conquestcapped.com/guides/path-of-exile-2/act-3/';
const CCTIPS = 'https://conquestcapped.com/guides/path-of-exile-2/tips-and-tricks/';
const CCRUN = 'https://conquestcapped.com/guides/path-of-exile-2/campaign-speedrun/';
const CCWEAP = 'https://conquestcapped.com/guides/path-of-exile-2/best-leveling-weapons/';
const CCLEAGUE = 'https://conquestcapped.com/guides/path-of-exile-2/league-quests/';
const DUEL = 'https://games.gg/path-of-exile-2/guides/path-of-exile-2-duelist-leveling-build-cyclone-guide/';
const DB2H = 'https://poe2db.tw/us/Two_Hand_Swords';
const PN10 = 'https://maxroll.gg/poe2/news/path-of-exile-2-1-0-full-release-patch-notes';
const PN05 = 'https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients';

export const loot = [
  // ---------------------------------------------------------------- Act 1
  {
    id: 'a1-riverbank-chest', zone: 'G1_1', from: 1, to: 2, kind: 'gems', once: true,
    what: T('Pirmas skill gem', 'Your first skill gem'),
    how: T('Atidaryk didelę skrynią maždaug zonos viduryje.', 'Open the large chest around the middle of the zone.'),
    good: 3, confidence: 'confirmed', sources: [WALK, CC1],
  },
  {
    id: 'a1-clearfell-stash', zone: 'G1_2', from: 2, to: 8, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (1 lygio)', 'Uncut Skill Gem (level 1)'),
    how: T('Rask Mysterious Campsite – stovyklą su laužu ir checkpoint šalia – ir atidaryk Abandoned Stash.', 'Find the Mysterious Campsite, a camp with a fire and a checkpoint beside it, and open the Abandoned Stash.'),
    good: 2, confidence: 'confirmed', sources: [SEC1, MLOOT, CC1],
  },
  {
    id: 'a1-mudburrow-devourer', zone: 'G1_3', from: 2, to: 9, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (2 lygio) ir Uncut Support Gem', 'Uncut Skill Gem (level 2) and an Uncut Support Gem'),
    how: T('Nukauk The Devourer: skill gem krenta iš jo, support gem duoda Renly mieste.', 'Kill The Devourer: the skill gem drops from it, Renly gives the support gem in town.'),
    good: 2, confidence: 'confirmed', sources: [MLOOT, LEVEL],
  },
  {
    id: 'a1-mudburrow-hatchery', zone: 'G1_3', from: 2, to: 4, kind: 'gear', once: false,
    what: T('Atsitiktiniai daiktai tuštiems slotams', 'Random gear for empty slots'),
    how: T('Šoniniame kambarėlyje The Hatchery sudaužyk kiaušinius. Verta tik jei dar trūksta šarvų.', 'Smash the eggs in the small side room called The Hatchery. Only worth it while you still have empty gear slots.'),
    good: 1, confidence: 'single', sources: [SEC1],
  },
  {
    id: 'a1-grelwood-areagne', zone: 'G1_4', from: 3, to: 10, kind: 'gems', once: true,
    what: T('Uncut Support Gem, Medium Life ir Mana Flask', 'Uncut Support Gem, Medium Life and Mana Flask'),
    how: T('Witch Hut trobelėje nukauk Areagne, Forgotten Witch ir paspausk katilą. Flask’us gali paimti ir jos nenukovęs.', 'In the Witch Hut, kill Areagne, Forgotten Witch and click the cauldron. You can take the flasks without killing her.'),
    good: 3, confidence: 'confirmed', sources: [SEC1, WALK, MLOOT, CC1],
  },
  {
    id: 'a1-grelwood-brambleghast', zone: 'G1_4', from: 4, to: 10, kind: 'gems', once: true,
    what: T('Uncut Skill Gem', 'Uncut Skill Gem'),
    how: T('Nukauk neprivalomą bosą Brambleghast. Įėjus arena užsidaro, tad neik per silpnas.', 'Kill the optional boss Brambleghast. The arena locks behind you, so do not enter too weak.'),
    good: 1, confidence: 'confirmed', sources: [SEC1, MLOOT, LEVEL],
  },
  {
    id: 'a1-redvale-arms', zone: 'G1_5', from: 4, to: 9, kind: 'gear', once: true,
    what: T('5 lygio ginklas – bent po vieną kiekvieno kovinio tipo', 'A level 5 weapon: at least one of every martial type'),
    how: T('Atidaryk visas Refined Arms krūvas: pavienės atsitiktinės, bet visos kartu duoda ir tavo tipą. Dvirankiam kardui tai Bastard Sword. Užmesk Transmutation ir Augmentation.', 'Open every Refined Arms pile: each is random, but together they cover your weapon type. The two-hand sword here is the Bastard Sword. Use a Transmutation and an Augmentation on it.'),
    good: 3, confidence: 'confirmed', sources: [LEVEL, WCRAFT, CCWEAP, DB2H],
  },
  {
    id: 'a1-redvale-rustking', zone: 'G1_5', from: 4, to: 9, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (3 lygio)', 'Uncut Skill Gem (level 3)'),
    how: T('Krenta iš The Rust King, kuris pasirodo prie trečio Obelisk of Rust.', 'Drops from The Rust King, who appears at the third Obelisk of Rust.'),
    good: 2, confidence: 'single', sources: [MLOOT],
  },
  {
    id: 'a1-redvale-xp', zone: 'G1_5', from: 2, to: 8, kind: 'xp', once: false,
    what: T('Geras XP Act 1 pradžioje', 'Good XP for early Act 1'),
    how: T('Riverbank, Clearfell ir Grelwood XP duoda mažai – prabėk, o čia išvalyk visą ratą.', 'The Riverbank, Clearfell and the Grelwood give little XP: run through them and clear the full loop here instead.'),
    good: 2, confidence: 'single', sources: [EXP, CCRUN],
  },
  {
    id: 'a1-grimtangle-druid', zone: 'G1_6', from: 5, to: 12, kind: 'gems', once: true,
    what: T('Uncut Support Gem', 'Uncut Support Gem'),
    how: T('Nukauk neprivalomą bosą The Rotten Druid. Venk švytinčių geltonų grybų – jie sprogsta.', 'Kill the optional boss The Rotten Druid. Stay away from the glowing yellow fungus, it explodes.'),
    good: 2, confidence: 'confirmed', sources: [SEC1, MLOOT, WALK],
  },
  {
    id: 'a1-cemetery-ring', zone: 'G1_7', from: 6, to: 14, kind: 'gear', once: true,
    what: T('Žiedas (dažniausiai Iron arba Lazuli Ring)', 'A ring (usually an Iron or Lazuli Ring)'),
    how: T('Rask Ancient Ruins ir atidaryk sarkofagą. Papuošalų Act 1 mažai, tad užmesk Transmutation ir Augmentation.', 'Find the Ancient Ruins and open the sarcophagus. Jewellery is rare in Act 1, so use a Transmutation and an Augmentation on it.'),
    good: 2, confidence: 'confirmed', sources: [SEC1, WALK, MLOOT, CC1],
  },
  {
    id: 'a1-cemetery-knights-sword', zone: 'G1_7', from: 7, to: 18, kind: 'craft', once: true,
    what: T('Orb of Alchemy ir nauji kariai (lygos turinys)', 'Orb of Alchemy and new troops (league content)'),
    how: T('Zonoje krenta Knight’s Sword – nunešk jį prie Knight’s Grave statulos toje pačioje zonoje. Orb’ą pasilik 16 lygio ginklui.', 'A Knight’s Sword drops in this zone: return it to the Knight’s Grave statue in the same zone. Keep the orb for your level 16 weapon.'),
    good: 2, confidence: 'single', sources: [CCLEAGUE],
  },
  {
    id: 'a1-mausoleum-riches', zone: 'G1_8', from: 7, to: 13, kind: 'currency', once: false,
    what: T('Krūvos aukso ir rare skrynios', 'Piles of gold and rare chests'),
    how: T('Forgotten Riches: paspausk paslėptą jungiklį ant kolonos prie didelio sarkofago ir leiskis žemyn. Naujoje instancijoje (Ctrl + paspaudimas ant waypoint) galima kartoti.', 'Forgotten Riches: press the hidden switch on a pillar by the large sarcophagus and go down. You can repeat it in a fresh instance (Ctrl + click the waypoint).'),
    good: 2, confidence: 'confirmed', sources: [SEC1, WALK, CC1],
  },
  {
    id: 'a1-mausoleum-forge', zone: 'G1_8', from: 8, to: 20, kind: 'craft', once: true,
    what: T('Varric’s Reforging Bench, rare ginklas ir Sanguar Resin (lygos turinys)', 'Varric’s Reforging Bench, a rare weapon and Sanguar Resin (league content)'),
    how: T('Quest Forged in Blood: ieškok Rite of Blood ženklo žemėlapyje. Durų nėra – paspausk jungiklį ant kolonos prie pat kambario, nukauk Sanguar Acolyte ir nunešk plaktuką Varric.', 'Quest Forged in Blood: look for the Rite of Blood marker on the map. There is no door: press the switch on the pillar just outside, kill the Sanguar Acolyte and take the hammer to Varric.'),
    good: 3, confidence: 'single', sources: [CCLEAGUE],
  },
  {
    id: 'a1-consort-trove', zone: 'G1_9', from: 7, to: 14, kind: 'gems', once: true,
    what: T('Uncut Support Gem', 'Uncut Support Gem'),
    how: T('Vaiduokliška skrynia (Haunted Treasure / Embattled Trove) siaurame koridoriuje yra pasala. Nukauk rare Eternal Knight.', 'The ghostly chest (Haunted Treasure / Embattled Trove) in a narrow corridor is an ambush. Kill the rare Eternal Knight.'),
    good: 2, confidence: 'confirmed', sources: [SEC1, MLOOT, WALK, CC1],
  },
  {
    id: 'a1-tombs-level9', zone: 'G1_9', from: 8, to: 12, kind: 'gear', once: false,
    what: T('Šansas anksčiau gauti 10–11 lygio ginklo bazę', 'An early chance at a level 10-11 weapon base'),
    how: T('Pirma įeik į Mausoleum, tada eik į Tomb of the Consort – ji atsidarys 9 lygio. Nukovęs Asinia, sukurk naują Mausoleum instanciją. Bosų daiktai 2 lygiais aukštesni už zoną.', 'Enter the Mausoleum first, then go to the Tomb of the Consort: it opens at level 9. After Asinia, make a new Mausoleum instance. Boss items are 2 levels above the zone.'),
    good: 1, confidence: 'single', sources: [WCRAFT, CCRUN],
  },
  {
    id: 'a1-hunting-dryads', zone: 'G1_11', from: 8, to: 16, kind: 'gems', once: true,
    what: T('Uncut Support Gem', 'Uncut Support Gem'),
    how: T('Dryadic Ritual: nukauk rare medį, kurį iškviečia dryados.', 'Dryadic Ritual: kill the rare treant that the dryads summon.'),
    good: 2, confidence: 'confirmed', sources: [SEC1, MLOOT, CC1],
  },
  {
    id: 'a1-hunting-ritual', zone: 'G1_11', from: 8, to: 15, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (4 lygio)', 'Uncut Skill Gem (level 4)'),
    how: T('Užbaik Ritual altorių maždaug zonos viduryje. Skėrių spiečius po to rodo kelią į Freythorn.', 'Finish the Ritual altar around the middle of the zone. The locust swarm afterwards points to Freythorn.'),
    good: 2, confidence: 'confirmed', sources: [MLOOT, LEVEL, LAY1],
  },
  {
    id: 'a1-farmlands-cropcircle', zone: 'G1_13_1', from: 9, to: 17, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (4 lygio)', 'Uncut Skill Gem (level 4)'),
    how: T('Įženk į Crop Circle ir nukauk rare Feral Mutt su gauja. Pasiruošk AoE – šunys greitai apsupa.', 'Step into the Crop Circle and kill the rare Feral Mutt and its pack. Have an area skill ready, the dogs surround you fast.'),
    good: 2, confidence: 'confirmed', sources: [SEC1, MLOOT, LEVEL, CC1],
  },
  {
    id: 'a1-village-blacksmith', zone: 'G1_13_2', from: 10, to: 28, kind: 'runes', once: true,
    what: T('Artificer’s Orb ir Blank Rune', 'Artificer’s Orb and a Blank Rune'),
    how: T('Blacksmith’s Chest prie pat Renly įrankių. Runą iškeisk pas Renly į Lesser Storm, Desert, Glacial arba Iron Rune ir dėk į ginklą. Pasiimk ir įrankius – be jų nėra Salvage Bench.', 'The Blacksmith’s Chest is right by Renly’s tools. Trade the rune to Renly for a Lesser Storm, Desert, Glacial or Iron Rune and put it in your weapon. Take the tools too: they unlock the Salvage Bench.'),
    good: 3, confidence: 'confirmed', sources: [WALK, MLOOT, WCRAFT, CC1],
  },
  {
    id: 'a1-village-leitis', zone: 'G1_13_2', from: 10, to: 18, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (5 lygio)', 'Uncut Skill Gem (level 5)'),
    how: T('Nukauk The Executioner, išlaisvink Leitis ir pakalbėk su ja mieste.', 'Kill The Executioner, free Leitis and talk to her in town.'),
    good: 3, confidence: 'confirmed', sources: [WALK, MLOOT, LEVEL],
  },
  {
    id: 'a1-ramparts-gallows', zone: 'G1_14', from: 11, to: 19, kind: 'gems', once: true,
    what: T('Uncut Support Gem', 'Uncut Support Gem'),
    how: T('The Gallows: paspausk pakaruoklį, jį pasieksi ir iš apačios. Šalia visada stovi magic priešų būrys – geras XP.', 'The Gallows: click the hanged man, you can reach it from below too. A magic pack always stands next to it, good XP.'),
    good: 2, confidence: 'confirmed', sources: [SEC1, MLOOT, EXP, CC1],
  },
  {
    id: 'a1-town-vendors', zone: 'G1_town', from: 5, to: 15, kind: 'vendor', once: false,
    what: T('Ginklas iš Renly, flask’ai iš Una', 'A weapon from Renly, flasks from Una'),
    how: T('Užsuk 5 ir 9–10 lygyje: atsiranda naujos ginklų bazės (dvirankiai kardai – Bastard Sword 5, Vampiric Longsword 9 su life leech), o nuo 10 – Greater Flask’ai.', 'Drop by at levels 5 and 9-10: new weapon bases appear (two-hand swords: Bastard Sword at 5, Vampiric Longsword at 9 with life leech) and Greater Flasks from 10.'),
    good: 2, confidence: 'confirmed', sources: [LEVEL, CCTIPS, DB2H],
  },

  // ---------------------------------------------------------------- Act 2
  {
    id: 'a2-outskirts-camp', zone: 'G2_1', from: 13, to: 24, kind: 'gems', once: true,
    what: T('Uncut Support Gem (2 lygio)', 'Uncut Support Gem (level 2)'),
    how: T('Pakeliui į Rathbreaker užsuk į Raided Camp.', 'Stop at the Raided Camp on the way to Rathbreaker.'),
    good: 2, confidence: 'single', sources: [GTD2],
  },
  {
    id: 'a2-town-weapon', zone: 'G2_town', from: 16, to: 32, kind: 'vendor', once: false,
    what: T('Nauja ginklo bazė iš Shambrin', 'A new weapon base from Shambrin'),
    how: T('Tikrink po kiekvieno lygio – prekės atsinaujina. Dvirankių kardų bazės: Rippled Longsword 16, Ritual Sword 23, Arced Blade 27. Imk magic su dideliu physical arba flat damage; jei nėra – pirk paprastą ir craftink.', 'Check after every level, the stock refreshes. Two-hand sword bases: Rippled Longsword at 16, Ritual Sword at 23, Arced Blade at 27. Take a magic one with high physical or flat damage; if there is none, buy a white one and craft it.'),
    good: 3, confidence: 'confirmed', sources: [DB2H, WCRAFT, CCTIPS, LEVEL],
  },
  {
    id: 'a2-town-flasks', zone: 'G2_town', from: 16, to: 32, kind: 'vendor', once: false,
    what: T('Geresni flask’ai ir papuošalai iš Zarka', 'Better flasks and jewellery from Zarka'),
    how: T('Grand Flask nuo 16, Giant nuo 23, Colossal nuo 30 lygio. Prieš Dreadnought nusipirk Colossal; gerai, jei flask’as pats gauna charges.', 'Grand Flasks from 16, Giant from 23, Colossal from level 30. Buy Colossal before the Dreadnought; a flask that gains charges by itself is best.'),
    good: 2, confidence: 'confirmed', sources: [LEVEL, CCRUN, GTD2],
  },
  {
    id: 'a2-town-gambler', zone: 'G2_town', from: 18, to: 32, kind: 'vendor', once: false,
    what: T('Atsitiktinis ginklas už auksą iš Risu', 'A random weapon for gold from Risu'),
    how: T('Jei Shambrin neturi tavo bazės, pabandyk gamble. Risu atsiranda, kai ją išlaisvini Mawdun Mine. Brangu, tad tik kai aukso per daug.', 'If Shambrin does not have your base, try gambling. Risu appears after you free her in the Mawdun Mine. It is pricey, so only with spare gold.'),
    good: 1, confidence: 'confirmed', sources: [LEVEL, WALK, CCWEAP],
  },
  {
    id: 'a2-town-quest-supports', zone: 'G2_town', from: 18, to: 30, kind: 'gems', once: true,
    what: T('Trys Uncut Support Gem (2 lygio) iš Zarka', 'Three Uncut Support Gems (level 2) from Zarka'),
    how: T('Po vieną už Mastodon Tusks (The Bone Pits), Essence of Water (Buried Shrines) ir Flame Ruby (The Titan Grotto). Nepamiršk kaskart užeiti pas Zarka.', 'One each for the Mastodon Tusks (The Bone Pits), the Essence of Water (Buried Shrines) and the Flame Ruby (The Titan Grotto). Remember to visit Zarka each time.'),
    good: 2, confidence: 'confirmed', sources: [WALK, GTD2, MLOOT, CCTIPS],
  },
  {
    id: 'a2-quarry-cache', zone: 'G2_10_1', from: 14, to: 30, kind: 'craft', once: true,
    what: T('Artificer’s Orb', 'Artificer’s Orb'),
    how: T('Faridun War Cache: skrynia prie checkpoint, vos perėjus tiltą. Orb’as prideda lizdą runai – pirmiausia į ginklą.', 'Faridun War Cache: a chest near a checkpoint just past a bridge. The orb adds a rune socket: weapon first.'),
    good: 3, confidence: 'confirmed', sources: [WALK, MLOOT, GTD2, CC2],
  },
  {
    id: 'a2-quarry-quality', zone: 'G2_10_1', from: 14, to: 20, kind: 'craft', once: false,
    what: T('Whetstone’ai ir Armourer’s Scrap’ai', 'Whetstones and Armourer’s Scraps'),
    how: T('Pakeliui per karjerą dairykis quality currency. Whetstone’us pasilik gerai sucraftintam ginklui.', 'Watch for quality currency on the way through the quarry. Keep the Whetstones for a weapon you have crafted well.'),
    good: 1, confidence: 'single', sources: [GTD2],
  },
  {
    id: 'a2-mine-rudja', zone: 'G2_10_2', from: 15, to: 25, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (6 lygio)', 'Uncut Skill Gem (level 6)'),
    how: T('Krenta iš bosės Rudja, the Dread Engineer (Munitions Bunker). Ji stipriai degina – atsinešk Fire Resistance.', 'Drops from the boss Rudja, the Dread Engineer (Munitions Bunker). She burns hard, so bring Fire Resistance.'),
    good: 2, confidence: 'confirmed', sources: [GTD2, MLOOT],
  },
  {
    id: 'a2-mine-essence', zone: 'G2_10_2', from: 15, to: 24, kind: 'craft', once: true,
    what: T('Lesser Essence of Insulation (Fire Resistance)', 'Lesser Essence of Insulation (Fire Resistance)'),
    how: T('Kasykloje prieš bosą yra garantuota essence. Jei trūksta Fire Resistance, panaudok ją prieš Rudja.', 'There is a guaranteed essence in the mine before the boss. If you lack Fire Resistance, use it before Rudja.'),
    good: 1, confidence: 'confirmed', sources: [WALK, GTD2, CC2],
  },
  {
    id: 'a2-passage-bellchest', zone: 'G2_2', from: 16, to: 27, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (6 lygio)', 'Uncut Skill Gem (level 6)'),
    how: T('Atidaryk Bell Chest – rare skrynią Traitor’s Passage urvuose.', 'Open the Bell Chest, a rare chest in the Traitor’s Passage caves.'),
    good: 3, confidence: 'confirmed', sources: [WALK, MLOOT, GTD2, CCTIPS],
  },
  {
    id: 'a2-passage-goldtrail', zone: 'G2_2', from: 16, to: 22, kind: 'currency', once: false,
    what: T('Aukso takelis ir rare skrynia', 'A gold trail and a rare chest'),
    how: T('Sek aukso krūveles prie checkpoint. Loot’as tik atsitiktinis, tad specialiai neieškok.', 'Follow the gold piles near a checkpoint. The loot is only random, so do not search for it on purpose.'),
    good: 1, confidence: 'confirmed', sources: [SEC2, CC2],
  },
  {
    id: 'a2-halani-jamanra-gem', zone: 'G2_3', from: 17, to: 29, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (7 lygio) – tinka Cyclone', 'Uncut Skill Gem (level 7): enough for Cyclone'),
    how: T('Įveik Jamanra, the Risen King, nueik iki smėlio audros ir grįžk pas Zarka. Cyclone veikia su dvirankiu kardu ir reikalauja 22 lygio, tad gem’ą gali pasilikti jam.', 'Beat Jamanra, the Risen King, walk to the sandstorm and return to Zarka. Cyclone works with a two-hand sword and needs level 22, so you can keep the gem for it.'),
    good: 3, confidence: 'confirmed', sources: [WALK, LEVEL, GTD2, DUEL],
  },
  {
    id: 'a2-halani-lim', zone: 'G2_3', from: 17, to: 25, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (6 lygio)', 'Uncut Skill Gem (level 6)'),
    how: T('Pakeliui nukauk neprivalomą L’im the Impaler.', 'Kill the optional L’im the Impaler on the way.'),
    good: 2, confidence: 'single', sources: [LEVEL],
  },
  {
    id: 'a2-badlands-effigy', zone: 'G2_5_1', from: 18, to: 30, kind: 'gems', once: true,
    what: T('Uncut Support Gem', 'Uncut Support Gem'),
    how: T('Paspausk Effigy prie milžiniškos kaukolės (Shrine of Bones), šalia yra checkpoint.', 'Click the Effigy at the giant skull (Shrine of Bones), a checkpoint is beside it.'),
    good: 2, confidence: 'confirmed', sources: [SEC2, WALK, MLOOT, GTD2],
  },
  {
    id: 'a2-badlands-abyss', zone: 'G2_5_1', from: 18, to: 32, kind: 'craft', once: true,
    what: T('Abyss craftinimas ir Gnawed Jawbone', 'Abyss crafting and a Gnawed Jawbone'),
    how: T('Rask įėjimą į Lightless Passage, nueik iki Well of Souls ir pakalbėk su padaru. Nuo tada kaulais gali pridėti modą rare daiktui ir rinktis vieną iš trijų.', 'Find the entrance to the Lightless Passage, reach the Well of Souls and talk to the creature. From then on bones can add a mod to a rare item and you choose one of three.'),
    good: 2, confidence: 'confirmed', sources: [WALK, LEVEL, GTD2],
  },
  {
    id: 'a2-keth-kabala-gem', zone: 'G2_4_1', from: 19, to: 30, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (6–7 lygio)', 'Uncut Skill Gem (level 6-7)'),
    how: T('Be taškų knygos, iš Kabala krenta ir skill gem. Jei Keth eini antrą ar trečią iš trijų užduočių, gem’as bus 7 lygio.', 'Besides the passive book, Kabala drops a skill gem. If Keth is your second or third of the three quests, the gem is level 7.'),
    good: 2, confidence: 'single', sources: [GTD2],
  },
  {
    id: 'a2-keth-amulet', zone: 'G2_4_1', from: 19, to: 30, kind: 'gear', once: true,
    what: T('Magic amuletas', 'A magic amulet'),
    how: T('Abandoned Prayer / Abandoned Shrine: įeik pro sveiko pastato duris, atlaikyk pasalą ir atidaryk rare skrynią. Geram amuletui verta Regal Orb.', 'Abandoned Prayer / Abandoned Shrine: go through the door of an intact building, survive the ambush and open the rare chest. A good amulet is worth a Regal Orb.'),
    good: 2, confidence: 'confirmed', sources: [SEC2, WALK, MLOOT, CC2],
  },
  {
    id: 'a2-lostcity-tomb', zone: 'G2_4_2', from: 20, to: 36, kind: 'gems', once: true,
    what: T('Uncut Spirit Gem (6–7 lygio)', 'Uncut Spirit Gem (level 6-7)'),
    how: T('Golden Tomb – puošnus sarkofagas įdubusioje vietoje. Priėjus užpuola skarabėjų spiečius, po kovos atidaryk.', 'Golden Tomb: an ornate sarcophagus in a sunken area. Scarabs swarm you when you get close; open it after the fight.'),
    good: 3, confidence: 'confirmed', sources: [SEC2, WALK, MLOOT, CC2],
  },
  {
    id: 'a2-lostcity-beetle', zone: 'G2_4_2', from: 21, to: 34, kind: 'jewels', once: true,
    what: T('Ruby, Emerald arba Sapphire Jewel', 'A Ruby, Emerald or Sapphire Jewel'),
    how: T('Nukauk The Ninth Treasure of Keth ilgame koridoriuje. Smūgiai skaudūs, o prisikrovęs žaibo jis sprogsta – atsitrauk. Dalis gidų siūlo praleisti.', 'Kill The Ninth Treasure of Keth in a long hallway. It hits hard and explodes when it overloads, so back off then. Some guides say to skip it.'),
    good: 2, confidence: 'confirmed', sources: [SEC2, MLOOT, GTD2, CC2],
  },
  {
    id: 'a2-lostcity-farm', zone: 'G2_4_2', from: 20, to: 27, kind: 'gear', once: false,
    what: T('Daug rare priešų ir skrynių – turtingiausia Act 2 zona', 'Many rare monsters and chests: the richest zone in Act 2'),
    how: T('Užsuk į mažus kambarius: juose visada magic arba rare būrys. Jei trūksta daiktų, kartok naujoje instancijoje (Ctrl + paspaudimas ant waypoint).', 'Check the small rooms: each always holds a magic or rare pack. If you need gear, repeat in a fresh instance (Ctrl + click the waypoint).'),
    good: 2, confidence: 'single', sources: [SEC2],
  },
  {
    id: 'a2-shrines-ring', zone: 'G2_4_3', from: 21, to: 34, kind: 'gear', once: true,
    what: T('Magic resistance žiedas ir to paties elemento Lesser Rune', 'A magic resistance ring and a Lesser Rune of the same element'),
    how: T('Elemental Offering kambaryje su dvejomis durimis rinkis vieną: Ruby (Fire), Sapphire (Cold) arba Topaz (Lightning) Ring. Prieš bosą Azarian praverčia Fire.', 'In the Elemental Offering room with two doors pick one: Ruby (Fire), Sapphire (Cold) or Topaz (Lightning) Ring. Fire helps against the boss Azarian.'),
    good: 3, confidence: 'confirmed', sources: [SEC2, WALK, MLOOT, CCTIPS],
  },
  {
    id: 'a2-shrines-sarcophagus', zone: 'G2_4_3', from: 21, to: 32, kind: 'gems', once: true,
    what: T('Uncut Support Gem', 'Uncut Support Gem'),
    how: T('Atidaryk sarkofagą, apstatytą molio kariais (Suspicious / Guarded Sarcophagus). Jie visi atgys, tad laikyk paruoštą AoE.', 'Open the sarcophagus surrounded by terracotta warriors (Suspicious / Guarded Sarcophagus). They all come alive, so have an area skill ready.'),
    good: 2, confidence: 'confirmed', sources: [SEC2, MLOOT, GTD2, LEVEL],
  },
  {
    id: 'a2-shrines-bridges-xp', zone: 'G2_4_3', from: 20, to: 27, kind: 'xp', once: false,
    what: T('Geras XP: garantuoti magic būriai ant tiltų', 'Good XP: guaranteed magic packs on the bridges'),
    how: T('Išvalyk abu tiltus. Nuo čia lengviausia atsilikti lygiu, tad nepraleisk, jei esi žemiau 21–22.', 'Clear both bridges. This is where people start to fall behind in level, so do not skip them if you are under 21-22.'),
    good: 2, confidence: 'single', sources: [EXP, GTD2, CCRUN],
  },
  {
    id: 'a2-titans-essence', zone: 'G2_6', from: 20, to: 30, kind: 'craft', once: true,
    what: T('Lesser Essence of Enhancement (šarvams)', 'Lesser Essence of Enhancement (for armour)'),
    how: T('Essence stovi kažkur slėnyje. Imk, jei pakeliui – specialiai neieškok.', 'The essence stands somewhere in the valley. Take it if it is on your way, do not hunt for it.'),
    good: 1, confidence: 'single', sources: [GTD2],
  },
  {
    id: 'a2-grotto-sword', zone: 'G2_7', from: 21, to: 34, kind: 'runes', once: true,
    what: T('Lesser Rune', 'A Lesser Rune'),
    how: T('Titan’s Sword: paspausk milžinišką kardą, įsmeigtą į kritusį titaną, šalia checkpoint. Iron Rune labai tinka physical dvirankiam kardui.', 'Titan’s Sword: click the giant sword stuck in a fallen titan, near a checkpoint. An Iron Rune suits a physical two-hand sword well.'),
    good: 2, confidence: 'confirmed', sources: [SEC2, WALK, MLOOT, GTD2],
  },
  {
    id: 'a2-sekhemas-rattlecage', zone: 'G2_13', from: 19, to: 45, kind: 'gems', once: true,
    what: T('Uncut Spirit Gem', 'Uncut Spirit Gem'),
    how: T('Nuo 1.0 krenta, kai pirmą kartą nukauni Rattlecage, the Earthbreaker – pirmo Trial aukšto bosą.', 'New in 1.0: drops the first time you kill Rattlecage, the Earthbreaker, the first floor boss of the Trial.'),
    good: 3, confidence: 'confirmed', sources: [PN10, CC2, CCTIPS],
  },
  {
    id: 'a2-deshar-unremembered', zone: 'G2_8', from: 23, to: 40, kind: 'craft', once: true,
    what: T('Artificer’s Orb', 'Artificer’s Orb'),
    how: T('The Unremembered: paspausk skeletą prie checkpoint zonos pakraštyje, pirmoje zonos pusėje.', 'The Unremembered: click the skeleton by a checkpoint at the edge of the zone, in its first half.'),
    good: 3, confidence: 'confirmed', sources: [SEC2, WALK, MLOOT, GTD2],
  },
  {
    id: 'a2-deshar-twins', zone: 'G2_8', from: 25, to: 36, kind: 'currency', once: true,
    what: T('Djinn Barya – dar vienas Trial of the Sekhemas bandymas', 'Djinn Barya: one more Trial of the Sekhemas run'),
    how: T('Nukauk du rare grifus (The Watchful Twins) kaulų arenoje. Antrų ascendancy taškų už tai negausi – tik loot ir relikvijos, arba parduok.', 'Kill the two rare vultures (The Watchful Twins) in the bone arena. It gives no second set of ascendancy points, only loot and relics, or you can sell it.'),
    good: 1, confidence: 'confirmed', sources: [SEC2, MLOOT, CC2],
  },
  {
    id: 'a2-deshar-xp', zone: 'G2_8', from: 23, to: 31, kind: 'xp', once: false,
    what: T('Geras XP prieš Act 2 pabaigą', 'Good XP before the end of Act 2'),
    how: T('Deshar ir The Spires of Deshar verta valyti plačiau. Rekomenduojama čia ateiti maždaug 24 lygio.', 'Deshar and The Spires of Deshar are worth a wider clear. The recommended level to arrive is about 24.'),
    good: 2, confidence: 'single', sources: [EXP, CCRUN],
  },
  {
    id: 'a2-mourning-urn', zone: 'G2_9_1', from: 24, to: 38, kind: 'gems', once: true,
    what: T('Uncut Support Gem (2 lygio)', 'Uncut Support Gem (level 2)'),
    how: T('Hushed Urn (Shifting Vases) sandėliuke su vazomis. Paėmus vazos atgyja, bet kova lengva.', 'Hushed Urn (Shifting Vases) in a storage room full of vases. They come alive when you loot it, but the fight is easy.'),
    good: 2, confidence: 'confirmed', sources: [SEC2, WALK, GTD2, CCTIPS],
  },
  {
    id: 'a2-spires-torgul', zone: 'G2_9_2', from: 25, to: 36, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (8 lygio)', 'Uncut Skill Gem (level 8)'),
    how: T('Krenta iš boso Tor Gul, the Defiler.', 'Drops from the boss Tor Gul, the Defiler.'),
    good: 2, confidence: 'single', sources: [GTD2],
  },
  {
    id: 'a2-dreadnought-farm', zone: 'G2_12', from: 25, to: 32, kind: 'xp', once: false,
    what: T('Greičiausi lygiai prieš Act 3', 'The quickest levels before Act 3'),
    how: T('Prie paskutinio checkpoint stovi keli magic būriai: išmušk, spausk Respawn at Checkpoint ir kartok. Į Act 3 eik bent 28–29 lygio. Gavęs lygį patikrink Shambrin ir Zarka.', 'Several magic packs stand by the last checkpoint: clear them, press Respawn at Checkpoint and repeat. Enter Act 3 at 28-29 or higher. Check Shambrin and Zarka after each level.'),
    good: 3, confidence: 'confirmed', sources: [LEVEL, EXP, CCRUN],
  },
  {
    id: 'a2-league-treasuries', zone: 'G2_town', from: 19, to: 34, kind: 'gear', once: true,
    what: T('Lygos mūšių lobynai: auksas, daiktai, craftinimo medžiagos', 'League battle treasuries: gold, items and crafting materials'),
    how: T('Zonose rink Supplies iš saugomų slėptuvių ir kalbėk su Varric. Mūšiai: Bandit Caravan (20), Fortified Gate (23), Serpent Clan Stronghold (24), Arid Reservoir (32). Vado raktą pakelk iškart – žuvęs jį prarasi.', 'Collect Supplies from guarded caches in the zones and talk to Varric. Battles: Bandit Caravan (20), Fortified Gate (23), Serpent Clan Stronghold (24), Arid Reservoir (32). Pick up the commander’s key at once, it is lost if you die.'),
    good: 2, confidence: 'single', sources: [CCLEAGUE, PN10],
  },

  // ---------------------------------------------------------------- Act 3
  {
    id: 'a3-marsh-orok', zone: 'G3_1', from: 28, to: 45, kind: 'gems', once: true,
    what: T('Lesser Jeweller’s Orb – trečias support lizdas skill gem’ui', 'Lesser Jeweller’s Orb: a third support socket for a skill'),
    how: T('Orok Campfire stovykloje nukauk du rare (Ranbu ir Garkam) ir atidaryk krepšį. Naudok pagrindiniam skill’ui, kurio nekeisi.', 'At the Orok Campfire kill the two rares (Ranbu and Garkam) and open the basket. Use it on a main skill you will keep.'),
    good: 3, confidence: 'confirmed', sources: [SEC3, WALK, MLOOT, CC3],
  },
  {
    id: 'a3-marsh-rootdredge', zone: 'G3_1', from: 28, to: 40, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (9 lygio)', 'Uncut Skill Gem (level 9)'),
    how: T('Nukauk bosą Rootdredge (Foul Ritual).', 'Kill the boss Rootdredge (Foul Ritual).'),
    good: 2, confidence: 'confirmed', sources: [SEC3, WALK, MLOOT, CC3],
  },
  {
    id: 'a3-marsh-hangingtree', zone: 'G3_1', from: 28, to: 40, kind: 'gear', once: true,
    what: T('Magic žiedas', 'A magic ring'),
    how: T('Hanging Tree: paspausk lavoną prie didelio medžio ir užmušk kelis lėtus zombius.', 'Hanging Tree: click the corpse at the big tree and kill a few slow zombies.'),
    good: 2, confidence: 'confirmed', sources: [WALK, LAY3, CCTIPS],
  },
  {
    id: 'a3-town-vendors', zone: 'G3_town', from: 30, to: 45, kind: 'vendor', once: false,
    what: T('33 lygio ginklas iš Oswald, flask’ai iš Servi', 'A level 33 weapon from Oswald, flasks from Servi'),
    how: T('33 lygyje didelis šuolis: Flourished Longsword, 37 – Saw Blade, 45 – Arming Longsword. Nuo 33 ieškok ir 20% movement speed batų, nuo 40 – Gargantuan Flask.', 'Level 33 is a big jump: Flourished Longsword, then Saw Blade at 37 and Arming Longsword at 45. Also look for 20% movement speed boots from 33 and Gargantuan Flasks from 40.'),
    good: 3, confidence: 'confirmed', sources: [DB2H, LEVEL, WCRAFT],
  },
  {
    id: 'a3-ruins-gwendolyn', zone: 'G3_3', from: 29, to: 45, kind: 'vendor', once: false,
    what: T('Paslėpta pardavėja: magic ir rare šarvai', 'Hidden vendor: magic and rare armour'),
    how: T('Gwendolyn Albright, Troubled Camp. Prekės keičiasi kas lygį, tad pakilęs grįžk: ieškok batų su movement speed, life ir resistances.', 'Gwendolyn Albright at the Troubled Camp. Her stock changes every level, so come back when you level: look for boots with movement speed, life and resistances.'),
    good: 3, confidence: 'confirmed', sources: [SEC3, LEVEL, LAY3, CC3],
  },
  {
    id: 'a3-ruins-gloves', zone: 'G3_3', from: 29, to: 45, kind: 'gear', once: true,
    what: T('Rare pirštinės', 'Rare gloves'),
    how: T('Atidaryk visas skrynias Gwendolyn stovykloje (Troubled Camp) – vienoje jos garantuotos.', 'Open all the chests in Gwendolyn’s camp (Troubled Camp): one of them always has them.'),
    good: 2, confidence: 'confirmed', sources: [SEC3, CCTIPS, CC3],
  },
  {
    id: 'a3-crypts-orb', zone: 'G3_4', from: 29, to: 45, kind: 'craft', once: true,
    what: T('Artificer’s Orb', 'Artificer’s Orb'),
    how: T('Servi jį duoda kartu su buff’u už Corpse-snake Venom (quest The Slithering Dead).', 'Servi gives it together with the buff for the Corpse-snake Venom (quest The Slithering Dead).'),
    good: 3, confidence: 'confirmed', sources: [WALK, MLOOT, CC3],
  },
  {
    id: 'a3-crypts-farm', zone: 'G3_4', from: 29, to: 35, kind: 'gear', once: false,
    what: T('Daug sarkofagų ir rare priešų ankstyvam Act 3 farmui', 'Many sarcophagi and rare monsters for early Act 3 farming'),
    how: T('Išvalyk kriptas, pakilk lygį ir iškart patikrink Gwendolyn gretimoje zonoje.', 'Clear the crypts, gain a level and check Gwendolyn in the next zone straight away.'),
    good: 2, confidence: 'single', sources: [SEC3],
  },
  {
    id: 'a3-barrens-sebastian', zone: 'G3_2_1', from: 30, to: 45, kind: 'vendor', once: false,
    what: T('Paslėptas pardavėjas: magic ir rare ginklai', 'Hidden vendor: magic and rare weapons'),
    how: T('Sebastian Carroway, Troubled Camp. Ginklai pagal zonos lygį, prekės keičiasi kas lygį. Būtinai užsuk nuo 33 lygio dėl naujo dvirankio kardo.', 'Sebastian Carroway at the Troubled Camp. Weapons match the zone level and the stock changes every level. Be sure to visit from level 33 for a new two-hand sword.'),
    good: 3, confidence: 'confirmed', sources: [SEC3, LEVEL, CC3, DB2H],
  },
  {
    id: 'a3-barrens-boots', zone: 'G3_2_1', from: 30, to: 45, kind: 'gear', once: true,
    what: T('Rare batai', 'Rare boots'),
    how: T('Skrynia Sebastian stovykloje. Patikrink, ar yra movement speed.', 'A chest in Sebastian’s camp. Check them for movement speed.'),
    good: 2, confidence: 'confirmed', sources: [SEC3, LEVEL, CCTIPS],
  },
  {
    id: 'a3-wetlands-camp', zone: 'G3_5', from: 31, to: 45, kind: 'gear', once: true,
    what: T('Rare šarvai', 'A rare armour piece'),
    how: T('Atidaryk Ravaged Camp skrynias.', 'Open the chests at the Ravaged Camp.'),
    good: 2, confidence: 'confirmed', sources: [SEC3, WALK, CC3],
  },
  {
    id: 'a3-wetlands-bloom', zone: 'G3_5', from: 31, to: 45, kind: 'gear', once: true,
    what: T('Magic amuletas', 'A magic amulet'),
    how: T('Toxic Bloom: nuodingų gėlių lauke nukauk rare Noxious Behemoth. Paliestos gėlės leidžia nuodingas dujas.', 'Toxic Bloom: kill the rare Noxious Behemoth in the field of poisonous flowers. The flowers release gas when touched.'),
    good: 2, confidence: 'confirmed', sources: [SEC3, WALK, CCTIPS],
  },
  {
    id: 'a3-wetlands-xyclucian', zone: 'G3_5', from: 31, to: 42, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (9 lygio)', 'Uncut Skill Gem (level 9)'),
    how: T('Krenta iš Xyclucian, the Chimera kartu su raktu į Trial of Chaos.', 'Drops from Xyclucian, the Chimera together with the key to the Trial of Chaos.'),
    good: 2, confidence: 'single', sources: [MLOOT],
  },
  {
    id: 'a3-machinarium-vault', zone: 'G3_6_1', from: 32, to: 42, kind: 'currency', once: false,
    what: T('Auksas ir rare skrynios už užrakintų durų', 'Gold and rare chests behind a locked door'),
    how: T('Atlikusiu Small Soul Core atrakink lobyną. Pirma panaudok po vieną Blackjaw durims ir išėjimui.', 'Unlock the vault with a spare Small Soul Core. First use one for Blackjaw’s door and one for the exit.'),
    good: 1, confidence: 'confirmed', sources: [SEC3, WALK, LEVEL],
  },
  {
    id: 'a3-sanctum-nexus', zone: 'G3_6_2', from: 33, to: 45, kind: 'gems', once: true,
    what: T('Uncut Spirit Gem (10 lygio)', 'Uncut Spirit Gem (level 10)'),
    how: T('Ieškok Grand Soul Core Nexus ir paspausk. Tai mini tik vienas šaltinis, tad specialiai dėl to negrįžk.', 'Look for the Grand Soul Core Nexus and click it. Only one source lists it, so do not go back just for this.'),
    good: 2, confidence: 'single', sources: [MLOOT],
  },
  {
    id: 'a3-sanctum-altar', zone: 'G3_6_2', from: 33, to: 45, kind: 'craft', once: true,
    what: T('Nemokamas corrupt vienam daiktui', 'One free corruption'),
    how: T('Paquate’s Mechanism už įėjimo veikia kaip Vaal Orb. Tinka atsarginei skill gem kopijai (gali gauti lizdą), bet nedėk ginklo, be kurio neapsieisi.', 'Paquate’s Mechanism behind the entrance works like a Vaal Orb. Good for a spare copy of a skill gem (it may gain a socket), but never put in a weapon you cannot replace.'),
    good: 1, confidence: 'confirmed', sources: [SEC3, MLOOT, WALK, CC3],
  },
  {
    id: 'a3-waterways-narag', zone: 'G3_2_2', from: 34, to: 45, kind: 'gear', once: true,
    what: T('Rare ginklas', 'A rare weapon'),
    how: T('Narag’s Hut: nukauk Narag of the Vile Word. Jos meteoras krenta ilgai, spėsi pasitraukti. Ginklo tipas atsitiktinis.', 'Narag’s Hut: kill Narag of the Vile Word. Her meteor takes long to cast, so you have time to move. The weapon type is random.'),
    good: 2, confidence: 'confirmed', sources: [SEC3, WALK, CC3],
  },
  {
    id: 'a3-waterways-belt', zone: 'G3_2_2', from: 34, to: 45, kind: 'gear', once: true,
    what: T('Rare diržas', 'A rare belt'),
    how: T('Prie įėjimo į The Azak Bog rask Ravaged Corpse, iškviesk Servi ir pakalbėk. Kai kurie gidai šį diržą dar rodo Jungle Ruins (Jungle Grave).', 'Near the entrance to The Azak Bog find the Ravaged Corpse, summon Servi and talk to her. Some guides still place this belt in the Jungle Ruins (Jungle Grave).'),
    good: 2, confidence: 'single', sources: [WALK, CCTIPS],
  },
  {
    id: 'a3-bog-charm', zone: 'G3_7', from: 34, to: 45, kind: 'charms', once: true,
    what: T('Magic charm pasirinktinai', 'A magic charm of your choice'),
    how: T('Po Ignagduk nunešk Ghastly Spear Servi. Rinkis Thawing (nuo Freeze), jei jo dar neturi.', 'After Ignagduk take the Ghastly Spear to Servi. Pick Thawing (against Freeze) if you do not have one yet.'),
    good: 2, confidence: 'confirmed', sources: [WALK, LEVEL, CC3],
  },
  {
    id: 'a3-bog-farm', zone: 'G3_7', from: 30, to: 41, kind: 'xp', once: false,
    what: T('Geriausias Act 3 XP ir Item Rarity buff’as', 'The best Act 3 XP and an Item Rarity buff'),
    how: T('Didelėje atviroje vietoje uždek visus Flameskin Ritual stulpus – gausi Fire Resistance ir Rarity. Išvalyk, spausk Respawn at Checkpoint ir kartok, kol pasiveji lygį.', 'In the big open area light every Flameskin Ritual effigy for Fire Resistance and Rarity. Clear it, press Respawn at Checkpoint and repeat until your level catches up.'),
    good: 3, confidence: 'single', sources: [EXP, SEC3, CCRUN],
  },
  {
    id: 'a3-drowned-quarters', zone: 'G3_8', from: 35, to: 43, kind: 'currency', once: false,
    what: T('Auksas, skrynios ir rare priešai rūsiuose', 'Gold, chests and rare monsters in the cellars'),
    how: T('Dairykis įėjimų į namus ir rūsius (Foul Quarters) – užsuk pakeliui.', 'Watch for entrances to houses and cellars (Foul Quarters) and duck in on the way.'),
    good: 1, confidence: 'confirmed', sources: [SEC3, WALK],
  },
  {
    id: 'a3-vault-mektul', zone: 'G3_9', from: 36, to: 50, kind: 'craft', once: true,
    what: T('Forgemaster’s Bench, Artificer’s Orb, Uncut Skill Gem (10 lygio)', 'Forgemaster’s Bench, Artificer’s Orb, Uncut Skill Gem (level 10)'),
    how: T('Nukauk Mektul per maždaug 4 minutes ir nunešk plaktuką Oswald. Jei trūksta damage, pasiimk waypoint ir grįžk po Act 3. Suolas iš 3 vienodų daiktų daro 1 naują.', 'Kill Mektul within about 4 minutes and take the hammer to Oswald. If your damage is low, grab the waypoint and return after Act 3. The bench turns 3 identical items into 1 new one.'),
    good: 2, confidence: 'confirmed', sources: [WALK, MLOOT, SEC3, CC3],
  },
  {
    id: 'a3-apex-crone', zone: 'G3_11', from: 36, to: 47, kind: 'vendor', once: false,
    what: T('Paslėpta pardavėja: papuošalai ir caster daiktai', 'Hidden vendor: jewellery and caster gear'),
    how: T('Cauldron Keeper (The Gentle Crone). Ieškok žiedų ir amuleto su life, resistances ir flat damage.', 'The Cauldron Keeper (The Gentle Crone). Look for rings and an amulet with life, resistances and flat damage.'),
    good: 2, confidence: 'confirmed', sources: [SEC3, WALK, CC3],
  },
  {
    id: 'a3-apex-mushrooms', zone: 'G3_11', from: 36, to: 47, kind: 'gear', once: true,
    what: T('Life ir Mana Flask su quality', 'Life and Mana Flasks with quality'),
    how: T('Surink raudoną, žalią ir mėlyną grybą ir įmesk į Cauldron Keeper katilą.', 'Collect the red, green and blue mushrooms and put them in the Cauldron Keeper’s cauldron.'),
    good: 2, confidence: 'confirmed', sources: [SEC3, WALK, CC3],
  },
  {
    id: 'a3-kopec-ketzuli', zone: 'G3_12', from: 37, to: 48, kind: 'gems', once: true,
    what: T('Uncut Skill Gem (11 lygio) – tinka Worldcutter', 'Uncut Skill Gem (level 11): enough for Worldcutter'),
    how: T('Krenta iš Ketzuli, High Priest of the Sun. Worldcutter – dvirankio kardo skill’as bosams, reikalauja 41 lygio.', 'Drops from Ketzuli, High Priest of the Sun. Worldcutter is a two-hand sword skill for bosses and needs level 41.'),
    good: 3, confidence: 'single', sources: [MLOOT, DUEL],
  },
  {
    id: 'a3-utzaal-idols', zone: 'G3_14', from: 38, to: 50, kind: 'currency', once: true,
    what: T('Auksiniai stabai: 3 000, 4 000 ir 6 000 aukso', 'Golden idols: 3,000, 4,000 and 6,000 gold'),
    how: T('Ieškok Napuatzi, Azcapa ir Uromoti namų (durys prie checkpoint) Utzaal, o jei nerandi – ir Aggorat. Stabus parduok Oswald. Senesni gidai rašo 500–1 500, bet nuo 0.5 jis moka daugiau.', 'Look for the quarters of Napuatzi, Azcapa and Uromoti (doorways near checkpoints) in Utzaal, and in Aggorat if you miss them. Sell the idols to Oswald. Older guides say 500-1,500, but he pays more since 0.5.'),
    good: 2, confidence: 'confirmed', sources: [PN05, MLOOT, SEC3],
  },
  {
    id: 'a3-utzaal-viper', zone: 'G3_14', from: 38, to: 48, kind: 'gems', once: true,
    what: T('Uncut Support Gem', 'Uncut Support Gem'),
    how: T('Krenta iš bosės Viper Napuatzi.', 'Drops from the boss Viper Napuatzi.'),
    good: 1, confidence: 'single', sources: [MLOOT],
  },
  {
    id: 'a3-league-treasuries', zone: 'G3_town', from: 33, to: 46, kind: 'gear', once: true,
    what: T('Lygos mūšių lobynai: auksas, daiktai, craftinimo medžiagos', 'League battle treasuries: gold, items and crafting materials'),
    how: T('Varric mūšiai: Azak Village (38), Menacing Ritual Site (40), Foreboding Village (44). Upgrading Forgemark’us naudok iškart – virš 35 item level jie nebeveikia.', 'Varric’s battles: Azak Village (38), Menacing Ritual Site (40), Foreboding Village (44). Use Upgrading Forgemarks right away: they stop working above item level 35.'),
    good: 2, confidence: 'single', sources: [CCLEAGUE, PN10],
  },
];

export const hints = {
  // Act 1
  G1_1: { text: T('Vienas kelias: eik krantu aukštyn. Gale laukia Bloated Miller, už jo – miestas.', 'One path: follow the shore up. The Bloated Miller waits at the end, the town is behind it.'), confidence: 'confirmed', sources: [CCRUN, WALK] },
  G1_2: { text: T('Beira paprastai viduryje arba šiauriau, girdėsi jos dainavimą. Mud Burrow su waypoint ir stovykla su skrynia būna priešingose pusėse. Išėjimas į Grelwood dažniausiai viršuje dešinėje.', 'Beira is usually in the middle or a bit north; listen for her singing. Mud Burrow with the waypoint and the camp with the chest sit on opposite sides. The Grelwood exit is usually top right.'), confidence: 'confirmed', sources: [WALK, LAY1, CCRUN] },
  G1_3: { text: T('Siaura vingiuota ola be waypoint. Eik iki galo pas The Devourer ir grįžk portalu.', 'A narrow winding burrow with no waypoint. Go to the end for The Devourer and take a portal back.'), confidence: 'confirmed', sources: [WALK, LEVEL] },
  G1_4: { text: T('Sek upę – ji veda į The Red Vale (įėjimas paprastai netoli Brambleghast arenos). Švytinčios šaknys veda prie Tree of Souls, oranžiniai grybai – prie The Grim Tangle.', 'Follow the river to The Red Vale (the entrance is usually near the Brambleghast arena). Glowing roots lead to the Tree of Souls, orange mushrooms to The Grim Tangle.'), confidence: 'confirmed', sources: [LAY1, LEVEL, CCRUN] },
  G1_5: { text: T('Trys obeliskai paprastai išsidėstę plačiu ratu – apeik zoną palei kraštą. Pakeliui atidaryk visas Refined Arms krūvas.', 'The three obelisks usually sit on a wide loop: go around the edge of the zone. Open every Refined Arms pile on the way.'), confidence: 'confirmed', sources: [LEVEL, LAY1, CCRUN] },
  G1_6: { text: T('Eik priešinga kryptimi nuo įėjimo – išėjimas į Cemetery paprastai kitame zonos gale. The Rotten Druid dažnai nuošaliau.', 'Head away from the entrance: the Cemetery exit is usually at the other end. The Rotten Druid is often off the main route.'), confidence: 'confirmed', sources: [LAY1, CCRUN] },
  G1_7: { text: T('Eik palei kraštą: kapai ir Ancient Ruins sarkofagas paprastai prie išorinių sienų. Memorial Gate – šalia Lachlann.', 'Follow the edge: the tombs and the Ancient Ruins sarcophagus are usually along the outer walls. The Memorial Gate is next to Lachlann.'), confidence: 'confirmed', sources: [LAY1, WALK, CCRUN] },
  G1_8: { text: T('Nuo įėjimo eik per rato formos kambarį viduryje tiesiai į kitą galą – ten dažniausiai Draven. Jei ne, tikrink ilgą sieną įėjimo pusėje. Jo arenos kraštas žemėlapyje briaunotas.', 'From the entrance go through the wheel-shaped room in the middle to the far end: Draven is usually there. If not, check the long wall on the entrance side. His arena has a ribbed edge on the map.'), confidence: 'single', sources: [LAY1] },
  G1_9: { text: T('Asinia dažniausiai zonos viršuje: eik koridoriais per vidurį aukštyn. Siauras koridorius su checkpoint ir skrynia – pasala su support gem.', 'Asinia is usually at the top: take the corridors through the middle and up. A narrow corridor with a checkpoint and a chest is the ambush with the support gem.'), confidence: 'single', sources: [LAY1, SEC1] },
  G1_11: { text: T('Svarbios vietos paprastai prie kampų, tad eik pakraščiu. Kelio ženklai veda į Ogham Farmlands, kruvini pėdsakai – pas The Crowbell (mediniai varteliai ir duobė), o skėriai po Ritual – į Freythorn.', 'Places of interest are usually near the corners, so follow the edge. Signposts lead to Ogham Farmlands, bloody tracks to The Crowbell (wooden swing gate and a pit), and the locusts after the Ritual to Freythorn.'), confidence: 'confirmed', sources: [LAY1, LEVEL, CCRUN] },
  G1_12: { text: T('Užbaigus kiekvieną Ritual, tamsos ar skėrių pėdsakas rodo į kitą. Boso altorius dažnai priešais įėjimą, kitame gale.', 'After each Ritual a trail of darkness or locusts points to the next one. The boss altar is often opposite the entrance.'), confidence: 'confirmed', sources: [LAY1, CCRUN] },
  G1_13_1: { text: T('Išėjimas į Ogham Village paprastai priešingoje sienoje nuo įėjimo. Eik pagrindiniu keliu iki vežimų užtvaros – Una’s Lute trobelėje už jos, reikia apeiti.', 'The exit to Ogham Village is usually on the wall opposite the entrance. Follow the main road to the blocking carts: Una’s Lute is in a hut behind them, walk around.'), confidence: 'confirmed', sources: [LAY1, CCRUN, LEVEL] },
  G1_13_2: { text: T('Laikykis dešinės sienos ir eik į šiaurę – ten paprastai The Executioner. Renly įrankiai dideliame pastate su priekalo iškaba, prie durų checkpoint.', 'Hug the right wall and go north, where The Executioner usually is. Renly’s tools are in a large building with an anvil sign and a checkpoint at the door.'), confidence: 'confirmed', sources: [LAY1, SEC1, CCRUN] },
  G1_14: { text: T('Zona paprastai U formos: eik lanku iki Ogham Manor. The Gallows – prie išorinės sienos maždaug pusiaukelėje, šalia checkpoint.', 'The zone is usually U-shaped: follow the curve to Ogham Manor. The Gallows are on an outer wall about halfway, near a checkpoint.'), confidence: 'confirmed', sources: [LAY1, SEC1, WALK] },
  G1_15: { text: T('Kiekviename aukšte eik priešinga kryptimi nuo įėjimo, per tiltą. Candlemass – pirmame aukšte, paprastai prie šiaurinės sienos. Count Geonor – paskutiniame, nusileidus liftu.', 'On each floor go away from the entrance and across the bridge. Candlemass is on the first floor, usually by the north wall. Count Geonor is on the last floor, down the lift.'), confidence: 'confirmed', sources: [LAY1, CCRUN, SEC1] },

  // Act 2
  G2_1: { text: T('Žemėje įsmeigtos ietys rodo kryptį į Rathbreaker. Prieš pat jo areną paprastai siauras kanjonas.', 'Spears stuck in the ground point towards Rathbreaker. A narrow canyon usually comes right before his arena.'), confidence: 'single', sources: [GTD2, CCRUN, LAY2] },
  G2_10_1: { text: T('Eik tik per tiltus, prieš kuriuos yra checkpoint – kiti dažnai aklavietė. Pasiklydęs laikykis sienos. Faridun War Cache – prie checkpoint iškart už tilto.', 'Only cross bridges that have a checkpoint before them, the others are often dead ends. If lost, hug a wall. The Faridun War Cache is by a checkpoint right after a bridge.'), confidence: 'confirmed', sources: [GTD2, CCRUN, LAY2, WALK] },
  G2_10_2: { text: T('Nusileidęs liftu eik vis į šiaurę (aukštyn) – Rudja paprastai viršutiniame kampe.', 'After the lift keep going north (up): Rudja is usually in the top corner.'), confidence: 'single', sources: [LAY2] },
  G2_2: { text: T('Ties kolona su lore knyga kelias skiriasi: geltoni popieriniai antspaudai ant sienų veda pas Balbala, kita kryptis – į The Halani Gates. Išėjimas paprastai priešingoje pusėje nuo įėjimo.', 'The path splits at a pillar with a lore book: yellow paper seals on the walls lead to Balbala, the other way to The Halani Gates. The exit is usually away from the entrance.'), confidence: 'confirmed', sources: [LAY2, GTD2, CCRUN, LEVEL] },
  G2_3: { text: T('Beveik tiesus kelias: trys vartai iš eilės, tarp jų tiltai. Prie pirmų iškviesk Asala, trečius rasi sulaužytus – už jų Jamanra.', 'Nearly a straight path: three gates in a row with bridges between. Summon Asala at the first; the third is broken and Jamanra is behind it.'), confidence: 'confirmed', sources: [LAY2, GTD2, CCRUN] },
  G2_5_1: { text: T('Aiškaus modelio nėra: pasirink vieną išorinę sieną ir sek ją. Pakeliui paprastai rasi Lightless Passage, toliau ta pačia siena – The Bone Pits.', 'No clear pattern: pick one outer wall and follow it. You usually pass the Lightless Passage, then The Bone Pits along the same wall.'), confidence: 'confirmed', sources: [LAY2, GTD2, CCRUN] },
  G2_5_2: { text: T('Boso kambarys paprastai beveik tiesiai priešais įėjimą, kitame gale. Sek sieną su checkpoint. Mušk hienas, kol iškris Sun Clan Relic.', 'The boss room is usually almost straight across from the entrance. Follow the wall with the checkpoint. Kill hyenas until the Sun Clan Relic drops.'), confidence: 'confirmed', sources: [LAY2, GTD2, CCRUN] },
  G2_4_1: { text: T('Eik ta kryptimi, į kurią žiūri įėjimas. Kabala duobė su checkpoint – prie didelio pusiau užpustyto apvalaus pastato, o The Lost City paprastai priešingame kampe, už didelio tilto.', 'Head the way the entrance faces. Kabala’s pit with a checkpoint is by a large half-buried round building; The Lost City is usually in the opposite corner, past a big bridge.'), confidence: 'confirmed', sources: [LAY2, GTD2, LEVEL, CCRUN] },
  G2_4_2: { text: T('Dvi didelės dalys, sujungtos V formos tiltu – jis paprastai pirmos dalies kairiame arba dešiniame krašte. Už jo eik iki tolimos sienos: ten išėjimas į Buried Shrines, jo plytelė sparnų formos.', 'Two large halves joined by a V-shaped bridge, usually at the far left or far right of the first half. Past it go to the far wall: the Buried Shrines exit has a wing-like shape.'), confidence: 'single', sources: [LAY2] },
  G2_4_3: { text: T('Vėl dvi dalys su dviem tiltais. Perėjęs tiltą aukštyn, boso paprastai ieškok šiauriausiame taške, žemyn – rytuose. Žiedų kambarys turi checkpoint ir lore knygą.', 'Again two halves joined by two bridges. If you cross a bridge going up, the boss is usually at the far north; going down, in the east. The ring room has a checkpoint and a lore book.'), confidence: 'single', sources: [LAY2] },
  G2_6: { text: T('Titan Grotto vartai paprastai beveik tiesiai nuo įėjimo. Tris Ancient Seals rasi eidamas išoriniu kraštu, prie titanų statulų ir checkpoint. Relic Altar – prie waypoint.', 'The Titan Grotto gate is usually almost straight ahead from the entrance. Find the three Ancient Seals along the outer edge, by titan statues and checkpoints. The Relic Altar is near the waypoint.'), confidence: 'confirmed', sources: [LAY2, WALK, CCRUN] },
  G2_7: { text: T('Nepaisant vingių, laikykis krypties į priešingą pusę nuo įėjimo: ten paprastai ilgi laiptai pas Zalmarath.', 'Ignore the twists and keep heading to the side opposite the entrance: long stairs there usually lead to Zalmarath.'), confidence: 'single', sources: [LAY2] },
  G2_8: { text: T('Final Letter ieškok prie apvalių pastatų papėdės antroje zonos pusėje. Plytomis grįstas takas veda į Path of Mourning, paprastai tolimiausiame krašte. Artificer’s Orb skeletas – prie išorinės sienos pirmoje pusėje.', 'Look for the Final Letter at the foot of the round buildings in the second half. A brick path leads to the Path of Mourning, usually at the far edge. The Artificer’s Orb skeleton is by an outer wall in the first half.'), confidence: 'confirmed', sources: [GTD2, LAY2, LEVEL, WCRAFT] },
  G2_9_1: { text: T('Apvalūs pastatai, sujungti siaurais tiltais. Išėjimas paprastai priešingoje pusėje nuo įėjimo; šuolio ar dash skill’as sutaupo daug laiko.', 'Round buildings joined by narrow bridges. The exit is usually on the side opposite the entrance; a leap or dash skill saves a lot of time.'), confidence: 'confirmed', sources: [LAY2, GTD2, CCRUN] },
  G2_9_2: { text: T('Tor Gul paprastai tiesiai priešais įėjimą, kitame gale. Laikykis tos linijos, o išsišakojime rinkis pusę su checkpoint – ten dažniau Sisters of Garukhan. Paspaudus šventyklą atgyja statulos.', 'Tor Gul is usually straight across from the entrance. Stay on that line and at a fork take the side with the checkpoint, where the Sisters of Garukhan tend to be. Clicking the shrine wakes the statues.'), confidence: 'confirmed', sources: [LAY2, GTD2, CCRUN] },
  G2_11: { text: T('Paprastai tiesus kelias: eik tolyn nuo įėjimo iki Dreadnought.', 'Usually a straight path: keep moving away from the entrance to the Dreadnought.'), confidence: 'old', sources: [LAY2] },
  G2_12: { text: T('Vagonai eina viena linija – judėk tik pirmyn. Nuo 0.5 bosas Jamanra yra čia pat, atskiros Vanguard zonos nebėra. Paskutinis checkpoint prieš jį – gera vieta XP.', 'The wagons form one line, just move forward. Since 0.5 the boss Jamanra is in this zone, there is no separate Vanguard. The last checkpoint before him is a good XP spot.'), confidence: 'confirmed', sources: [PN05, LAY2, LEVEL] },

  // Act 3
  G3_1: { text: T('Eik priešinga kryptimi nuo įėjimo iki tolimos sienos ir sek ją – ten Ziggurat Encampment. Orok Campfire paprastai prie tos pačios sienos, į kairę ar dešinę: trobelės su dideliais žaliais lapais ir checkpoint.', 'Go away from the entrance to the far wall and follow it to the Ziggurat Encampment. The Orok Campfire is usually along the same wall, left or right: huts with big green leaves and a checkpoint.'), confidence: 'single', sources: [LAY3] },
  G3_3: { text: T('Išėjimas į Infested Barrens paprastai prie išorinio krašto, priešais miestą. The Venom Crypts durys – prie waypoint. Silverfist – tarp akmeninių griuvėsių. Pakalbink Gwendolyn: ji gali parodyti išėjimą žemėlapyje.', 'The Infested Barrens exit is usually on an outer edge opposite the town. The Venom Crypts door is by the waypoint. Silverfist is among stone ruins. Talk to Gwendolyn: she may mark the exit on your map.'), confidence: 'confirmed', sources: [LEVEL, LAY3, CCRUN] },
  G3_4: { text: T('Dėsningumo šaltiniai nerado. Ieškok Den of the Serpent Priestess – ten lavonas su Corpse-snake Venom – ir grįžk portalu.', 'Sources found no fixed pattern. Look for the Den of the Serpent Priestess, where the corpse with the Corpse-snake Venom lies, and portal out.'), confidence: 'confirmed', sources: [SEC3, LEVEL, LAY3] },
  G3_2_1: { text: T('Laikykis išorinės sienos – prie jos paprastai išėjimas į Chimeral Wetlands. Waypoint prie akmeninės platformos šalia vandens. Į The Azak Bog iš čia nebepateksi, eik per The Matlan Waterways.', 'Hug the outer wall: the exit to the Chimeral Wetlands is usually on it. The waypoint is by a stone platform near the water. You can no longer reach The Azak Bog from here, go through The Matlan Waterways.'), confidence: 'confirmed', sources: [LEVEL, LAY3, CCRUN, WALK] },
  G3_5: { text: T('Sek išorinę sieną. Temple of Chaos paprastai zonos viršuje, o Xyclucian arena (už jos Jiquani’s Machinarium) – atsukta į vakarus.', 'Follow the outer wall. The Temple of Chaos is usually at the top, and Xyclucian’s arena (with Jiquani’s Machinarium behind it) faces west.'), confidence: 'single', sources: [LAY3] },
  G3_6_1: { text: T('Pirmas Small Soul Core – viename iš dviejų šoninių kambarių prie įėjimo. Toliau centrinis koridorius paprastai tiesiai veda į Jiquani’s Sanctum, o Blackjaw būna toli kairėje arba dešinėje.', 'The first Small Soul Core is in one of the two side rooms by the entrance. Then the central corridor usually runs straight to Jiquani’s Sanctum; Blackjaw is far left or far right.'), confidence: 'confirmed', sources: [LEVEL, LAY3, CCRUN] },
  G3_6_2: { text: T('Du beveik veidrodiniai sparnai, kiekvieno gale po generatorių. Jei nerandi Medium Soul Core, spausk Respawn at Checkpoint prie generatoriaus – jis gali atsirasti arčiau (nešamą core prarasi).', 'Two nearly mirrored wings, each with a generator at the back. If you cannot find a Medium Soul Core, use Respawn at Checkpoint by the generator: it may appear closer (you lose any core you carry).'), confidence: 'confirmed', sources: [LAY3, LEVEL, CCRUN] },
  G3_2_2: { text: T('Lipk ant plokščių ir nuleisk vandenį. Waypoint paprastai už pusės kelio, būtinai paimk: nuo jo pasieksi The Azak Bog. Narag’s Hut – džiunglių takas po arka su kaukolėmis.', 'Step on the plates to drain the water. The waypoint is usually a bit past halfway, be sure to take it for The Azak Bog. Narag’s Hut is down a jungle path under an arch with skulls.'), confidence: 'confirmed', sources: [LEVEL, SEC3, CCRUN] },
  G3_7: { text: T('Ignagduk dažniausiai zonos viršutiniame dešiniame ketvirtyje. Prieš ją – didelė atvira vieta su ritualo stulpais.', 'Ignagduk is usually in the top right quarter of the zone. Before her there is a big open area with ritual effigies.'), confidence: 'single', sources: [LAY3, CCRUN] },
  G3_8: { text: T('Du dideli kvartalai, tarp jų siaura vieta su pasala. Už jos suk į kairę arba dešinę – ten Apex of Filth. The Molten Vault paprastai pirmo kvartalo gale arba antro šone. Laikykis sienos.', 'Two big blocks with a narrow ambush spot between. Past it turn left or right for the Apex of Filth. The Molten Vault is usually at the end of the first block or the side of the second. Hug a wall.'), confidence: 'single', sources: [LAY3, LEVEL] },
  G3_9: { text: T('Patrauk svertą ir sek ištekėjusį auksą – jis veda pas Mektul. Užblokuotus kelius atveria Frost Core iš šoninių kambarių.', 'Pull the lever and follow the molten gold: it leads to Mektul. Frost Cores from the side rooms clear the blocked paths.'), confidence: 'single', sources: [WALK] },
  G3_11: { text: T('Eik į centrinę platformą su lore knyga ir toliau ta pačia kryptimi pro arką. Nuo checkpoint suk į kairę per tiltelį – Queen of Filth paprastai prie tolimos sienos, kairėje arba dešinėje.', 'Go to the central platform with the lore book and continue the same way under the arch. From the checkpoint turn left over a small bridge: the Queen of Filth is usually by the far wall, left or right.'), confidence: 'single', sources: [LAY3] },
  G3_12: { text: T('Trikampė šventykla: laiptai aukštyn viename iš kampų, tad tikrink juos iš eilės. Antrame aukšte, jei yra praraja, eik ta kryptimi, kuria ją kerti. Laikykis šešėlyje.', 'A triangular temple: the stairs up are in one of the corners, so check them in turn. On the second floor, if there is a rift, head the way you cross it. Stay in the shade.'), confidence: 'confirmed', sources: [LAY3, LEVEL, CCRUN] },
  G3_14: { text: T('Sek pagrindinę gatvę iki Viper Napuatzi. Po jos suk į kairę arba dešinę – kelias į Aggorat vienoje iš pusių, iškart už checkpoint.', 'Follow the main road to Viper Napuatzi. After her turn left or right: the way to Aggorat is on one of the sides, just past a checkpoint.'), confidence: 'confirmed', sources: [LAY3, LEVEL, CCRUN] },
  G3_16: { text: T('Eik pirmyn, kol išgirsi minią šaukiant „Atziri“ – tiesiai per jų platformą ir pro arką. Už jos suk į kairę arba dešinę (kita pusė paprastai aklavietė), tada vėl pirmyn iki laiptų.', 'Go forward until you hear the crowd chanting "Atziri": straight across their platform and through the arch. Then turn left or right (the other side is usually a dead end) and go on to the stairs.'), confidence: 'single', sources: [LAY3] },
  G3_17: { text: T('Laikykis vidurio linijos nuo įėjimo ir eik pirmyn per tiltus – Doryani paprastai tiesiai priešingoje pusėje.', 'Stay on the centre line from the entrance and go forward over the bridges: Doryani is usually straight across.'), confidence: 'single', sources: [LAY3] },
};

export const advice = [
  { from: 1, to: 15, text: T('Regal, Exalted ir Alchemy Orb’us taupyk 16 lygio ginklui. Act 1 užtenka Transmutation ir Augmentation, pirmiausia ant naujo ginklo ir batų.', 'Save Regal, Exalted and Alchemy Orbs for your level 16 weapon. In Act 1 Transmutation and Augmentation are enough, first on a new weapon and boots.'), sources: [WCRAFT, CCWEAP, LEVEL] },
  { from: 1, to: 12, text: T('Iš pradžių daiktus parduok už auksą (flask’ams, ginklui), vėliau magic ir rare disenchant’ink: gausi Transmutation ir Regal shard’ų.', 'Sell items for gold at first (flasks, weapon), later disenchant magic and rare ones for Transmutation and Regal shards.'), sources: [LEVEL] },
  { from: 4, to: 20, text: T('Ginklus lygink pagal damage, o ne spalvą: magic ant naujos bazės dažnai lenkia seną rare.', 'Compare weapons by damage, not colour: a magic weapon on a new base often beats an old rare.'), sources: [LEVEL, CCWEAP] },
  { from: 10, to: 45, text: T('Visus nereikalingus daiktus su lizdais ar quality ardyk Salvage Bench: gausi Artificer’s Shard’ų (iš jų susideda Artificer’s Orb) ir quality currency.', 'Salvage all spare items with sockets or quality at the Salvage Bench: you get Artificer’s Shards (they combine into an Artificer’s Orb) and quality currency.'), sources: [LEVEL, SEC1, CCTIPS] },
  { from: 13, to: 45, text: T('Lizdams yra penki garantuoti Artificer’s Orb’ai: Ogham Village, Mawdun Quarry, Deshar, The Venom Crypts quest’as ir The Molten Vault. Pirmuosius dėk į ginklą.', 'There are five guaranteed Artificer’s Orbs for sockets: Ogham Village, Mawdun Quarry, Deshar, The Venom Crypts quest and The Molten Vault. Use the first ones on your weapon.'), sources: [WALK, MLOOT, GTD2] },
  { from: 16, to: 22, text: T('Svarbiausias Act 2 darbas – 16 lygio ginklas. Dvirankiam kardui tai Rippled Longsword: pirk magic su stipriu physical ar flat damage, tada Lesser Essence of Abrasion arba Regal, po to Exalted, runos ir Whetstone’ai.', 'The key job in Act 2 is a level 16 weapon. For a two-hand sword that is the Rippled Longsword: get a magic one with strong physical or flat damage, then a Lesser Essence of Abrasion or a Regal, then Exalted Orbs, runes and Whetstones.'), sources: [WCRAFT, CCWEAP, DB2H] },
  { from: 16, to: 45, text: T('Vendor’ius tikrink po kiekvieno lygio, o būtinai – kai atsiranda nauja dvirankio kardo bazė: 16, 23, 27, 33, 37 ir 45 lygyje.', 'Check vendors after each level, and always when a new two-hand sword base unlocks: at levels 16, 23, 27, 33, 37 and 45.'), sources: [DB2H, CCTIPS, LEVEL] },
  { from: 16, to: 40, text: T('Ant ginklo ieškok physical ir flat damage, attack speed ir „Level of all Melee Skills“. Accuracy kol kas beveik nieko neduoda.', 'On a weapon look for physical and flat damage, attack speed and "Level of all Melee Skills". Accuracy does almost nothing for you yet.'), sources: [WCRAFT, CCWEAP, DUEL] },
  { from: 10, to: 45, text: T('Ginklas su dviem lizdais ir bet kokiomis damage runomis – pigiausias damage šuolis. Physical kardui dažniausiai tinka Iron Rune, kitiems – Storm Rune. Trūkstamus resistances taisyk runomis šarvuose.', 'A weapon with two sockets and any damage runes is the cheapest damage jump. Iron Rune usually suits a physical sword, otherwise Storm Rune. Fix missing resistances with runes in armour.'), sources: [LEVEL, WCRAFT] },
  { from: 16, to: 33, text: T('Batai su movement speed: 10% nuo pradžių, 15% nuo 16, 20% nuo 33 lygio. Act 2 dar gali iškristi unikalūs Beetlebite batai (reikia 16 lygio).', 'Boots with movement speed: 10% from the start, 15% from level 16, 20% from 33. The unique Beetlebite boots can also drop in Act 2 (they need level 16).'), sources: [LEVEL, PN10, CC2] },
  { from: 17, to: 27, text: T('Tris dykumos užduotis daryk tokia tvarka: Mastodon Badlands ir The Bone Pits, tada Keth, galiausiai Valley of the Titans – tuomet abi relikvijas padėsi iškart.', 'Do the three desert quests in this order: Mastodon Badlands and The Bone Pits, then Keth, then Valley of the Titans, so you can place both relics at once.'), sources: [GTD2, CC2, WALK] },
  { from: 18, to: 24, text: T('Pasilik vieną 7 lygio Uncut Skill Gem: 22 lygyje iš jo išpjausi Cyclone, kuris veikia ir su dvirankiu kardu.', 'Keep one level 7 Uncut Skill Gem: at level 22 you can cut Cyclone from it, and it works with a two-hand sword.'), sources: [DUEL, DB2H] },
  { from: 20, to: 32, text: T('Nuo Buried Shrines stebėk lygį. Orientyrai įeinant: Buried Shrines ~21, Deshar ~24, Dreadnought ~26, Act 3 – bent 28–29. Per daug atsilikus XP smarkiai krenta.', 'Watch your level from the Buried Shrines on. Targets on entry: Buried Shrines about 21, Deshar 24, Dreadnought 26, Act 3 at least 28-29. XP drops sharply if you fall too far behind.'), sources: [EXP, CCRUN] },
  { from: 16, to: 45, text: T('Rare rink visus: arba nešiok, arba disenchant’ink į Regal shard’us. Iš magic imk tik tai, ko reikia: papuošalus, batus, dvirankius kardus ir flask’us.', 'Pick up all rares: wear them or disenchant them into Regal shards. Of the magic items take only what you need: jewellery, boots, two-hand swords and flasks.'), sources: [LEVEL] },
  { from: 28, to: 38, text: T('Regal ir Exalted Orb’us vėl kaupk 33 lygio ginklui (Flourished Longsword). Lesser Essence’ai tam lygiui jau per silpni – naudok paprastus.', 'Save Regal and Exalted Orbs again for a level 33 weapon (Flourished Longsword). Lesser Essences are too weak by then, use the normal ones.'), sources: [WCRAFT, CCWEAP, DB2H] },
  { from: 30, to: 45, text: T('Act 3 turi tris paslėptus pardavėjus: Gwendolyn (šarvai, Jungle Ruins), Sebastian (ginklai, Infested Barrens) ir Cauldron Keeper (papuošalai, Apex of Filth). Aplankyk po kiekvieno lygio.', 'Act 3 has three hidden vendors: Gwendolyn (armour, Jungle Ruins), Sebastian (weapons, Infested Barrens) and the Cauldron Keeper (jewellery, Apex of Filth). Visit them after each level.'), sources: [SEC3, CC3, LEVEL] },
  { from: 33, to: 45, text: T('Antroje Act 3 pusėje daug bosų degina. Prieš Ignagduk, Mektul ir Ketzuli susitvarkyk Fire Resistance: Ruby Ring, Ruby Charm arba Desert Rune šarvuose.', 'Many bosses in the second half of Act 3 deal fire damage. Fix your Fire Resistance before Ignagduk, Mektul and Ketzuli: a Ruby Ring, a Ruby Charm or Desert Runes in armour.'), sources: [CC3, LEVEL, WALK] },
];
