// Druid: Oracle plant caster. Entangle and Thrashing Vines, watered by Thunderstorm through Cast on Critical.
// Authoring file – `node tools/make-build.mjs` turns it into builds/druid-plants.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const STAFF = T('Staff', 'Staff');
const RINGS = T('Žiedai', 'Rings');
const GLOVES = T('Pirštinės', 'Gloves');
const BOOTS = T('Batai', 'Boots');
const AMULET = T('Amuletas', 'Amulet');
const ARMOUR = T('Šalmas, šarvai, batai', 'Helmet, body armour, boots');

export default {
  id: 'druid-plants',
  name: 'Plant Caster – Oracle',
  class: 'Druid',
  ascendancy: 'Oracle',
  checkedOn: '2026-12-20',
  revision: 2,
  style: 'boss',
  ratings: { boss: 4, clear: 5, safety: 3, ease: 5, budget: 5 },
  bossNote: T(
    'Po bosu užaugini Thrashing Vines ir beri Entangle, o Thunderstorm augalus palaisto pats. Raxxanterax rašo, kad su vidutiniais daiktais T15 žemėlapio bosas krenta per 3 sekundes. Kad brangiausia versija pinnacle Arbiter nuimtų per kelias sekundes, jis kol kas tik apskaičiavo, įrašo neradau.',
    'You grow Thrashing Vines under the boss and keep casting Entangle, while Thunderstorm waters the plants on its own. Raxxanterax writes that with average gear a T15 map boss falls in 3 seconds. That the most expensive version kills the pinnacle Arbiter in seconds is only his calculation so far; I found no footage.',
  ),
  summary: T(
    'Lengviausias Druid build\'as: pagrindinį skill\'ą Entangle turi nuo pirmo lygio ir spaudi iki pat galo. Augalai sulaiko priešus, o tu stovi iš tolo. Po antro ascendancy kiekvienas smūgis kritinis, o nuo 58 lygio audra kviečiasi pati.',
    'The easiest Druid build: you have the main skill, Entangle, from level one and press it to the very end. Plants hold enemies while you stay at range. After the second ascendancy every hit is critical, and from level 58 the storm calls itself.',
  ),
  playstyle: [
    T('Bėk pirmyn ir po kojomis mesk Entangle. Priešai patys subėga į augalus.', 'Run forward and cast Entangle in front of you. Enemies walk into the plants by themselves.'),
    T('Nuo 14 lygio prieš stiprius priešus mesk Thunderstorm ant savo augalų: palaistyti jie daug stipresni.', 'From level 14 cast Thunderstorm on your plants against strong enemies: watered plants are much stronger.'),
    T('Bosai: vieną kartą Thrashing Vines po bosu, tris kartus Entangle, ir vėl iš pradžių.', 'Bosses: Thrashing Vines under the boss once, Entangle three times, then repeat.'),
    T('Nespausk vien Thrashing Vines: žalos mažiau, o mana dingsta.', 'Do not spam Thrashing Vines: less damage, and your mana disappears.'),
    T('Prieš bosą uždėk Vulnerability ir stovėk gana arti, kad jį pasiektų Ravenous Swarm (apie 4 metrus).', 'Curse the boss with Vulnerability and stand fairly close so Ravenous Swarm reaches it (about 4 metres).'),
  ],
  weakPoints: [
    T('Ilgose kovose baigiasi mana. Verta turėti Lavianga\'s Spirits.', 'Mana runs out in long fights. Lavianga\'s Spirits is worth having.'),
    T('Tvirtumas priklauso nuo daiktų: kol mažai Energy Shield ir Chaos Resistance, krisi greitai.', 'How sturdy you are depends on gear: with little Energy Shield and Chaos Resistance you die fast.'),
    T('1.0 susilpnino Forced Outcome: už kiekvieną nepavykusį bandymą netenki 50% kritinės žalos bonuso (buvo 30%). Todėl Critical Hit Chance ant daiktų labai svarbus.', '1.0 weakened Forced Outcome: every missed roll costs 50% of your critical damage bonus (it was 30%). That makes Critical Hit Chance on gear very important.'),
    T('Cast on Critical ima 100 Spirit. Kol amuletas ar šarvai neduoda dar 30, Ravenous Swarm teks išjungti.', 'Cast on Critical takes 100 Spirit. Until an amulet or body armour gives 30 more, you have to turn Ravenous Swarm off.'),
    T('1.0.0c pataisė Ravenous Swarm: jie nebesikaupia. Senesniuose įrašuose žala gali būti didesnė, nei gausi dabar.', '1.0.0c fixed Ravenous Swarm: they no longer stack. Older videos may show more damage than you get now.'),
    T('Oracle 1.0 žaidžia mažai kas: poe.ninja sąraše – apie 700 personažų iš 124 tūkst.', 'Few people play Oracle in 1.0: about 700 of the 124,000 characters on poe.ninja.'),
  ],
  credits: [
    { who: 'Raxxanterax', what: T('endgame: gem\'ai, medis, daiktai, bosų rotacija', 'endgame: gems, tree, gear, boss rotation'), url: 'https://mobalytics.gg/poe-2/builds/plant-druid-oracle-endgame-guide' },
    { who: 'Raxxanterax', what: T('kampanija pagal aktus', 'the campaign act by act'), url: 'https://mobalytics.gg/poe-2/builds/plant-oracle-druid-leveling-build-guide' },
    { who: 'p4wnyhof', what: T('Forced Outcome ir Cast on Critical pakeitimai 1.0', 'the 1.0 changes to Forced Outcome and Cast on Critical'), url: 'https://mobalytics.gg/poe-2/profile/p4wnyhof/builds/plant-druid-perfected' },
    { who: 'KamiLabs', what: T('gruodžio 12–17 d. pataisos, Ravenous Swarm', 'the December 12–17 fixes, Ravenous Swarm'), url: 'https://kami-labs.fr/en/path-of-exile-2/builds-de-poe2-correctifs-de-la-semaine/' },
    { who: 'poe.ninja', what: T('kiek žmonių žaidžia Oracle', 'how many people play Oracle'), url: 'https://poe.ninja/poe2/builds/conquerorsofwraeclast?class=Oracle' },
  ],
  sourceNote: T(
    'Gem\'ai, medis ir etapai – iš Raxxanterax 1.0 gidų (endgame gidas atnaujintas gruodžio 19 d.). Ankstesnėje versijoje čia buvo Exploit Weakness ant Entangle ir Thrashing Vines – išėmiau. Jis sulaužytą Armour sunaudoja, tad bonusą gauna tik vienas smūgis, o augalai muša daug smulkių smūgių. Raxxanterax jį deda tik brangiausioje versijoje ir tik į Thrashing Vines, kai Entangle su Uul-Netol\'s Embrace Armour laužo be perstojo. Dabar abu rinkiniai kaip jo Endgame versijoje, tik Entangle vietoj Corrosion gauna Rapid Casting II: Corrosion reikia nuodų, o jų šitas medis neduoda. Ravenous Swarm dedu tik tuos support\'us, kuriuos patvirtina žaidimo duomenys, o autoriaus variantą rasi pastabose. Taškų kelią apskaičiavo programa, žaidime build\'as netikrintas.',
    'Gems, tree and stages come from Raxxanterax\'s 1.0 guides (the endgame guide was updated on December 19). An earlier version of this page had Exploit Weakness on Entangle and Thrashing Vines; I took it out. It uses up the broken Armour, so only one hit gets the bonus, and plants deal many small hits. Raxxanterax uses it only in his most expensive version and only on Thrashing Vines, where Entangle with Uul-Netol\'s Embrace keeps breaking Armour. Both sets now match his Endgame version, except that Entangle gets Rapid Casting II instead of Corrosion: Corrosion needs poison, which this tree does not give. On Ravenous Swarm I list only supports the game data confirms; the author\'s choice is in the notes. This app computed the path; the build has not been tested in game.',
  ),

  targets: [
    'Guardian of the Wilds', 'Harbinger of Disaster', 'Lasting Incantations', 'Wasting Casts', 'Constricting', 'Wildsurge Incantation',
    'Dangerous Blossom', 'Return to Nature', 'Aspiring Genius', 'Arcane Nature', 'Ossification', 'Crypt Keeper', 'Touch of the Grave',
    'Might of the Ossuary', 'Shredding Force', 'Comradery', 'Sudden Escalation', 'Desensitisation', 'Cut to the Bone',
    'Illuminated Crown', 'Heavy Buffer', 'Hallowed', 'Excruciation', 'Power of the Storm', 'Tempered Mind',
  ],
  ascendancyTargets: ['The Lesser Harm', 'Forced Outcome', 'The Unseen Path', 'Fateful Vision'],
  ascendancySteps: [
    { node: 'The Lesser Harm', choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Priešų žala ir kritiniai smūgiai prieš tave tampa Unlucky. Gera gynyba visam žaidimui.', 'Enemy damage and critical hits against you become Unlucky. Good defence for the whole game.') },
    { node: 'Forced Outcome', choice: '', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Kiekvienas smūgis galiausiai kritinis. Be šito Cast on Critical neveiktų taip gerai.', 'Every hit ends up critical. Cast on Critical would not work this well without it.') },
    { node: 'The Unseen Path', choice: '', when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Atveria slaptus medžio taškus. Pirmas tikslas – Comradery, 30% daugiau žalos.', 'Opens hidden points on the tree. First goal: Comradery, 30% increased damage.') },
    { node: 'Fateful Vision', choice: '', when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Align Fate: tavo atspindžiai patys meta burtus, o pataikęs tą patį burtą gauni 30% daugiau žalos. Raxxanterax ima jį vietoj susilpninto Entwined Realities.', 'Align Fate: visages of you cast your spells, and matching the same spell gives 30% more damage. Raxxanterax takes it instead of the weakened Entwined Realities.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Intelligence, kol gali kelti Entangle. Strength – kiek prašo gem\'ai ir Brutality, likusius taškus dėk į Strength dėl life.',
    'Take Intelligence on attribute points until you can level Entangle. Strength as gems and Brutality ask for it; spare points go to Strength for life.',
  ),

  rewardChoices: {
    'a2-relic-altar': 1,
    'a3-venom-draught': 2,
    'a4-tribal-medicine': 0,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 1,
    'a4-goddess-of-justice': 1,
  },
  areaNotes: {
    G1_12: T('The King in the Mists: +30 Spirit. Įsijunk Ravenous Swarm. Charm atlygiui rinkis apsaugą nuo šalčio.', 'The King in the Mists: +30 Spirit. Turn on Ravenous Swarm. Take the cold protection charm as the reward.'),
    G2_2: T('Balbala čia duoda Barya – su ja eik į Trial of the Sekhemas.', 'Balbala gives a Barya here. Use it for the Trial of the Sekhemas.'),
    G2_13: T('Pirmas ascendancy: The Lesser Harm.', 'First ascendancy: The Lesser Harm.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo eisi į Trial of Chaos.', 'Xyclucian drops an Ultimatum. It opens the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Įsijunk Attrition.', 'Ignagduk: +30 Spirit. Turn on Attrition.'),
    G3_10: T('Antras ascendancy: Forced Outcome. Nuo šiol ieškok Critical Hit Chance.', 'Second ascendancy: Forced Outcome. From now on look for Critical Hit Chance.'),
    G5_8_2: T('The Blighted: +40 Spirit, iš viso 100. Nuo 58 lygio tiek reikia Cast on Critical.', 'The Blighted: +40 Spirit, 100 in total. That is what Cast on Critical needs from level 58.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: Entangle ir Volcano', 'Act 1: Entangle and Volcano'),
      skills: [
        S('Entangle', ['Brutality I', 'Rapid Casting I'], T('Pirmas gem\'as, lieka iki galo. Raxxanterax vietoj Rapid Casting I deda Unleash.', 'Your first gem, it stays to the end. Raxxanterax uses Unleash instead of Rapid Casting I.')),
        S('Contagion', ['Swift Affliction I'], T('Ant silpno priešo, tada Entangle: užkratas pereina visam būriui.', 'On a weak enemy, then Entangle: it spreads to the whole pack.')),
        S('Volcano', ['Burgeon I', 'Controlled Destruction'], T('Bosams. Laikyk, kol pasieks pilną galią.', 'For bosses. Hold it until it reaches full power.')),
        S('Frost Bomb', [], T('Bosams, kai tik atsistato.', 'For bosses, whenever it is ready.')),
        S('Ravenous Swarm', [], T('30 Spirit iš Freythorn. Laužo Armour, kai stovi arti. Raxxanterax prideda Armour Demolisher I.', '30 Spirit from Freythorn. Breaks Armour when you stand close. Raxxanterax adds Armour Demolisher I.'), 11),
      ],
      gear: [
        G(STAFF, 'Staff', T('+ Level of all Spell arba Physical Spell Skills, Spell Damage', '+ Level of all Spell or Physical Spell Skills, Spell Damage'), T('Tinka ir Wand su Focus. Tikrink prekeivius kas kelis lygius.', 'A Wand with a Focus works too. Check vendors every few levels.')),
        G(BOOTS, 'Boots:str_int', T('Movement Speed', 'Movement Speed')),
        G(RINGS, 'Ring', T('Mana, Cold Resistance', 'Mana, Cold Resistance'), T('Cold Resistance – Act 1 bosui.', 'Cold Resistance for the Act 1 boss.')),
      ],
      notes: T('Entangle žala auga nuo gem\'o lygio ir Spell Damage. Ginklo fizinė žala jam nieko neduoda.', 'Entangle grows with gem level and Spell Damage. Physical damage on the weapon does nothing for it.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: laistyk augalus', 'Act 2: water your plants'),
      skills: [
        S('Entangle', ['Zenith I', 'Accelerated Growth'], T('Accelerated Growth: palaistytas augalas pražysta ir sprogsta.', 'Accelerated Growth: a watered plant blooms and explodes.')),
        S('Thunderstorm', ['Magnified Area I', 'Shock'], T('Mesk ant savo augalų.', 'Cast it on your plants.')),
        S('Bonestorm', ['Burgeon I', 'Controlled Destruction'], T('Bosams vietoj Volcano.', 'For bosses, replaces Volcano.')),
        S('Contagion', ['Swift Affliction I']),
        S('Ravenous Swarm', ['Feeding Frenzy I']),
      ],
      gear: [
        G(STAFF, 'Staff', T('+ Level of all Spell Skills, Spell Damage, Cast Speed', '+ Level of all Spell Skills, Spell Damage, Cast Speed')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), 'Body Armour:str_int,Helmet:str_int', T('Life, Energy Shield, atsparumai', 'Life, Energy Shield, resistances')),
        G(BOOTS, 'Boots:str_int', T('Movement Speed ir atsparumai', 'Movement Speed and resistances')),
      ],
      notes: T('Wildsurge Incantation medyje: augalai ir audros daro 50% daugiau žalos ir kainuoja perpus mažiau, bet laikosi trumpiau.', 'Wildsurge Incantation on the tree: plants and storms deal 50% more damage and cost half, but last a shorter time.'),
    },
    {
      fromLevel: 31, toLevel: 57, title: T('Act 3–5: Thrashing Vines', 'Act 3–5: Thrashing Vines'),
      skills: [
        S('Entangle', ['Zenith II', 'Accelerated Growth', 'Considered Casting']),
        S('Thrashing Vines', ['Accelerated Growth', 'Concentrated Area', 'Rapid Casting II'], T('Bosams vietoj Bonestorm. Vienas laukas vienu metu.', 'For bosses, replaces Bonestorm. One patch at a time.')),
        S('Thunderstorm', ['Magnified Area II', 'Shock']),
        S('Vulnerability', ['Efficiency I', 'Prolonged Duration II'], T('Bosams ir stipriems priešams.', 'For bosses and strong enemies.')),
        S('Ravenous Swarm', ['Feeding Frenzy II']),
        S('Attrition', [], T('30 Spirit po The Azak Bog.', '30 Spirit after The Azak Bog.'), 36),
      ],
      gear: [
        G(STAFF, 'Staff', T('+ Level of all Spell Skills, Critical Hit Chance for Spells', '+ Level of all Spell Skills, Critical Hit Chance for Spells')),
        G(AMULET, 'Amulet', T('+ Level of all Spell Skills, Spirit', '+ Level of all Spell Skills, Spirit')),
        G(ARMOUR, 'Helmet:str_int,Body Armour:str_int,Boots:str_int', T('Energy Shield, life, atsparumai', 'Energy Shield, life, resistances')),
        G(RINGS, 'Ring', T('Cast Speed, mana, atsparumai', 'Cast Speed, mana, resistances')),
      ],
      notes: T('Po Forced Outcome kritinė žala tampa vertinga. Iki tol jos nerink.', 'After Forced Outcome critical damage becomes valuable. Do not collect it before that.'),
    },
    {
      fromLevel: 58, toLevel: 72, title: T('Act 6 ir pirmi žemėlapiai: audra pati', 'Act 6 and first maps: the storm casts itself'),
      skills: [
        S('Entangle', ['Zenith II', 'Accelerated Growth', 'Heft', 'Physical Mastery']),
        S('Thrashing Vines', ['Concentrated Area', 'Rapid Casting II', 'Heft', 'Physical Mastery']),
        S('Cast on Critical', ['Boundless Energy II'], T('100 Spirit: išjunk Ravenous Swarm ir Attrition. Į vidų įdėk Thunderstorm.', '100 Spirit: turn off Ravenous Swarm and Attrition. Put Thunderstorm inside.')),
        S('Thunderstorm', ['Magnified Area II', 'Efficiency II'], T('Cast on Critical viduje, kartu su savo support\'ais. Su Screamcatcher audra nebegali uždėti Shock, todėl vietoj Shock – Efficiency II. Be Screamcatcher palik Shock.', 'Inside Cast on Critical, together with its supports. With Screamcatcher the storm can no longer Shock, so Efficiency II replaces Shock. Without Screamcatcher keep Shock.')),
        S('Vulnerability', ['Heightened Curse', 'Prolonged Duration II', 'Efficiency II']),
      ],
      gear: [
        G(STAFF, 'Staff', T('Screamcatcher', 'Screamcatcher'), T('Pigus: gruodžio 12 d. kainavo vieną Chaos Orb. Atima elementinę žalą, bet fiziniams augalams ji nereikalinga.', 'Cheap: one Chaos Orb on December 12. It removes elemental damage, which physical plants do not need.')),
        G(ARMOUR, 'Helmet:int,Body Armour:int,Boots:int', T('Energy Shield, 75% Fire, Cold, Lightning', 'Energy Shield, 75% Fire, Cold, Lightning')),
        G(GLOVES, 'Gloves:int', T('Critical Hit Chance, Critical Damage Bonus', 'Critical Hit Chance, Critical Damage Bonus')),
        G(AMULET, 'Amulet', T('+ Level of all Spell Skills', '+ Level of all Spell Skills')),
      ],
      notes: T('Kol Cast on Critical kaupiasi per lėtai, Thunderstorm mesk ranka. Trūksta Critical Hit Chance – ieškok jo ant staff, šalmo ir pirštinių.', 'While Cast on Critical charges too slowly, cast Thunderstorm by hand. Short on Critical Hit Chance? Look for it on staff, helmet and gloves.'),
    },
    {
      fromLevel: 73, toLevel: 100, title: T('Žemėlapiai: vienas mygtukas', 'Maps: one button'),
      skills: [
        S('Entangle', ['Accelerated Growth', 'Heft', 'Physical Mastery', 'Brutality II', 'Rapid Casting II'], T('Brutality II tinka, kai ant ginklo nėra „Damage as Extra". Jei yra, vietoj jo dėk Zenith II.', 'Brutality II fits when your weapon has no "Damage as Extra". If it has, use Zenith II instead.')),
        S('Thrashing Vines', ['Concentrated Area', 'Heft', 'Physical Mastery', 'Brutality II', 'Rapid Casting II'], T('Vienas kartas kas tris Entangle. Exploit Weakness čia verta dėti tik turint Uul-Netol\'s Embrace (Lineage) ant Entangle – taip daro Raxxanterax brangiausioje versijoje.', 'Once for every three Entangle casts. Exploit Weakness is only worth it here once Entangle has Uul-Netol\'s Embrace (Lineage), as in Raxxanterax\'s most expensive version.')),
        S('Cast on Critical', ['Boundless Energy II'], T('100 Spirit, viduje Thunderstorm.', '100 Spirit, Thunderstorm inside.')),
        S('Thunderstorm', ['Magnified Area II', 'Efficiency II', 'Zenith II'], T('Cast on Critical viduje. Su Screamcatcher užtenka žemo gem\'o lygio, bus pigiau.', 'Inside Cast on Critical. With Screamcatcher a low gem level is enough and costs less.')),
        S('Align Fate', ['Cooldown Recovery II'], T('Po ketvirto ascendancy.', 'After the fourth ascendancy.'), 78),
        S('Ravenous Swarm', ['Feeding Frenzy II', 'Uruk\'s Smelting'], T('Reikia dar 30 Spirit iš amuleto ar šarvų. Uruk\'s Smelting yra Lineage gem\'as, jo gali kol kas neturėti. Raxxanterax dar deda Excision ir Rapid Attacks II.', 'Needs 30 more Spirit from an amulet or body armour. Uruk\'s Smelting is a Lineage gem, you can do without it for now. Raxxanterax also uses Excision and Rapid Attacks II.')),
        S('Vulnerability', ['Heightened Curse', 'Prolonged Duration II', 'Efficiency II']),
      ],
      gear: [
        G(STAFF, 'Staff', T('+ Level of all Spell Skills, Spell Damage, Critical Hit Chance', '+ Level of all Spell Skills, Spell Damage, Critical Hit Chance'), T('Screamcatcher tinka ilgai. Į lizdą – Jiquani\'s Soul Core of Abundance.', 'Screamcatcher lasts a long time. Socket Jiquani\'s Soul Core of Abundance.')),
        G(AMULET, 'Amulet', T('+3 Spell Skills, 30+ Spirit, Cast Speed', '+3 Spell Skills, 30+ Spirit, Cast Speed')),
        G(ARMOUR, 'Helmet:int,Body Armour:int,Boots:int', T('Energy Shield, Critical Hit Chance ant šalmo, atsparumai', 'Energy Shield, Critical Hit Chance on the helmet, resistances')),
        G(RINGS, 'Ring', T('Chaos Resistance, Cast Speed, mana', 'Chaos Resistance, Cast Speed, mana')),
        G(T('Mana flask', 'Mana flask'), '', T('Lavianga\'s Spirits', 'Lavianga\'s Spirits'), T('Nebereikia spausti mana flask.', 'You no longer have to press the mana flask.')),
      ],
      notes: T('Energy Shield tavo pagrindinė gynyba: Raxxanterax su vidutiniais daiktais turi apie 4000.', 'Energy Shield is your main defence: Raxxanterax has about 4,000 with average gear.'),
    },
  ],
};
