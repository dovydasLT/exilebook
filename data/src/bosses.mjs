// Boss help for the campaign, Acts 1-6: what kills you, what to do, what to bring. Researched 2026-12-20 for 1.0.0c.
//
// confidence:
//   confirmed  the damage type and the main danger are described the same way by two or more guides checked for 1.0.
//              A fine positioning tip inside such an entry can still rest on one 1.0 guide.
//   single     only one 1.0 guide describes the fight's mechanics, or two describe it differently. Say it softly.
//   old        only pre-1.0 advice (none left in this file: such details were dropped instead).
// 1.0 did not rework the Act 1-4 fights (the patch notes list only two fixes, for The Bloated Miller and The Devourer),
// so the guides below describe the old fights re-checked for 1.0. Acts 5 and 6 are new and thinner.
// `level` is the area level from data/world.json. `resist` is the damage type to protect against, null when it is mixed.
const T = (lt, en) => ({ lt, en });

// Sources (all read 2026-12-20)
const CC1 = 'https://conquestcapped.com/guides/path-of-exile-2/act-1/';
const CC2 = 'https://conquestcapped.com/guides/path-of-exile-2/act-2/';
const CC3 = 'https://conquestcapped.com/guides/path-of-exile-2/act-3/';
const CC4 = 'https://conquestcapped.com/guides/path-of-exile-2/act-4/';
const CC5 = 'https://conquestcapped.com/guides/path-of-exile-2/act-5/';
const CC6 = 'https://conquestcapped.com/guides/path-of-exile-2/act-6/';
const CCGEO = 'https://conquestcapped.com/guides/path-of-exile-2/count-geonor/';
const CCJAM = 'https://conquestcapped.com/guides/path-of-exile-2/jamanra/';
const CCVIP = 'https://conquestcapped.com/guides/path-of-exile-2/viper-napuatzi/';
const CCYAMA = 'https://conquestcapped.com/guides/path-of-exile-2/yama-the-white/';
const CCTAV = 'https://conquestcapped.com/guides/path-of-exile-2/tavakai/';
const CCRES = 'https://conquestcapped.com/guides/path-of-exile-2/resistances/';
const WALK = 'https://maxroll.gg/poe2/getting-started/path-of-exile-2-campaign-guide';
const LEVEL = 'https://maxroll.gg/poe2/getting-started/comprehensive-league-start-leveling-guide';
const PF1 = 'https://poe2forge.com/guides/path-of-exile-2-act-1-walkthrough/';
const PF2 = 'https://poe2forge.com/guides/path-of-exile-2-act-2-walkthrough/';
const PF3 = 'https://poe2forge.com/guides/path-of-exile-2-act-3-walkthrough/';
const PF4 = 'https://poe2forge.com/guides/path-of-exile-2-act-4-walkthrough/';
const PF5 = 'https://poe2forge.com/guides/path-of-exile-2-act-5-walkthrough/';
const PF6 = 'https://poe2forge.com/guides/path-of-exile-2-act-6-walkthrough/';
const PFGEO = 'https://poe2forge.com/guides/path-of-exile-2-count-geonor/';
const OL = 'https://outputlag.com/guides/path-of-exile-2-1-0-bosses-act-1-act-2-black-strider/';
const RD = 'https://raiddex.com/en/path-of-exile-2/guides/act-bosses';
const MB = 'https://metabot.gg/en/path-of-exile-2/bosses';
const CHARMS = 'https://poe2db.tw/us/Charms';
const FORUM5 = 'https://www.pathofexile.com/forum/view-thread/4026219';

