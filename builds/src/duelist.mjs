// Duelist: Perforate bleed, Master at Arms, one two-handed sword.
// Authoring file – `node tools/make-build.mjs` turns it into builds/duelist-perforate-bleed.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// Which game item each (Lithuanian) slot name means: the app shows that item's picture and the base that fits the level.
const ITEMS = {
  'Ginklai': 'One Hand Sword,Two Hand Sword',
  'Kardas': 'Two Hand Sword',
  'Šarvai': 'Body Armour:str',
  'Šarvai, šalmas': 'Body Armour:str,Helmet:str',
  'Batai': 'Boots:str',
  'Žiedai': 'Ring',
  'Žiedas arba pirštinės': 'Ring,Gloves:str',
  'Visi šarvai': 'Body Armour:str,Helmet:str,Gloves:str,Boots:str',
  'Diržas': 'Belt',
  'Diržas (vėliau)': 'Belt'
};
const G = (slot, want, note = '') => ({ slot, want, note, ...(ITEMS[slot.lt] ? { item: ITEMS[slot.lt] } : {}) });

export default {
  id: 'duelist-perforate-bleed',
  name: 'Perforate Bleed – Master at Arms',
  class: 'Duelist',
  ascendancy: 'Master at Arms',
  checkedOn: '2026-12-19',
  revision: 4,
  style: 'allround',
  ratings: { boss: 3, clear: 3, safety: 4, ease: 4, budget: 5 },
  bossNote: T(
    'Perforate uždeda kraujavimą, jis pamažu tirpdo boso gyvybes, o Rending Dash nukanda likusį gabalą. P4wnyhof savo puslapyje ir video rodo įveikęs pinnacle bosą Kulemak, bet per kiek laiko – nenurodyta.',
    'Perforate makes the boss bleed, the bleed slowly melts its life and Rending Dash bites off another chunk. P4wnyhof reports beating the pinnacle boss Kulemak this way on his page and in a video, but gives no kill time.',
  ),
  summary:
    T('Vienas dvirankis kardas. Perforate uždeda kraujavimą, Rending Dash jį „suvalgo" ir tuo pačiu pagydo. Nuo 14 lygio užtenka dviejų mygtukų, jokio unikalaus daikto nereikia.', 'One two-handed sword. Perforate makes enemies bleed, Rending Dash "eats" the bleed and heals you. From level 14 two buttons are enough, and you need no unique item.'),
  playstyle: [
    T('Dabar (iki 14 lygio): atmušk smūgį su Parry, šok į būrį su Engage, likusius pribaik Bloodied Blade.', 'Now (until level 14): block a hit with Parry, jump into the pack with Engage, finish the rest with Bloodied Blade.'),
    T('Nuo 14 lygio, būriai: trumpai palaikyk Bloodied Blade (stovėsena), tada laikyk Perforate – trečias dūris gręžia ir uždeda Bleeding.', 'From level 14, packs: hold Bloodied Blade briefly (stance), then hold Perforate. The third stab drills and applies Bleeding.'),
    T('Rending Dash per tai, kas liko gyva: sunaudoja Blood Loss, pagydo (po pirmo ascendancy) ir už nužudymus duoda Frenzy Charges.', 'Rending Dash through whatever is left: it consumes Blood Loss, heals you (after the first ascendancy) and gives Frenzy Charges for kills.'),
    T('Bosai: pirma Skewer, tada Perforate kelis kartus, Blood Rage, Blade Conduit po bosu ir vėl Perforate.', 'Bosses: Skewer first, then Perforate a few times, Blood Rage, Blade Conduit under the boss and Perforate again.'),
    T('Rending Dash ant boso spausk tik tada, kai jo gyvybių juostoje matosi tamsesnė dalis (Blood Loss).', 'Use Rending Dash on a boss only when you see a darker part on its life bar (Blood Loss).'),
  ],
  weakPoints: [
    T('P4wnyhof pastebėjo bug\'ą: Rending Dash trečiame weapon set\'e kartais praranda žalą. Padeda išimti ir vėl įdėti support\'ą arba nusiimti ir užsidėti kardą.', 'P4wnyhof noticed a bug: Rending Dash sometimes loses damage in weapon set 3. Taking a support out and back in, or taking the sword off and on, fixes it.'),
    T('Viskas priklauso nuo kardo fizinės žalos. Pasenęs kardas = silpnas build\'as; tikrink prekeivius kas kelis lygius.', 'Everything depends on the physical damage of your sword. An old sword means a weak build, so check vendors every few levels.'),
    T('Mana: Perforate su 4–5 support\'ais brangus. Reikia vieno daikto su „Physical Attack Damage Leeched as Mana".', 'Mana: Perforate with 4–5 supports is expensive. You need one item with "Physical Attack Damage Leeched as Mana".'),
    T('Elementinė žala: armour nuo jos pats negina. Laiku paimk Tempered Defences ir prieš žemėlapius pakelk atsparumus iki 75%.', 'Elemental damage: armour alone does not protect you from it. Take Tempered Defences on time and get resistances to 75% before maps.'),
    T('Stovi šalia priešų. Parry nespaudyk be perstojo – jis pildo tavo paties Heavy Stun juostą.', 'You stand next to enemies. Do not spam Parry: it fills your own Heavy Stun bar.'),
    T('Herald of Blood neįsijungs, kol neturi 30 Spirit (The King in the Mists, Freythorn).', 'Herald of Blood will not turn on until you have 30 Spirit (The King in the Mists, Freythorn).'),
    T('Weapon Mastery: Conviction veikia tik tam weapon set\'ui, kuriam ją pasirinkai – ten turi būti Perforate.', 'Weapon Mastery: Conviction only works for the weapon set you picked it for. Perforate has to be in that set.'),
    T('Giant\'s Blood neimk su vienu kardu: jis trigubina ginklo reikalavimus.', 'Do not take Giant\'s Blood with a single sword: it triples the weapon requirements.'),
  ],
  credits: [
    { who: 'P4wnyhof', what: T('kova su Kulemak', 'the Kulemak fight'), url: 'https://www.youtube.com/watch?v=jxYL2MaJeAY' },
    { who: 'P4wnyhof', what: T('Explosive Bleed Master at Arms idėja: Perforate + Rending Dash, Pit Fighter pirmas', 'the Explosive Bleed Master at Arms idea: Perforate + Rending Dash, Pit Fighter first'), url: 'https://mobalytics.gg/poe-2/profile/p4wnyhof/builds/1-0-explosive-bleed-master-at-arms-duelist' },
    { who: 'expcarry', what: T('lygių ribos ir dažnos klaidos', 'level breakpoints and common mistakes'), url: 'https://expcarry.com/poe-2-perforate-bleed-duelist-build' },
    { who: 'outputlag', what: T('Parry šaltiniai ir žinomos bėdos', 'where Parry comes from and known problems'), url: 'https://outputlag.com/guides/path-of-exile-2-duelist-leveling-guide-1-0/' },
  ],
  sourceNote:
    T('Skill\'ų ir pasyvų kryptis paimta iš viešų 1.0 gidų. Taškų kelias medyje apskaičiuotas šios programos, tekstai parašyti iš naujo. Žemėlapių dalis supaprastinta pradedančiajam (vienas kardas, be Giant\'s Blood).', 'The direction of skills and passives comes from public 1.0 guides. This app computed the path through the tree, and the texts were written from scratch. The map stage is simplified for a beginner (one sword, no Giant\'s Blood).'),

  targets: [
    'Guts and Glory', 'Armed to the Teeth', 'Overwhelm', 'Colossal Weapon', 'Devastation',
    'Singular Purpose', 'Battle Trance', 'Bloodletting', 'Tempered Defences', 'Slicing Stance',
    'Non Lethal', 'Relentless', 'Sturdy Metal', 'Polished Iron', 'Hard to Kill',
    'Goring', 'Cruel Methods', 'Blade Catcher', 'Greatsword', 'For Battle',
  ],
  ascendancyTargets: ['Formative Years', 'Manifold Master', 'Defensive Styles', 'Traditions of Combat'],
  ascendancySteps: [
    { node: 'Formative Years', choice: T('Pit Fighter', 'Pit Fighter'), when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Duoda Blood of the Arena: fiziniai smūgiai palieka Blood Loss, o jį sunaudojus grįžta gyvybės. Tai šio build\'o gydymas.', 'Grants Blood of the Arena: physical hits leave Blood Loss, and consuming it gives life back. This is how the build heals.') },
    { node: 'Manifold Master', choice: T('Conviction (Perforate set\'ui), Ruin (Bloodied Blade), Pinpoint arba Determination (Rending Dash)', 'Conviction (the Perforate set), Ruin (Bloodied Blade), Pinpoint or Determination (Rending Dash)'), when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Trečias weapon set\'as ir po vieną nemokamą Weapon Mastery kiekvienam. Conviction leidžia Final Strike atlikti du kartus.', 'A third weapon set and one free Weapon Mastery for each set. Conviction lets you perform the Final Strike twice.') },
    { node: 'Defensive Styles', choice: T('Abundance', 'Abundance'), when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Life Leech gali viršyti maksimalias gyvybes, kol mušiesi.', 'Life Leech can go above your maximum life while you fight.') },
    { node: 'Traditions of Combat', choice: T('Karui Artefacts', 'Karui Artefacts'), when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('+200 maksimalių gyvybių. Vaal Artefacts verta tik pereinant prie dviejų kardų.', '+200 maximum life. Vaal Artefacts is only worth it when you move to two swords.') },
  ],
  attributeRule: T('Attribute taškuose imk Strength. Dexterity ar Intelligence – tik tiek, kiek prašo gem\'as ar ginklas, kurio negali užsidėti.', 'Take Strength on attribute points. Dexterity or Intelligence only as much as a gem or weapon you cannot equip asks for.'),

  rewardChoices: {
    'a2-relic-altar': 0,
    'a3-venom-draught': 0,
    'a4-tribal-medicine': 1,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 1,
    'a4-goddess-of-justice': 0,
  },
  areaNotes: {
    G1_12: T('Nukauk The King in the Mists: +30 Spirit ir pirmas Spirit gem\'as. Iškart įsijunk Herald of Blood.', 'Kill The King in the Mists: +30 Spirit and your first Spirit gem. Turn on Herald of Blood right away.'),
    G1_14: T('14 lygis: pjauk Perforate ir Rending Dash, abu dėk ant dvirankio kardo.', 'Level 14: cut Perforate and Rending Dash, put both on the two-handed sword.'),
    G2_2: T('Balbala čia duoda Barya – su ja eik į Trial of the Sekhemas ir imk Formative Years → Pit Fighter.', 'Balbala gives a Barya here. Use it for the Trial of the Sekhemas and take Formative Years → Pit Fighter.'),
    G2_13: T('Pirmas ascendancy: Armour and Evasion → Formative Years, pasirink Pit Fighter.', 'First ascendancy: Armour and Evasion → Formative Years, choose Pit Fighter.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo Trial of Chaos. Imk Passive Points → Manifold Master.', 'Xyclucian gives an Ultimatum for the Trial of Chaos. Take Passive Points → Manifold Master.'),
    G3_7: T('Ignagduk: +30 Spirit. Po to įsijunk Combat Frenzy.', 'Ignagduk: +30 Spirit. Then turn on Combat Frenzy.'),
    G3_10: T('Antras ascendancy: Manifold Master. Conviction rinkis tam set\'ui, kuriame Perforate.', 'Second ascendancy: Manifold Master. Pick Conviction for the set that holds Perforate.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: Parry ir Bloodied Blade', 'Act 1: Parry and Bloodied Blade'),
      skills: [
        S('Bloodied Blade', ['Rage I', 'Open Wound'], T('Pagrindinis smūgis. Palaikyk, tada kirsk – išeina banga.', 'Main attack. Hold it, then strike: a wave comes out.')),
        S('Engage', ['Magnified Area I', 'Impaling Blade I'], T('Po Parry: sprogdina būrį ir duoda Frenzy Charge.', 'After Parry: blows up the pack and gives a Frenzy Charge.')),
        S('Parry', ['Shattering Parry', 'Armour Demolisher I'], T('Skill\'ą duoda daiktas (antras vienarankis kardas, Buckler ar Targe).', 'An item grants this skill (a second one-handed sword, a Buckler or a Targe).')),
        S('Intimidate', ['Tireless'], T('Šūksnis bosams.', 'Warcry for bosses.')),
        S('Herald of Blood', ['Magnified Area I'], T('Nuolatinis, 30 Spirit. Reikia Freythorn atlygio.', 'Always on, 30 Spirit. Needs the Freythorn reward.'), 11),
      ],
      gear: [
        G(T('Ginklai', 'Weapons'), T('1 set: du vienarankiai kardai (antras duoda Parry). 2 set: dvirankis kardas', 'Set 1: two one-handed swords (the second grants Parry). Set 2: a two-handed sword'), T('Ieškok užrašo „Grants Skill: Parry".', 'Look for the line "Grants Skill: Parry".')),
        G(T('Kardas', 'Sword'), T('Kuo didesnė fizinė žala', 'As much physical damage as you can get'), T('Elementinė žala ant kardo kraujavimui nepadeda.', 'Elemental damage on the sword does nothing for the bleed.')),
        G(T('Šarvai', 'Body armour'), T('Life ir atsparumai', 'Life and resistances'), T('Armour bazės.', 'Armour bases.')),
        G(T('Batai', 'Boots'), T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Pirmus tris attribute taškus gali dėti į Intelligence/Dexterity, jei support gem\'ai jų prašo – vėliau pakeisi.', 'You can put the first three attribute points into Intelligence/Dexterity if your support gems ask for them, and change them later.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: Perforate + Rending Dash', 'Act 2: Perforate + Rending Dash'),
      skills: [
        S('Perforate', ['Crescendo I', 'Rapid Attacks I'], T('Naujas pagrindinis smūgis. Trečias dūris uždeda Bleeding.', 'Your new main attack. The third stab applies Bleeding.')),
        S('Rending Dash', ['Concentrated Area', 'Brutality I'], T('Sunaudoja Blood Loss: didelė žala ir gydymas.', 'Consumes Blood Loss: big damage and healing.')),
        S('Bloodied Blade', ['Brutality I', 'Open Wound'], T('Dabar – stovėsenos mygtukas.', 'Now it is your stance button.')),
        S('Herald of Blood', ['Magnified Area I'], T('Be pakeitimų.', 'No changes.')),
        S('Engage', ['Magnified Area I', 'Impaling Blade I'], T('Jei patinka Parry – laikyk iki Act 3.', 'If you like Parry, keep it until Act 3.')),
        S('Skewer', ['Impaling Blade I'], T('Bosams: pirmas smūgis, atveria Weakness.', 'For bosses: the opening hit, it opens a Weakness.')),
        S('Blood Rage', ['Charge Profusion I'], T('Rage paverčia į Frenzy Charges.', 'Turns Rage into Frenzy Charges.')),
      ],
      gear: [
        G(T('Kardas', 'Sword'), T('Dvirankis, didžiausia fizinė žala; keisk kas kelis lygius', 'Two-handed, highest physical damage; replace it every few levels'), T('Perforate su dvirankiu gręžia plačiau.', 'Perforate drills wider with a two-handed sword.')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), T('Armour bazė, Life, atsparumai', 'Armour base, life, resistances')),
        G(T('Batai', 'Boots'), T('15%+ Movement Speed', '15%+ Movement Speed')),
        G(T('Žiedai', 'Rings'), T('Atsparumai ir Life', 'Resistances and life')),
      ],
      notes: T('Trial of the Sekhemas: Formative Years → Pit Fighter. Nuo tada kiekvienas Rending Dash gydo.', 'Trial of the Sekhemas: Formative Years → Pit Fighter. From then on every Rending Dash heals.'),
    },
    {
      fromLevel: 31, toLevel: 50, title: T('Act 3–4: vienas kardas visiems set\'ams', 'Act 3–4: one sword for every set'),
      skills: [
        S('Perforate', ['Deep Cuts I', 'Rapid Attacks II', 'Rage II'], T('Po Manifold Master Crescendo I nebereikalingas (Conviction daro tą patį).', 'After Manifold Master you no longer need Crescendo I (Conviction does the same).')),
        S('Rending Dash', ['Concentrated Area', 'Cooldown Recovery I', 'Pin'], T('Pin maitina Combat Frenzy.', 'Pin feeds Combat Frenzy.')),
        S('Bloodied Blade', ['Brutality II', 'Open Wound'], T('Stovėsena.', 'Stance.')),
        S('Herald of Blood', ['Magnified Area I'], ''),
        S('Combat Frenzy', ['Charge Profusion I'], T('Nuolatinis. Įjunk po antro +30 Spirit (The Azak Bog).', 'Always on. Turn it on after the second +30 Spirit (The Azak Bog).'), 36),
        S('Skewer', ['Impaling Blade I'], T('Bosų pradžia.', 'Boss opener.')),
        S('Blood Rage', ['Charge Profusion I', 'Cooldown Recovery I'], ''),
        S('Blade Conduit', ['Astral Projection', 'Persistent Ground II', 'Encroaching Ground'], T('Po bosu: žaibo ratas, paliekantis Shocked Ground.', 'Under the boss: a ring of lightning that leaves Shocked Ground.')),
      ],
      gear: [
        G(T('Kardas', 'Sword'), T('Act 4: Essence of Abrasion ant magic kardo su dideliu % Physical', 'Act 4: Essence of Abrasion on a magic sword with high % Physical'), T('Tikslas – apie 300 DPS.', 'Aim for about 300 DPS.')),
        G(T('Šarvai', 'Body armour'), T('Life, atsparumai, Armour', 'Life, resistances, armour'), T('Nuo Act 4 atsparumai jau svarbūs.', 'From Act 4 resistances matter.')),
        G(T('Žiedas arba pirštinės', 'Ring or gloves'), T('Physical Attack Damage Leeched as Mana', 'Physical Attack Damage Leeched as Mana'), T('Išsprendžia maną.', 'Solves your mana.')),
      ],
      notes: T('Trial of Chaos: Manifold Master. Parry, Engage ir Intimidate išimk – vienas dvirankis kardas visuose trijuose set\'uose.', 'Trial of Chaos: Manifold Master. Take out Parry, Engage and Intimidate: one two-handed sword in all three sets.'),
    },
    {
      fromLevel: 51, toLevel: 65, title: T('Act 5–6: Ancestral Crescendo', 'Act 5–6: Ancestral Crescendo'),
      skills: [
        S('Perforate', ['Ancestral Crescendo', 'Rapid Attacks II', 'Rage II', 'Swift Affliction II'], T('Ancestral Crescendo – didžiausias šio etapo pastiprinimas. Reikia 4 lizdų.', 'Ancestral Crescendo is the biggest upgrade of this stage. It needs 4 sockets.')),
        S('Rending Dash', ['Concentrated Area', 'Cooldown Recovery II', 'Pin'], ''),
        S('Bloodied Blade', ['Open Wound', 'Deep Cuts II', 'Brutality II'], ''),
        S('Blade Conduit', ['Astral Projection', 'Persistent Ground II', 'Encroaching Ground'], ''),
        S('Herald of Blood', ['Magnified Area I'], ''),
        S('Combat Frenzy', ['Charge Profusion I'], ''),
        S('Blood Rage', ['Cooldown Recovery II', 'Charge Profusion I'], ''),
        S('Skewer', ['Impaling Blade I'], ''),
        S('Berserk', [], T('Nuolatinis. Dėk tik jei gyvybės laikosi stabiliai – jis kainuoja Life už Rage.', 'Always on. Add it only if your life stays stable: it costs life for Rage.'), 58),
      ],
      gear: [
        G(T('Kardas', 'Sword'), T('Greater Essence of Abrasion, apie 500 DPS', 'Greater Essence of Abrasion, about 500 DPS')),
        G(T('Visi šarvai', 'All armour pieces'), T('Life + atsparumai, artėk prie 75%', 'Life + resistances, get close to 75%')),
        G(T('Diržas', 'Belt'), T('Life, atsparumai, Strength', 'Life, resistances, Strength')),
      ],
      notes: T('52 lygio Glory skill\'us (Sandblast ir kt.) kampanijoje gali praleisti.', 'You can skip the level 52 Glory skills (Sandblast and others) during the campaign.'),
    },
    {
      fromLevel: 66, toLevel: 100, title: T('Žemėlapiai: tas pats, tik stipriau', 'Maps: the same, only stronger'),
      skills: [
        S('Perforate', ['Ancestral Crescendo', 'Swift Affliction II', 'Brutality II', 'Rage III', 'Heft'], T('Su mažiau lizdų išmesk Heft arba Rage III. Haemocrystals čia NEDĖK.', 'With fewer sockets drop Heft or Rage III. Do NOT put Haemocrystals here.')),
        S('Bloodied Blade', ['Brutality II', 'Open Wound', 'Rapid Attacks II'], ''),
        S('Rending Dash', ['Brutality II', 'Pin', 'Concentrated Area'], ''),
        S('Blade Conduit', ['Astral Projection', 'Persistent Ground II', 'Encroaching Ground'], ''),
        S('Sandblast', ['Prolonged Duration II', 'Eroding Sands', 'Pin', 'Haemocrystals'], T('Kai Glory pilna. Haemocrystals dedamas čia, nes šis skill\'as pats kraujavimo neuždeda.', 'When Glory is full. Haemocrystals goes here because this skill does not apply bleeding itself.')),
        S('Herald of Blood', ['Magnified Area I'], ''),
        S('Blood Rage', ['Charge Profusion I', 'Cooldown Recovery II'], ''),
        S('Combat Frenzy', ['Charge Profusion I'], ''),
        S('Berserk', [], ''),
      ],
      gear: [
        G(T('Atsparumai', 'Resistances'), T('75% Fire, Cold, Lightning prieš pirmą žemėlapį', '75% Fire, Cold, Lightning before your first map')),
        G(T('Šarvai', 'Body armour'), T('Armour + „Armour also applies to Elemental Damage"', 'Armour + "Armour also applies to Elemental Damage"'), T('Pavojingiausi – elementiniai smūgiai.', 'Elemental hits are the most dangerous.')),
        G(T('Kardas', 'Sword'), T('Fizinė žala, greitis, + melee skill lygiai', 'Physical damage, speed, + melee skill levels')),
        G(T('Diržas (vėliau)', 'Belt (later)'), T('Ryslatha\'s Coil', 'Ryslatha\'s Coil'), T('Neprivaloma. Unikalių daiktų pavadinimai nepatikrinti pagal žaidimo failus.', 'Optional. Unique item names were not checked against the game files.')),
      ],
      notes: T('Likusius du ascendancy: Defensive Styles → Abundance, tada Traditions of Combat → Karui Artefacts. Du kardai su Giant\'s Blood – tik kai daiktai jau geri.', 'The other two ascendancy steps: Defensive Styles → Abundance, then Traditions of Combat → Karui Artefacts. Two swords with Giant\'s Blood only once your gear is good.'),
    },
  ],
};