export const bosses = [
  // ---------------------------------------------------------------- Act 1
  {
    zone: 'G1_1', name: 'The Bloated Miller', level: 1, story: true,
    danger: T('Lėtas dvirankis smūgis iš viršaus ir įsibėgėjimas per visą areną. Abu matosi iš užsimojimo.', 'A slow two-handed overhead slam and a charge across the arena. Both show in the wind-up.'),
    tip: T('Ženk į šoną, mušk tarp smūgių, nuo įsibėgėjimo – dodge roll. Paprastus jo smūgius gali blokuoti.', 'Step sideways, hit between swings and dodge roll away from the charge. His basic swings can be blocked.'),
    resist: 'physical', confidence: 'confirmed', sources: [OL, PF1],
  },
  {
    zone: 'G1_2', name: 'Beira of the Rotten Pack', level: 2, story: false,
    danger: T('Šalčio runos žemėje, kurios po akimirkos išsprogsta ledo spygliais, ir ledo žiedas aplink ją, kuris plečiasi. Vėliau prikelia vilkus.', 'Frost runes on the ground that erupt into ice spikes a moment later, and a ring of ice around her that expands. Later she revives wolves.'),
    tip: T('Pirma išmušk vilkus ir nestovėk ant šerkšno. 2 lygio ji sunki – pirma pakilk lygį ar du. Fire skill\'ai ją muša geriausiai.', 'Kill the wolves first and stay off the frost. She is hard at level 2: gain a level or two first. Fire skills hurt her most.'),
    resist: 'cold', confidence: 'confirmed', sources: [CC1, PF1, OL],
  },
  {
    zone: 'G1_3', name: 'The Devourer', level: 3, story: false,
    danger: T('Pasineria ir išnyra po tavimi. Raudonas blyksnis reiškia nuodų purslus į šonus, pažaliavusi galva – smūgį priešais save.', 'It burrows and bursts out under you. A red flash means a poison spray from side to side; a green head means a slam in front of it.'),
    tip: T('Kovok arenos viduryje, toliau nuo rūgšties prie įėjimų. Per nuodų purslus – dodge roll, nuo žalios galvos – pasitrauk.', 'Fight in the middle of the arena, away from the acid at the entrances. Dodge roll through the poison spray and back off from the green head.'),
    resist: 'chaos', confidence: 'confirmed', sources: [CC1, WALK, OL, PF1],
  },
  {
    zone: 'G1_4', name: 'The Brambleghast', level: 4, story: false,
    danger: T('Arena užsidaro už tavęs. Jo sunkus smūgis į žemę (Volatile Slam) gali nužudyti iš karto, jei turi mažai life.', 'The arena locks behind you. Its heavy slam (Volatile Slam) can kill a low-life character in one hit.'),
    tip: T('Kai užsimoja – traukis toliau. Iškviestus vijoklius mušk iš karto. Neik per silpnas.', 'Get away when it winds up. Kill the vines it summons at once. Do not go in too weak.'),
    resist: 'physical', confidence: 'confirmed', sources: [CC1, PF1],
  },
  {
    zone: 'G1_5', name: 'The Rust King', level: 5, story: true,
    danger: T('Kardų ratas aplink jį, kuris iššauna į visas puses, ir sviedinių salvė po dviejų botago kirčių. Kviečia skeletus.', 'A ring of swords around him that fires outward, and a volley of projectiles after two whip slashes. He summons skeletons.'),
    tip: T('Skeletus išmušk, kol jų nedaug. Kai pakyla audra – išeik iš jos pėsčiomis, ne dodge roll\'u; ji gali shock\'inti.', 'Kill the skeletons before they pile up. When the storm starts, walk out of it instead of rolling; it can shock you.'),
    resist: 'physical', confidence: 'confirmed', sources: [CC1, PF1, OL],
  },
  {
    zone: 'G1_6', name: 'The Rotten Druid', level: 6, story: false,
    danger: T('Po garso signalo meta riedulį. Gali perkelti tave ant geltonų grybų, kurie sprogsta.', 'He throws a boulder after an audio cue, and can teleport you onto yellow fungus that explodes.'),
    tip: T('Laikyk dodge roll paruoštą ir nestovėk ant geltonų grybų. Mušk jį, kai kviečia vijoklius – damage tai nutraukia.', 'Keep your dodge roll ready and stay off the yellow fungus. Hit him while he summons vines: damage interrupts it.'),
    resist: 'chaos', confidence: 'single', sources: [CC1, PF1],
  },
  {
    zone: 'G1_7', name: 'Lachlann of Endless Lament', level: 7, story: true,
    danger: T('Earthquake – kardo smūgis, išverčiantis žemę plačiu kūgiu priešais jį; su mažai life užmuša iš karto. Dar paleidžia po žeme besikasančią šmėklą, kuri vejasi.', 'Earthquake: a sword slam that tears up the ground in a wide cone in front of him and can kill a low-life character in one hit. He also sends a burrowing ghost that chases you.'),
    tip: T('Nuo kūgio visada daryk dodge roll į šoną. Nestovėk ant šaltos žemės, kurią palieka šmėklos.', 'Always dodge the cone to the side. Stay off the chilled ground the ghosts leave.'),
    resist: 'cold', confidence: 'confirmed', sources: [CC1, OL, PF1],
  },
  {
    zone: 'G1_8', name: 'Draven, the Eternal Praetor', level: 8, story: true,
    danger: T('Ugninė ietis palieka ugnies taką, o antra lekia ta pačia linija. Po garso signalo trypteli – smūgis eina tiesiai ir platėja į šonus.', 'A fire lance leaves a burning trail and a second one follows the same line. After an audio cue he stomps: the hit travels in a line that widens.'),
    tip: T('Nuo linijų traukis į šoną, ne atgal. Nelipk ant dvasių prie kapų – iš jų kyla Eternal Knight, kuris blokuodamas atspindi damage.', 'Sidestep off the lines, do not back up along them. Do not step on spirits near the graves: they raise an Eternal Knight that reflects damage while blocking.'),
    resist: 'fire', confidence: 'confirmed', sources: [CC1, OL, PF1],
  },
  {
    zone: 'G1_9', name: 'Asinia, the Praetor\'s Consort', level: 8, story: true,
    danger: T('Po tavimi viena po kitos atsiranda keturios Death Runes. Gali užtverti tave kaulų siena.', 'Four Death Runes appear under you one after another. She can also wall you in with bones.'),
    tip: T('Nuolat judėk, o kaulų sieną kuo greičiau pramušk. Nelipk ant dvasių prie kapų.', 'Keep moving, and break the bone wall as fast as you can. Do not step on spirits near the graves.'),
    resist: 'physical', confidence: 'single', sources: [CC1, PF1],
  },
  {
    zone: 'G1_11', name: 'The Crowbell', level: 10, story: false,
    danger: T('Šuolis ir smūgis varpu į žemę, o įsiutęs – ilga smūgių serija priešais save. Beveik visi stiprūs smūgiai turi garso signalą.', 'A leap into a bell slam, and when enraged a long flurry of hits in front of him. Almost every heavy attack has an audio cue.'),
    tip: T('Žaisk gynybiškai: palauk, kol baigs seriją, tada mušk. Nuo šuolio traukis iš nusileidimo vietos.', 'Play defensively: wait for the combo to end, then hit him. Move away from where the leap lands.'),
    resist: 'physical', confidence: 'confirmed', sources: [CC1, OL, PF1],
  },
  {
    zone: 'G1_12', name: 'The King in the Mists', level: 11, story: false,
    danger: T('Ratas ant tavęs: raudonas – stovėk vietoje, violetinis – judėk, kitaip būsi prikaustytas. Jo affliction totem\'as muša vis stipriau, kuo ilgiau gyvas.', 'A circle on you: red means stand still, purple means keep moving, or you are locked in place. His affliction totem hits harder the longer it lives.'),
    tip: T('Totem\'ą nukauk iš karto. Prieš raudoną ratą atsitrauk nuo jo, kad galėtum ramiai stovėti.', 'Kill the totem at once. Get some distance before a red circle so you can stand still safely.'),
    resist: 'chaos', confidence: 'confirmed', sources: [CC1, WALK, PF1],
  },
  {
    zone: 'G1_13_2', name: 'The Executioner', level: 13, story: true,
    danger: T('Kai kirvis įkaista raudonai, seka didelis ugnies sprogimas – stipriausias jo smūgis. Dar numeta giljotiną ir šoka du kartus iš eilės.', 'When his axe glows red a large fire explosion follows: his hardest hit. He also drops a guillotine and leap-slams twice in a row.'),
    tip: T('Pamatęs raudoną kirvį – bėk iš zonos. Nuolat mušk kareivius, kuriuos jis kviečia, kad neapsuptų.', 'Leave the area when the axe glows red. Keep killing the soldiers he calls so they do not surround you.'),
    resist: 'fire', confidence: 'confirmed', sources: [CC1, OL, WALK, PF1],
  },
  {
    zone: 'G1_15', name: 'Candlemass, the Living Rite', level: 15, story: false,
    danger: T('Apgaulingas užsimojimas, po kurio lekia fireball, ugnies kvėpavimas, kuris seka paskui tave, ir ugnies salvės iš nugaros.', 'A fake-out slash followed by a fireball, a fire breath that tracks you, and mortar volleys from his back.'),
    tip: T('Nepulk po pirmo užsimojimo – palauk fireball. Nuo šuolio ir kvėpavimo traukis į šoną.', 'Do not rush in after the first swing: wait for the fireball. Move sideways out of the leap and the breath.'),
    resist: 'fire', confidence: 'confirmed', sources: [CC1, WALK, PF1],
  },
  {
    zone: 'G1_15', name: 'Count Geonor', level: 15, story: true,
    danger: T('Freezing Thrust: sublyksi raudonai ir paleidžia ilgą tiesų šalčio sviedinį – sušaldo, o tada gauni visą seriją; blokuoti negalima. Antroje fazėje pasislepia rūke ir šoka į tave po kiekvienos eilėraščio eilutės – šeši šuoliai.', 'Freezing Thrust: he flashes red and fires a long straight cold projectile that freezes you for the follow-up hits; it cannot be blocked. In phase 2 he hides in fog and dashes at you at the end of each line of his poem, six dashes.'),
    tip: T('Nuo tiesių atakų – į šoną, ne atgal. Nelipk į šerkšno ratus aplink įsmeigtą kardą. Rūke mušk vilkolakius – jie pildo flask\'us. Kardas pakeltas į dangų reiškia spindulius: judėk tarp jų; paskutiniame life ketvirtyje jie raudoni ir nebesibaigia.', 'Move sideways from his straight attacks, not backwards. Stay out of the frost circles around the planted sword. In the fog kill the werewolves: they refill your flasks. Sword raised to the sky means beams: keep moving between them; in the last quarter of his life they turn red and never stop.'),
    resist: 'cold',
    prepare: T('Thawing Charm (nuo 12 lygio) ir 30–40% Cold Resistance: +10% iš Beira ir Sapphire Ring. Flask\'ai pilni.', 'A Thawing Charm (level 12) and 30-40% Cold Resistance: the +10% from Beira and a Sapphire Ring. Full flasks.'),
    confidence: 'confirmed', sources: [CCGEO, RD, PFGEO, WALK, LEVEL, CHARMS],
  },

  // ---------------------------------------------------------------- Act 2
  {
    zone: 'G2_1', name: 'Rathbreaker', level: 16, story: true,
    danger: T('Ties maždaug 60% life kviečia hienų gaują. Arenos pakraščiuose ietininkai nuo uolų mėto ietis.', 'At about 60% life he calls a pack of hyenas. Near the edges of the arena spearmen throw javelins from the cliffs.'),
    tip: T('Laikykis toliau nuo uolų ir turėk area skill\'ą hienoms. Jam kritus dar nušoka ietininkai ir paskutinė hienų gauja – nesiilsėk.', 'Keep away from the cliffs and have an area skill for the hyenas. When he dies the spearmen and one last hyena pack jump in, so stay ready.'),
    resist: 'physical', confidence: 'confirmed', sources: [CC2, WALK],
  },
  {
    zone: 'G2_10_2', name: 'Rudja, the Dread Engineer', level: 18, story: true,
    danger: T('Mėto alyvą – ji lėtina ir mažina tavo Fire Resistance, o liepsnosvaidis ją uždega: lieka deganti žemė. Granatos lekia salvėmis.', 'She throws oil that slows you and lowers your Fire Resistance, and her flamethrower ignites it into burning ground. Grenades come in volleys.'),
    tip: T('Nestovėk ant alyvos ir nesileisk įspraudžiamas tarp balų. Fire Resistance čia sprendžia viską.', 'Stay off the oil and do not get cornered between the pools. Fire Resistance decides this fight.'),
    resist: 'fire',
    prepare: T('Ruby Charm (+25% Fire Resistance, kai gauni fire smūgį) arba Ruby Ring.', 'A Ruby Charm (+25% Fire Resistance when you take a fire hit) or a Ruby Ring.'),
    confidence: 'confirmed', sources: [CC2, WALK, OL, PF2, LEVEL, CHARMS],
  },
  {
    zone: 'G2_2', name: 'Balbala, the Traitor', level: 19, story: false,
    danger: T('Jos klonai mėto peilius ir sprogsta, palikdami ugnį ant žemės. Ji pati perneria per tave ir kartais pasislepia tarp klonų.', 'Her clones throw knives and explode into fire on the ground. She dives through you and at times hides among the clones.'),
    tip: T('Išeik iš degančių dėmių ir mušk artimiausius klonus. Kai pasislepia – surask ją greitai.', 'Step out of burning patches and kill the nearest clones. When she hides, find her quickly.'),
    resist: 'fire',
    prepare: T('Jei sunku – pirma pakilk porą lygių. Ji neprivaloma, bet duoda Barya pirmam Ascendancy.', 'If it is hard, gain a couple of levels first. She is optional, but drops the Barya for your first Ascendancy.'),
    confidence: 'confirmed', sources: [OL, PF2, CC2, WALK],
  },
  {
    zone: 'G2_3', name: 'Jamanra, the Risen King', level: 20, story: true,
    danger: T('Vienas didelis smūgis į žemę – beveik visas lightning. Obsidiano viesulas, kuris po akimirkos išsprogsta skeveldromis.', 'One big slam that is almost all lightning damage. An obsidian tornado that bursts into shards a moment later.'),
    tip: T('Kai įsmeigia kardą į žemę – bėk prie kardo ir stok į mažą ratą šalia jo. Iš viesulo zonos išeik iš karto. Pabaigoje ateina smėlio audra ir sprogstantys skarabėjai: išgyvenk, ir jis pasitrauks.', 'When he throws his sword into the ground, run to it and stand in the small circle beside it. Leave the tornado area at once. At the end a sandstorm and exploding scarabs come: survive them and he retreats.'),
    resist: 'lightning',
    prepare: T('Jis nejuda, kol neįeini į areną – pirma susipildyk flask\'us ir susitvarkyk Lightning Resistance.', 'He does nothing until you enter the arena, so fill your flasks and fix your Lightning Resistance first.'),
    confidence: 'confirmed', sources: [CC2, OL, WALK, PF2],
  },
  {
    zone: 'G2_5_2', name: 'Ekbab, Ancient Steed', level: 22, story: true,
    danger: T('Du bosai iš karto: Iktab, the Deathlord pila žaibo ir meteorų runas, o Ekbab įsibėgėja ir trenkia. Nukovus vieną, kitas sustiprėja.', 'Two bosses at once: Iktab, the Deathlord casts lightning and meteor runes while Ekbab charges and slams. Killing one makes the other stronger.'),
    tip: T('Pirma nukauk Iktab, tada saugokis didesnių Ekbab smūgių.', 'Kill Iktab first, then watch for Ekbab\'s bigger slams.'),
    resist: 'lightning', confidence: 'single', sources: [CC2, PF2],
  },
  {
    zone: 'G2_4_1', name: 'Kabala, Constrictor Queen', level: 21, story: false,
    danger: T('Kai pasineria į smėlį, kaulų sienos uždaro visus išėjimus, išskyrus vieną, o tada sprogsta visa arena. Uodegos kirtis siekia vis toliau, kuo mažiau jai life.', 'When she sinks into the sand, bone walls close every exit but one, then the whole arena blows up. Her tail whip reaches further as her life drops.'),
    tip: T('Pamatęs sienas, bėk pro atvirą išėjimą arba pramušk sieną.', 'When the walls rise, run out through the open exit or break a wall.'),
    resist: 'physical', confidence: 'single', sources: [CC2, PF2],
  },
  {
    zone: 'G2_4_3', name: 'Azarian, the Forsaken Son', level: 23, story: true,
    danger: T('Arenos kampuose stovi keturi dideli ąsočiai: sudužęs kiekvienas užlieja savo kampą degančia žeme. Jis dar sukasi ugniniu viesulu ir palieka ugnies sienas.', 'Four large pots stand in the corners: each one that breaks covers its corner in burning ground. He also spins at you in a fire cyclone and leaves walls of flame.'),
    tip: T('Laikyk jį toliau nuo ąsočių, kad jų nesudaužytų. Kai pradeda suktis – tik išsisukinėk.', 'Keep him away from the pots so he does not break them. When he starts spinning, just dodge.'),
    resist: 'fire',
    prepare: T('Elemental Offering kambaryje paimk Ruby Ring – jis toje pačioje zonoje prieš bosą.', 'Take the Ruby Ring at the Elemental Offering: it is in the same zone, before the boss.'),
    confidence: 'confirmed', sources: [CC2, WALK, OL, PF2],
  },
  {
    zone: 'G2_7', name: 'Zalmarath, the Colossus', level: 22, story: true,
    danger: T('Ugnies ir žaibo spinduliai bei degantys plyšiai žemėje. Ties puse life įsmeigia durklą ir paleidžia spindulį per visą areną. Vėliau iš pakraščių atskrenda konstruktai, kurie sprogsta prie tavęs.', 'Fire and lightning beams and burning fissures. At half life he stabs his dagger into the arena and fires a beam across all of it. Later flying constructs come in from the edges and explode on you.'),
    tip: T('Nuo didžiojo spindulio slėpkis už durklo. Konstruktus numušk, kol neatskrido. Jei kūno nepavyksta nutaikyti – mušk ranką.', 'Hide from the big beam behind the dagger. Shoot the constructs down before they reach you. If you cannot target the body, hit the hand.'),
    resist: 'fire', confidence: 'confirmed', sources: [CC2, OL, PF2],
  },
  {
    zone: 'G2_9_2', name: 'Tor Gul, the Defiler', level: 30, story: true,
    danger: T('Ugnies kvėpavimas, dengiantis apie trečdalį arenos ir paliekantis degančią žemę. Chaos balos lėtina. Žemiau pusės life jo ugnies runos virsta ugnies viesulais.', 'A fire breath that covers about a third of the arena and leaves burning ground. Chaos pools slow you. Below half life his flame runes turn into fire tornadoes.'),
    tip: T('Eik į tą pusę, kur kvėpavimas nenukreiptas, ir iš balų išeik iš karto. Skeletus, kylančius iš nuodų, išmušk.', 'Move to the side his breath is not facing and leave any pool at once. Kill the skeletons his poison raises.'),
    resist: 'fire', confidence: 'confirmed', sources: [CC2, OL, PF2],
  },
  {
    zone: 'G2_12', name: 'Jamanra, the Abomination', level: 31, story: true,
    danger: T('Smėlio audra greitai užmuša visur, išskyrus už Asala skydo. Du stulpai su žaibo spinduliu tarp jų – stovintys arba besivejantys.', 'The sandstorm kills fast everywhere except behind Asala\'s shield. Two pillars with a lightning beam between them, standing still or chasing you.'),
    tip: T('Per audrą mesk viską ir bėk už Asala skydo; po jos nukauk King\'s Attendants – jie pildo flask\'us. Niekada nestovėk tarp stulpų. Antroje arenoje venk viesulų: sulėtintas nebeišsisuksi nuo kitų atakų.', 'In the storm drop everything and run behind Asala\'s shield; afterwards kill the King\'s Attendants, they refill your flasks. Never stand between the pillars. In the second arena avoid the tornadoes: slowed, you cannot dodge the rest.'),
    resist: 'lightning',
    prepare: T('Kuo daugiau Lightning Resistance (Act 2 jau atima 10%): Sisters of Garukhan +10%, Topaz Ring ar Topaz Charm. Flask\'us taupyk antrai arenai.', 'As much Lightning Resistance as you can (Act 2 already takes 10% off): the Sisters of Garukhan +10%, a Topaz Ring or a Topaz Charm. Save flask charges for the second arena.'),
    confidence: 'confirmed', sources: [CCJAM, RD, OL, WALK, PF2, CCRES],
  },

  // ---------------------------------------------------------------- Act 3
  {
    zone: 'G3_1', name: 'Rootdredge', level: 33, story: false,
    danger: T('Kviečia zombius ir sprogdina lavonus aplink.', 'He raises zombies and detonates the corpses around him.'),
    tip: T('Zombius mušk iš karto ir nestovėk tarp lavonų. Fire jį muša geriausiai.', 'Kill the zombies at once and do not stand among corpses. Fire damage hurts him most.'),
    resist: 'physical', confidence: 'single', sources: [PF3, WALK],
  },
  {
    zone: 'G3_3', name: 'Mighty Silverfist', level: 34, story: false,
    danger: T('Muša labai greitai. Jo ritimasis per tave ir smūgis kolona iš viršaus gali užmušti iš karto, jei mažai armour.', 'He hits very fast. His roll and his overhead pillar slam can kill you in one hit if your armour is low.'),
    tip: T('Daryk dodge roll į šoną paskutinę akimirką ir mušk tik po serijos. Jei nesiseka – grįžk aukštesnio lygio.', 'Dodge roll sideways at the last moment and hit only after his combo. If it goes badly, come back at a higher level.'),
    resist: 'physical', confidence: 'confirmed', sources: [CC3, WALK, PF3],
  },
  {
    zone: 'G3_5', name: 'Xyclucian, the Chimera', level: 36, story: true,
    danger: T('Trys galvos: vidurinė spjaudo ugnį, kairė mėto žaibus, dešinė šaldo žemę. Kas ketvirtį life nuskrenda ant kolonos ir leidžia salvę.', 'Three heads: the centre one breathes fire, the left throws lightning, the right freezes the ground. Every quarter of his life he flies to a pillar and fires a volley.'),
    tip: T('Nuo salvių slėpkis už kolonų. Sudaužyk platformą po juo – jis nukris apsvaigęs.', 'Hide behind the pillars from the volleys. Break the platform under him and he falls stunned.'),
    resist: null, confidence: 'confirmed', sources: [CC3, WALK, PF3],
  },
  {
    zone: 'G3_6_1', name: 'Blackjaw, the Remnant', level: 37, story: false,
    danger: T('Liepsnojantis kirvis, trigubi smūgiai į žemę ir ugnies lankas per kambarį.', 'A flaming axe, triple slams and an arc of fire across the room.'),
    tip: T('Kovok iš už kolonų ir mušk po smūgių serijos.', 'Fight from behind the pillars and hit him after his slam combo.'),
    resist: 'fire',
    prepare: T('Kad atsidarytų kelias pas jį, nunešk Small Soul Core ant Stone Altar. Atlygis – +10% Fire Resistance, tad padaryk prieš Ketzuli ir Doryani.', 'Bring a Small Soul Core to the Stone Altar to open the way. The reward is +10% Fire Resistance, so do it before Ketzuli and Doryani.'),
    confidence: 'confirmed', sources: [CC3, WALK, PF3],
  },
  {
    zone: 'G3_6_2', name: 'Zicoatl, Warden of the Core', level: 38, story: true,
    danger: T('Trikampis smūgis, kuris plečiasi į šonus, ir žaibo lankai tarp įsižiebusių font\'ų prie sienų.', 'A triangular slam that expands from its sides, and lightning arcing between the fonts that light up along the walls.'),
    tip: T('Per trikampį stok prie jo kampo iš išorės. Nestovėk tarp įsižiebusių font\'ų. Geriausia laikytis arti ir daryti dodge roll jam už nugaros.', 'For the triangle stand just outside one of its corners. Never stand between lit fonts. Staying close and rolling behind him works best.'),
    resist: 'lightning', confidence: 'confirmed', sources: [CC3, WALK, PF3],
  },
  {
    zone: 'G3_7', name: 'Ignagduk, the Bog Witch', level: 40, story: false,
    danger: T('Žemiau maždaug 75% life – Infernal Corridor: lenktos kaulų sienos, tarp kurių viskas užsidega, o liepsna išeina pro galą. Prieš tai skraido ant šluotos ir mėto kaulus.', 'Below about 75% life comes the Infernal Corridor: curved bone walls with everything between them set on fire and the flame leaving through the exit. Before that she flies on her broom and throws bones.'),
    tip: T('Stok jai už nugaros arba toli nuo koridoriaus išėjimo. Pirmoje fazėje stovėk prie kaulų sienos – ji atsitrenks ir nukris nuo šluotos.', 'Stand behind her or far from the corridor exit. In phase 1 stand next to a bone wall: she crashes into it and falls off the broom.'),
    resist: 'fire',
    prepare: T('Pirma padaryk Flameskin Ritual toje pačioje zonoje – jis laikinai pakelia Fire Resistance. Pridėk Ruby Charm.', 'Do the Flameskin Ritual in the same zone first: it raises your Fire Resistance for a while. Add a Ruby Charm.'),
    confidence: 'confirmed', sources: [CC3, WALK, PF3],
  },
  {
    zone: 'G3_9', name: 'Mektul, the Forgemaster', level: 41, story: false,
    danger: T('Laiko riba: maždaug po keturių minučių areną užlieja išlydytas auksas. Stalagmitai įkaista raudonai ir sprogsta, kai auksas artėja.', 'A time limit: after about four minutes molten gold floods the arena. The stalagmites glow red and explode as the gold gets near.'),
    tip: T('Čia reikia damage: ateik aukštesnio lygio ir su geru ginklu. Nuo jo šuolio ir užkrauto smūgio traukis į šoną.', 'This is a damage check: come over-levelled and with a good weapon. Dodge his leap slam and charged slam to the side.'),
    resist: 'fire',
    prepare: T('Fire Resistance ir lygis virš 41.', 'Fire Resistance, and a level above 41.'),
    confidence: 'confirmed', sources: [CC3, WALK, PF3],
  },
  {
    zone: 'G3_11', name: 'The Queen of Filth', level: 41, story: true,
    danger: T('Prakeiktos žemės dėmės po kojomis ir oranžiniai grybai, kurie sprogsta grandine. Kviečia flathead\'ų gaujas.', 'Cursed patches of ground under your feet and orange mushrooms that chain-explode. She calls swarms of flatheads.'),
    tip: T('Nestovėk ant prakeiktos žemės. Grybus perbėk pats, kol jie tavęs neužspaudė. Kai ilgai užsimoja – traukis.', 'Stay off the cursed ground. Run over the mushrooms yourself before they box you in. Back off when she winds up her big slam.'),
    resist: 'chaos', confidence: 'confirmed', sources: [CC3, WALK, PF3],
  },
  {
    zone: 'G3_12', name: 'Ketzuli, High Priest of the Sun', level: 42, story: true,
    danger: T('Saulės šviesa jo šventykloje degina – kuo ilgiau stovi, tuo stipriau. Juodos skylės lėtina, o jis pats pralekia per tave ir sprogsta.', 'The sunlight in his temple burns you, more the longer you stand in it. His black holes slow you, and he dashes through you and explodes.'),
    tip: T('Laikykis šešėlyje. Mušk jį iškart po šuolio – tada jis akimirką atviras. Per fireball salves nesustok judėti.', 'Stay in the shade. Hit him right after a dash, when he is open for a moment. Keep moving through his fireball volleys.'),
    resist: 'fire', confidence: 'confirmed', sources: [CC3, WALK, PF3],
  },
  {
    zone: 'G3_14', name: 'Viper Napuatzi', level: 43, story: true,
    danger: T('Ietininkų bangos: žaliai sublyksėję kariai duria į areną, o po kiekvienos bangos sienos suartėja. Serpent\'s Bite – ilgai kaupia, tada duria tiesia linija; blokuoti negalima.', 'The spear waves: soldiers that flash green stab into the arena, and after each wave the walls close in. Serpent\'s Bite: a long charge-up, then a stab in a straight line that cannot be blocked.'),
    tip: T('Stovėk priešais nesublyksėjusius karius; jei tavo sublyksi – dodge roll tiesiai per dūrį, o į paskutinę bangą ridenkis į ją, ne nuo jos. Nuo Serpent\'s Bite šok į šoną tik tada, kai ji pajuda. Meteorams stok tarp ratų. Nedaryk dviejų roll\'ų iš eilės.', 'Stand in front of soldiers that did not flash; if yours flashes, dodge roll straight through the stab, and roll into the final wave, not away from it. For Serpent\'s Bite roll sideways only once she actually moves. Stand between the circles for the meteors. Do not roll twice in a row.'),
    resist: 'chaos',
    prepare: T('Chaos Resistance, Antidote Charm (nuo 24 lygio) ir pilni flask\'ai. Pirma pakilk lygį Utzaal.', 'Chaos Resistance, an Antidote Charm (level 24) and full flasks. Gain a level in Utzaal first.'),
    confidence: 'confirmed', sources: [CCVIP, CC3, WALK, PF3, CHARMS],
  },
  {
    zone: 'G3_17', name: 'Doryani, Royal Thaumaturge', level: 45, story: true,
    danger: T('Ties puse life sėda į mechą Doryani\'s Triumph su pilnu life. Milžiniškas kumštis vejasi tave ir trenkia didžiuliu plotu – šitas užmuša. Iš mecho nugaros sukasi lazeriai.', 'At half life he boards the mech Doryani\'s Triumph at full life. A giant fist chases you and slams a huge area: that one kills. Lasers rotate out of the back of the mech.'),
    tip: T('Nuo kumščio bėk, o kai jis sulėtėja – dodge roll prie pat krašto. Per lazerius laikykis arti mecho ir bėk ratu paskui spindulį. Kovok už mecho, bet ne prisispaudęs. Nelipk ant raudonų kristalų grindyse.', 'Run from the fist and dodge roll at its edge when it slows down. For the lasers stay close to the mech and run in a circle behind the beam. Fight behind the mech, not pressed against it. Keep off the red crystals in the floor.'),
    resist: 'lightning',
    prepare: T('Fire ir Lightning Resistance čia svarbiau už Cold. Flask\'us taupyk mechui.', 'Fire and Lightning Resistance matter more than Cold here. Save your flasks for the mech.'),
    confidence: 'confirmed', sources: [CC3, RD, WALK, PF3],
  },

  // ---------------------------------------------------------------- Act 4
  {
    zone: 'G4_1_1', name: 'The Blind Beast', level: 46, story: false,
    danger: T('Agresyvus: įsibėgėjimai, smūgių serijos ir plyšiai žemėje. Žemiau pusės life pagreitėja.', 'Aggressive: charges, combos and fissure slams. Below half life it speeds up.'),
    tip: T('Nuo įsibėgėjimo traukis į šoną ir mušk po serijos.', 'Sidestep the charge and hit after the combo.'),
    resist: 'lightning', confidence: 'confirmed', sources: [CC4, WALK, PF4],
  },
  {
    zone: 'G4_1_2', name: 'Krutog, Lord of Kin', level: 47, story: true,
    danger: T('Mėto lavonus, kurie sprogsta, ir plačiu lanku spjauna sulphite, paliekantį kenkiančias balas.', 'He throws corpses that explode and spews sulphite in a wide arc that leaves damaging puddles.'),
    tip: T('Nestovėk ten, kur krenta keli lavonai iš karto, ir neik per balas.', 'Do not stand where several corpses land at once, and keep out of the puddles.'),
    resist: 'lightning', confidence: 'confirmed', sources: [CC4, PF4, MB],
  },
  {
    zone: 'G4_2_2', name: 'Captain Hartlin', level: 47, story: true,
    danger: T('Po garso signalo ant tavęs krenta vaiduokliškas inkaras. Pabaigoje patrankos šaudo paeiliui pusračiu. Kviečia numirėlių minią.', 'After an audio cue a spectral anchor drops on you. Late in the fight his cannons fire in sequence along a half circle. He calls a crowd of undead.'),
    tip: T('Išgirdęs signalą – judėk. Numirėlius valyk area skill\'u. Po jo dar reikia išgyventi Omniphobia – tik tada gausi 2 passive taškus.', 'Move when you hear the cue. Clear the undead with an area skill. After him you still have to survive Omniphobia: only that gives the 2 passive points.'),
    resist: 'physical', confidence: 'confirmed', sources: [CC4, PF4, WALK],
  },
  {
    zone: 'G4_3_1', name: 'Great White One', level: 46, story: false,
    danger: T('Neria ir išnyra po tavimi, palieka piranijų balas ir kviečia besisukančius viesulus su rykliais.', 'It dives and surfaces under you, leaves piranha pools and summons spinning sharknados.'),
    tip: T('Judėk, kol jis po žeme, ir nestovėk balose.', 'Keep moving while it is under the ground and stay out of the pools.'),
    resist: 'physical', confidence: 'single', sources: [CC4, PF4],
  },
  {
    zone: 'G4_3_2', name: 'Diamora, the Song of Death', level: 47, story: true,
    danger: T('Jos daina pamažu paverčia tave akmeniu. Šalčio atakos ir vandens stulpai, kurie vejasi.', 'Her song slowly turns you to stone. Cold attacks and waterspouts that chase you.'),
    tip: T('Kai ji pasineria – stok prie arenos įėjimo.', 'When she submerges, stand near the arena entrance.'),
    resist: 'cold',
    prepare: T('Thawing Charm.', 'A Thawing Charm.'),
    confidence: 'confirmed', sources: [CC4, WALK, PF4],
  },
  {
    zone: 'G4_4_2', name: 'Yama The White', level: 47, story: true,
    danger: T('Dingsta, o ant šešių kolonų atsiranda klonai, mėtantys chaos sviedinius iš visų pusių. Vėliau sustabdo laiką: laksto tavo kopijos ir viskas sprogsta, išskyrus vieną saugią zoną.', 'He vanishes and clones appear on the six pillars, throwing chaos projectiles from every side. Later he stops time: copies of you run around and everything explodes except one safe zone.'),
    tip: T('Apibėk visas kolonas, kad išsklaidytum klonus, ir nuo paskutinės iškart atšok – jis grįžta smūgiu. Sustojus laikui, rask kopiją, kuri sukuria saugią zoną, ir stok į ją. Nekovok ant chaos žemės.', 'Run to every pillar to dispel the clones and roll away from the last one at once: he comes back with a slam. When time stops, find the copy that makes a safe zone and stand in it. Do not fight on the chaos ground.'),
    resist: 'chaos',
    prepare: T('Movement speed ant batų ir Chaos Resistance.', 'Movement speed on your boots and Chaos Resistance.'),
    confidence: 'confirmed', sources: [CCYAMA, CC4, PF4],
  },
  {
    zone: 'G4_5_2', name: 'The Prisoner', level: 47, story: true,
    danger: T('Ties tam tikromis life ribomis apsvaigsta, tampa nepažeidžiamas ir pradeda gydytis. Po kiekvieno balistos šūvio gauna naujų atakų.', 'At certain life thresholds he is staggered, turns immune and starts to heal. After each ballista shot he gains new attacks.'),
    tip: T('Kai gydosi – bėk prie balistos arenos krašte ir šauk į jį. Jūros bangos jo zonoje lėtina.', 'When he heals, run to a ballista at the edge of the arena and fire it at him. The sea waves in his zone slow you.'),
    resist: 'cold', confidence: 'confirmed', sources: [CC4, WALK, PF4],
  },
  {
    zone: 'G4_7', name: 'Scourge of the Skies', level: 46, story: true,
    danger: T('Purškia kraują vėduoklėmis, lyja kūnais, kurie taikosi į tave, ir paleidžia mažus plagueling\'us, kurie vejasi.', 'It sprays blood in fans, rains bodies that track you and spawns small plaguelings that chase you.'),
    tip: T('Plagueling\'us nukauk ir nesustok judėti.', 'Kill the plaguelings and keep moving.'),
    resist: 'physical', confidence: 'single', sources: [CC4, PF4],
  },
  {
    zone: 'G4_8b', name: 'Torvian, Hand of the Saviour', level: 52, story: true,
    danger: T('Jį stiprina burtininkai ant trijų platformų. Pabaigoje sukasi šviesos spindulys su stipriu fire damage.', 'Casters on three platforms empower him. Late in the fight a rotating beam of light deals heavy fire damage.'),
    tip: T('Kai meta riedulį – stok taip, kad jis pataikytų į platformą su aktyviu burtininku: tai nutraukia sustiprinimą.', 'When he throws a boulder, stand so that it hits a platform with an active caster: that breaks the buff.'),
    resist: 'fire', confidence: 'confirmed', sources: [CC4, WALK, PF4],
  },
  {
    zone: 'G4_10', name: 'Benedictus, First Herald of Utopia', level: 52, story: true,
    danger: T('Earthen Maze: uždaro tave uolų žieduose ir sprogdina du kartus. Ties puse life arena susitraukia.', 'Earthen Maze: he traps you in rings of rock and detonates twice. At half life the arena shrinks.'),
    tip: T('Pirmam sprogimui stok po juo, tada iš kiekvieno žiedo išeik pro švytinčią angą iki antro sprogimo.', 'Stand under him for the first blast, then leave each ring through its glowing opening before the second one.'),
    resist: 'lightning', confidence: 'confirmed', sources: [CC4, WALK, PF4],
  },
  {
    zone: 'G4_11_2', name: 'Tavakai, the Chieftain', level: 53, story: true,
    danger: T('Trys fazės, kiekviena su pilnu life. Kablys pritraukia tave po visa smūgių serija. Kol ant tavęs Kitava\'s Mark, jo smūgiai jį gydo. Trečioje fazėje, kai suriaumoja, sprogsta spygliai.', 'Three phases, each at full life. His grappling hook pulls you into a full combo. While Kitava\'s Mark is on you, his hits heal him. In phase 3 the spikes explode when he roars.'),
    tip: T('Po kablio laikykis atstumo. Su Kitava\'s Mark nesikeisk smūgiais. Nuo sviedinių lietaus nebėk, o stok ten, iš kur jis šovė. Kovok arenos viduryje ir iš degančios žemės išeik iš karto.', 'Keep your distance after the hook. Do not trade hits under Kitava\'s Mark. Against the projectile rain do not run: stand where he fired it from. Fight in the middle and leave burning ground at once.'),
    resist: 'physical',
    prepare: T('Life recovery ir pilni flask\'ai – kova ilga. Iš resistance pirma Fire. Prieš tai atnaujink gear\'ą Meeting House.', 'Life recovery and full flasks: the fight is long. Of the resistances, Fire first. Upgrade your gear at the Meeting House before it.'),
    confidence: 'confirmed', sources: [CCTAV, CC4, RD, WALK, PF4],
  },

  // ---------------------------------------------------------------- Act 5
  {
    zone: 'G5_1', name: 'Odyg, the Watch Sergeant', level: 54, story: true,
    danger: T('Įsibėgėja su degančiu skydu ir palieka ugnies taką. Pakeltas švytintis skydas reiškia, kad ruošia didelį smūgį.', 'He charges with a burning shield and leaves a trail of fire. A raised glowing shield means a big slam is coming.'),
    tip: T('Nuo įsibėgėjimo – į šoną, nekovok ant ugnies. Švytintį skydą pramušk stipriu damage arba išeik iš zonos.', 'Sidestep the charge and do not fight on the fire. Break the glowing shield with heavy damage or get out of range.'),
    resist: 'fire', confidence: 'confirmed', sources: [CC5, PF5],
  },
  {
    zone: 'G5_3_1', name: 'The Vermin Lord', level: 55, story: true,
    danger: T('Vemia priešais save ir ritasi per areną; ritimosi blokuoti negalima. Palieka nuodus ant žemės.', 'It vomits in front of itself and rolls across the arena; the roll cannot be parried. It leaves poison on the floor.'),
    tip: T('Jis sukasi lėtai – kovok iš šono ir niekada nestovėk prieš snukį.', 'It turns slowly: fight from its side and never stand in front of its face.'),
    resist: 'chaos', confidence: 'single', sources: [CC5, PF5],
  },
  {
    zone: 'G5_6', name: 'Thrax, Cyclops of Trarthus', level: 56, story: false,
    danger: T('Suka spygliuotą rutulį ant grandinės aplink save; antroje kovos pusėje rutulys dega ir palieka ugnies takus. Raudonai sublyksėjusių atakų blokuoti negalima.', 'He spins a spiked ball on a chain around himself; in the second half of the fight the ball burns and leaves fire trails. Attacks that flash red cannot be parried.'),
    tip: T('Kai suka – išeik iš rato, kai pakelia abi rankas – traukis. Nestovėk ant ugnies.', 'Leave the circle when he spins and back off when he raises both arms. Stay off the fire.'),
    resist: 'fire', confidence: 'single', sources: [CC5, PF5, RD],
  },
  {
    zone: 'G5_8_2', name: 'Heart of the Blight', level: 58, story: false,
    danger: T('Tai ne vienas bosas: pirma iš širdies plūsta Blighted monstrų bangos, tada pasirodo Blighted Revulsion.', 'Not a single boss: first waves of Blighted monsters pour out of the heart, then the Blighted Revulsion appears.'),
    tip: T('Kovok nugara į sieną su area skill\'u. Pirma išmušk smulkius, tada bosą.', 'Fight with your back to a wall and use an area skill. Kill the small ones first, then the boss.'),
    resist: null, confidence: 'single', sources: [CC5, RD],
  },
  {
    zone: 'G5_4', name: 'Armando, the Showman', level: 59, story: false,
    danger: T('Dūmų debesys, kurie sprogsta, ir prožektorius, kuris seka tave ir degina. Kviečia savo dūmų kopijas.', 'Clouds of smoke that explode and a spotlight that follows you and burns. He calls smoke copies of himself.'),
    tip: T('Iš debesies ar dūmų žiedo išeik iš karto, dėl prožektoriaus nuolat judėk ir stebėk žymes ant grindų.', 'Leave any cloud or smoke ring at once, keep moving because of the spotlight and watch the markers on the floor.'),
    resist: 'fire', confidence: 'single', sources: [CC5],
  },
  {
    zone: 'G5_11', name: 'Siro, the Tortured Beast', level: 58, story: true,
    danger: T('Suriaumojęs sustiprėja – kitos atakos gauna stipresnę versiją. Iš jo išlekia spygliai, o tada iš viršaus krenta kristalai.', 'His war cry empowers him: his next attacks get a stronger version. Spikes burst out of him, then crystals rain from above.'),
    tip: T('Po riaumojimo žaisk atsargiau. Kovok atviroje salėje ir išeik iš žymių ant grindų.', 'Play safer after the war cry. Fight in the open hall and move out of the markers on the floor.'),
    resist: 'physical',
    prepare: T('Jis pabunda, kai padedi ketvirtą biustą – prieš tai susipildyk flask\'us.', 'He wakes when you place the fourth bust: fill your flasks before that.'),
    confidence: 'single', sources: [CC5, PF5],
  },
  {
    zone: 'G5_13', name: 'Paulius, Protector of the Nine', level: 59, story: true,
    danger: T('Didžiulis smūgis kuoka iš viršaus ir smūgis, pakeliantis barjerus, kurie paskui kerta; šių blokuoti negalima.', 'A huge overhead mace slam, and a slam that raises barriers which then deal damage; these cannot be parried.'),
    tip: T('Per užsimojimą išeik iš zonos ir neįstrik tarp barjerų. Kai šoka – atšok po pirmo nusileidimo, nes trenkia du kartus.', 'Leave the area during the wind-up and do not get caught between the barriers. When he leaps, roll away after the first landing: he slams twice.'),
    resist: 'physical', confidence: 'single', sources: [CC5, PF5],
  },
  {
    zone: 'G5_14', name: 'Nero, Pontifex of Utopia', level: 59, story: true,
    danger: T('Apvalios platformos skiltys įsižiebia ir sprogsta; blokuoti negalima. Lazeriai šluoja platformą. Vėliau jis parausta ir išsikviečia demoną.', 'Wedges of the round floor light up and explode; they cannot be parried. Lasers sweep the platform. Later he turns red and summons a demon.'),
    tip: T('Stok į neįsižiebusią skiltį. Su lazeriu judėk ta pačia kryptimi arba daryk dodge roll per jį. Nuo traukiančio rutulio eik tolyn. Nesivaikyk jo, kai teleportuojasi.', 'Stand in a wedge that is not lit. Move with the laser sweep or dodge roll through it. Walk away from the orb that pulls you in. Do not chase him when he teleports.'),
    resist: 'lightning', confidence: 'confirmed', sources: [CC5, PF5],
  },
  {
    zone: 'G5_15', name: 'Magnus, Gavel of the Saviour', level: 60, story: true,
    danger: T('Beveik visas jo damage – cold. Sukasi su kūju ir leidžia smūgių bangas; blokuoti negalima. Varpo smūgių linija bėga žeme.', 'Almost all his damage is cold. He spins with his hammer and sends out cascades that cannot be parried. A line of bell impacts runs along the ground.'),
    tip: T('Kai sukasi – bėk toli. Iš linijos ženk į šoną ir nestovėk ant švytinčios žemės.', 'Run far away when he spins. Step out of the line and stay off the glowing ground.'),
    resist: 'cold', confidence: 'single', sources: [CC5, MB],
  },
  {
    zone: 'G5_16', name: 'Lumerius, the Saviour', level: 60, story: true,
    danger: T('Antroje fazėje jis skraido, o žaibo spinduliai bangomis šluoja visą aikštę – jie užmuša daugiausia žaidėjų. Po didelio smūgio – ugnies ar žaibo žiedas, kuris sprogsta. Pirmoje fazėje aikštę apšaudo jo karininkai.', 'In phase 2 he flies and lightning beams sweep the whole square in waves; they kill most players. After a big slam a ring of fire or lightning explodes. In phase 1 his officers shell the square.'),
    tip: T('Per kiekvieną spindulį daryk dodge roll, kai jis tave pasiekia: ridentis saugiau nei bėgti. Jei žemėje įsižiebia auksinės linijos – išeik iš karto. Pirmoje fazėje nuolat judėk ir stovėk ant švarios žemės.', 'Dodge roll through each beam as it reaches you: rolling is safer than running. If golden lines light up on the ground, leave at once. In phase 1 keep moving and stay on clear ground.'),
    resist: 'lightning',
    prepare: T('Lightning ir Fire Resistance kuo arčiau 75% – čia bauda jau -50%. Pilni flask\'ai; jei jų pritrūksta, įsidėk Alchemist\'s Boon.', 'Lightning and Fire Resistance as close to 75% as you can: the penalty here is already -50%. Full flasks; if you run dry, slot Alchemist\'s Boon.'),
    confidence: 'confirmed', sources: [CC5, RD, OL, PF5, FORUM5, CCRES],
  },

  // ---------------------------------------------------------------- Act 6
  {
    zone: 'G6_2', name: 'Asala, the Divine Sekhema', level: 61, story: true,
    danger: T('Beveik visas jos damage – cold. Ledo sienos iškyla šalia jos ir sprogsta į išorę; ledo spygliai lekia vėduokle.', 'Almost all her damage is cold. Ice walls rise beside her and detonate outwards; frost spikes fly out in a fan.'),
    tip: T('Nestovėk prie ledo sienos. Sukis aplink ją viena kryptimi, kad vėduoklės kristų tau už nugaros. Kirčio, kuriuo baigiasi jos kardo serija, blokuoti negalima.', 'Do not stand next to an ice wall. Circle her in one direction so the fans land behind you. The chop that ends her sword combo cannot be parried.'),
    resist: 'cold', confidence: 'confirmed', sources: [CC6, PF6, MB],
  },
  {
    zone: 'G6_3', name: 'Doryani, the Prodigium', level: 61, story: true,
    danger: T('Žaibo lazeriai iš kolonų per visą areną ir sprogimas iš krūtinės: pirma arti jo, tada žiedu toliau. Kviečia minionus, kurie šaudo spinduliais.', 'Lightning lasers from the pillars across the arena, and a blast from his chest: first close to him, then in a ring further out. He summons minions that fire beams.'),
    tip: T('Nestovėk linijose tarp kolonų. Krūtinės sprogimui pirma atsitrauk toli, tada ženk arčiau. Minionus nukauk pirmus.', 'Stay out of the lines between pillars. For the chest blast get far away first, then step in close. Kill the minions first.'),
    resist: 'lightning', confidence: 'confirmed', sources: [CC6, PF6],
  },
  {
    zone: 'G6_4', name: 'Tavakai, the Ngakuramakoi', level: 61, story: true,
    danger: T('Smūgiai į žemę, po kurių išauga jade ir sprogsta, palikdamas kenkiančią žemę. Šuolis su dviem nusileidimais ir žemės drebėjimu.', 'Slams that grow jade which then explodes and leaves damaging ground. A leap with two landings and an earthquake.'),
    tip: T('Prieš kiekvieną smūgį jis sušunka – tada išeik iš smūgio vietos ir grįžk mušti. Nesislėpk už kliūčių ir nesileisk prispaudžiamas prie krašto.', 'He shouts before each slam: leave the impact zone then and come back to hit him. Do not hide behind cover or get pinned against the rim.'),
    resist: 'physical', confidence: 'confirmed', sources: [CC6, PF6],
  },
  {
    zone: 'G6_5', name: 'Oriana, the Fractured', level: 63, story: true,
    danger: T('Kardų salvės iš kairės ar dešinės ir kardų vėduoklė, kartais iš portalo. World Splitter – kirtis, perskeliantis grindis linija; blokuoti negalima. Vitražai sudūžta ir krenta šukės.', 'Sword volleys from her left or right and a fan of swords, sometimes out of a portal. World Splitter: a strike that splits the floor in a line and cannot be parried. The stained-glass windows burst and shards rain down.'),
    tip: T('Judėk į šoną, ne atgal, o dodge roll taupyk smūgiams į žemę. Stebėk ir portalus – nestovėk vienoje linijoje su jais. Laikykis toliau nuo langų.', 'Move sideways, not backwards, and save the dodge roll for her slams. Watch the portals too and do not stand in line with one. Keep away from the windows.'),
    resist: 'physical',
    prepare: T('Jos damage – physical: armour, block ir life padeda daugiau nei resistance.', 'Her damage is physical: armour, block and life help more than resistance.'),
    confidence: 'confirmed', sources: [CC6, RD, PF6],
  },
  {
    zone: 'G6_6_2', name: 'The Beast', level: 64, story: true,
    danger: T('Trys fazės, kiekviena su pilnu life. Pirmoje – platus raudonas spindulys, šluojantis areną. Nuo antros – fire, cold ir lightning sprogimai bei spinduliai. Trečioje – mėsos sienos, kurios sprogsta.', 'Three phases, each at full life. In the first a wide red beam sweeps the arena. From the second on, blasts and beams of fire, cold and lightning. In the third, walls of flesh that explode.'),
    tip: T('Nuo spindulio judėk skersai, ne išilgai. Nelipk į kraujo balas ir nuo švytinčios žemės nueik iš karto. Kai jis po žeme – nesustok. Nestovėk prie mėsos sienos.', 'Move across the beam, not along it. Keep out of the blood pools and step off glowing ground at once. Keep moving while it is underground. Do not stand next to a flesh wall.'),
    resist: null,
    prepare: T('Visi trys elemental resistance kuo arčiau 75% (bauda čia -50%) ir pilni flask\'ai kiekvienai fazei. Prieš tai panaudok knygą iš Oriana.', 'All three elemental resistances as close to 75% as you can (the penalty here is -50%), and full flasks for every phase. Use the book from Oriana first.'),
    confidence: 'confirmed', sources: [CC6, RD, PF6, CCRES],
  },
];
