// Duelist: Perforate bleed, Master at Arms, one two-handed sword.
// Authoring file – `node tools/make-build.mjs` turns it into builds/duelist-perforate-bleed.json.

const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// Which game item each slot name means: the app shows that item's picture and the base that fits the level.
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
const G = (slot, want, note = '') => ({ slot, want, note, ...(ITEMS[slot] ? { item: ITEMS[slot] } : {}) });

export default {
  id: 'duelist-perforate-bleed',
  name: 'Perforate Bleed – Master at Arms',
  class: 'Duelist',
  ascendancy: 'Master at Arms',
  checkedOn: '2026-12-19',
  revision: 2,
  summary:
    'Vienas dvirankis kardas. Perforate uždeda kraujavimą, Rending Dash jį „suvalgo" ir tuo pačiu pagydo. Nuo 14 lygio užtenka dviejų mygtukų, jokio unikalaus daikto nereikia.',
  playstyle: [
    'Dabar (iki 14 lygio): atmušk smūgį su Parry, šok į būrį su Engage, likusius pribaik Bloodied Blade.',
    'Nuo 14 lygio, būriai: trumpai palaikyk Bloodied Blade (stovėsena), tada laikyk Perforate – trečias dūris gręžia ir uždeda Bleeding.',
    'Rending Dash per tai, kas liko gyva: sunaudoja Blood Loss, pagydo (po pirmo ascendancy) ir už nužudymus duoda Frenzy Charges.',
    'Bosai: pirma Skewer, tada Perforate kelis kartus, Blood Rage, Blade Conduit po bosu ir vėl Perforate.',
    'Rending Dash ant boso spausk tik tada, kai jo gyvybių juostoje matosi tamsesnė dalis (Blood Loss).',
  ],
  weakPoints: [
    'Viskas priklauso nuo kardo fizinės žalos. Pasenęs kardas = silpnas build\'as; tikrink prekeivius kas kelis lygius.',
    'Mana: Perforate su 4–5 support\'ais brangus. Reikia vieno daikto su „Physical Attack Damage Leeched as Mana".',
    'Elementinė žala: armour nuo jos pats negina. Laiku paimk Tempered Defences ir prieš žemėlapius pakelk atsparumus iki 75%.',
    'Stovi šalia priešų. Parry nespaudyk be perstojo – jis pildo tavo paties Heavy Stun juostą.',
    'Herald of Blood neįsijungs, kol neturi 30 Spirit (The King in the Mists, Freythorn).',
    'Weapon Mastery: Conviction veikia tik tam weapon set\'ui, kuriam ją pasirinkai – ten turi būti Perforate.',
    'Giant\'s Blood neimk su vienu kardu: jis trigubina ginklo reikalavimus.',
  ],
  credits: [
    { who: 'P4wnyhof', what: 'Explosive Bleed Master at Arms idėja: Perforate + Rending Dash, Pit Fighter pirmas', url: 'https://mobalytics.gg/poe-2/profile/p4wnyhof/builds/1-0-explosive-bleed-master-at-arms-duelist' },
    { who: 'expcarry', what: 'lygių ribos ir dažnos klaidos', url: 'https://expcarry.com/poe-2-perforate-bleed-duelist-build' },
    { who: 'outputlag', what: 'Parry šaltiniai ir žinomos bėdos', url: 'https://outputlag.com/guides/path-of-exile-2-duelist-leveling-guide-1-0/' },
  ],
  sourceNote:
    'Skill\'ų ir pasyvų kryptis paimta iš viešų 1.0 gidų. Taškų kelias medyje apskaičiuotas šios programos, tekstai parašyti iš naujo. Žemėlapių dalis supaprastinta pradedančiajam (vienas kardas, be Giant\'s Blood).',

  targets: [
    'Guts and Glory', 'Armed to the Teeth', 'Overwhelm', 'Colossal Weapon', 'Devastation',
    'Singular Purpose', 'Battle Trance', 'Bloodletting', 'Tempered Defences', 'Slicing Stance',
    'Non Lethal', 'Relentless', 'Sturdy Metal', 'Polished Iron', 'Hard to Kill',
    'Goring', 'Cruel Methods', 'Blade Catcher', 'Greatsword', 'For Battle',
  ],
  ascendancyTargets: ['Formative Years', 'Manifold Master', 'Defensive Styles', 'Traditions of Combat'],
  ascendancySteps: [
    { node: 'Formative Years', choice: 'Pit Fighter', when: 'Trial of the Sekhemas, Act 2',
      why: 'Duoda Blood of the Arena: fiziniai smūgiai palieka Blood Loss, o jį sunaudojus grįžta gyvybės. Tai šio build\'o gydymas.' },
    { node: 'Manifold Master', choice: 'Conviction (Perforate set\'ui), Ruin (Bloodied Blade), Pinpoint arba Determination (Rending Dash)', when: 'Trial of Chaos, Act 3',
      why: 'Trečias weapon set\'as ir po vieną nemokamą Weapon Mastery kiekvienam. Conviction leidžia Final Strike atlikti du kartus.' },
    { node: 'Defensive Styles', choice: 'Abundance', when: 'Bandymas po kampanijos',
      why: 'Life Leech gali viršyti maksimalias gyvybes, kol mušiesi.' },
    { node: 'Traditions of Combat', choice: 'Karui Artefacts', when: 'Bandymas po kampanijos',
      why: '+200 maksimalių gyvybių. Vaal Artefacts verta tik pereinant prie dviejų kardų.' },
  ],
  attributeRule: 'Attribute taškuose imk Strength. Dexterity ar Intelligence – tik tiek, kiek prašo gem\'as ar ginklas, kurio negali užsidėti.',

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
    G1_12: 'Nukauk The King in the Mists: +30 Spirit ir pirmas Spirit gem\'as. Iškart įsijunk Herald of Blood.',
    G1_14: '14 lygis: pjauk Perforate ir Rending Dash, abu dėk ant dvirankio kardo.',
    G2_2: 'Balbala čia duoda Barya – su ja eik į Trial of the Sekhemas ir imk Formative Years → Pit Fighter.',
    G2_13: 'Pirmas ascendancy: Armour and Evasion → Formative Years, pasirink Pit Fighter.',
    G3_5: 'Xyclucian duoda Ultimatum – su juo Trial of Chaos. Imk Passive Points → Manifold Master.',
    G3_7: 'Ignagduk: +30 Spirit. Po to įsijunk Combat Frenzy.',
    G3_10: 'Antras ascendancy: Manifold Master. Conviction rinkis tam set\'ui, kuriame Perforate.',
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: 'Act 1: Parry ir Bloodied Blade',
      skills: [
        S('Bloodied Blade', ['Rage I', 'Open Wound'], 'Pagrindinis smūgis. Palaikyk, tada kirsk – išeina banga.'),
        S('Engage', ['Magnified Area I', 'Impaling Blade I'], 'Po Parry: sprogdina būrį ir duoda Frenzy Charge.'),
        S('Parry', ['Shattering Parry', 'Armour Demolisher I'], 'Skill\'ą duoda daiktas (antras vienarankis kardas, Buckler ar Targe).'),
        S('Intimidate', ['Tireless'], 'Šūksnis bosams.'),
        S('Herald of Blood', ['Magnified Area I'], 'Nuolatinis, 30 Spirit. Reikia Freythorn atlygio.', 11),
      ],
      gear: [
        G('Ginklai', '1 set: du vienarankiai kardai (antras duoda Parry). 2 set: dvirankis kardas', 'Ieškok užrašo „Grants Skill: Parry".'),
        G('Kardas', 'Kuo didesnė fizinė žala', 'Elementinė žala ant kardo kraujavimui nepadeda.'),
        G('Šarvai', 'Life ir atsparumai', 'Armour bazės.'),
        G('Batai', 'Movement Speed'),
      ],
      notes: 'Pirmus tris attribute taškus gali dėti į Intelligence/Dexterity, jei support gem\'ai jų prašo – vėliau pakeisi.',
    },
    {
      fromLevel: 14, toLevel: 30, title: 'Act 2: Perforate + Rending Dash',
      skills: [
        S('Perforate', ['Crescendo I', 'Rapid Attacks I'], 'Naujas pagrindinis smūgis. Trečias dūris uždeda Bleeding.'),
        S('Rending Dash', ['Concentrated Area', 'Brutality I'], 'Sunaudoja Blood Loss: didelė žala ir gydymas.'),
        S('Bloodied Blade', ['Brutality I', 'Open Wound'], 'Dabar – stovėsenos mygtukas.'),
        S('Herald of Blood', ['Magnified Area I'], 'Be pakeitimų.'),
        S('Engage', ['Magnified Area I', 'Impaling Blade I'], 'Jei patinka Parry – laikyk iki Act 3.'),
        S('Skewer', ['Impaling Blade I'], 'Bosams: pirmas smūgis, atveria Weakness.'),
        S('Blood Rage', ['Charge Profusion I'], 'Rage paverčia į Frenzy Charges.'),
      ],
      gear: [
        G('Kardas', 'Dvirankis, didžiausia fizinė žala; keisk kas kelis lygius', 'Perforate su dvirankiu gręžia plačiau.'),
        G('Šarvai, šalmas', 'Armour bazė, Life, atsparumai'),
        G('Batai', '15%+ Movement Speed'),
        G('Žiedai', 'Atsparumai ir Life'),
      ],
      notes: 'Trial of the Sekhemas: Formative Years → Pit Fighter. Nuo tada kiekvienas Rending Dash gydo.',
    },
    {
      fromLevel: 31, toLevel: 50, title: 'Act 3–4: vienas kardas visiems set\'ams',
      skills: [
        S('Perforate', ['Deep Cuts I', 'Rapid Attacks II', 'Rage II'], 'Po Manifold Master Crescendo I nebereikalingas (Conviction daro tą patį).'),
        S('Rending Dash', ['Concentrated Area', 'Cooldown Recovery I', 'Pin'], 'Pin maitina Combat Frenzy.'),
        S('Bloodied Blade', ['Brutality II', 'Open Wound'], 'Stovėsena.'),
        S('Herald of Blood', ['Magnified Area I'], ''),
        S('Combat Frenzy', ['Charge Profusion I'], 'Nuolatinis. Įjunk po antro +30 Spirit (The Azak Bog).', 36),
        S('Skewer', ['Impaling Blade I'], 'Bosų pradžia.'),
        S('Blood Rage', ['Charge Profusion I', 'Cooldown Recovery I'], ''),
        S('Blade Conduit', ['Astral Projection', 'Persistent Ground II', 'Encroaching Ground'], 'Po bosu: žaibo ratas, paliekantis Shocked Ground.'),
      ],
      gear: [
        G('Kardas', 'Act 4: Essence of Abrasion ant magic kardo su dideliu % Physical', 'Tikslas – apie 300 DPS.'),
        G('Šarvai', 'Life, atsparumai, Armour', 'Nuo Act 4 atsparumai jau svarbūs.'),
        G('Žiedas arba pirštinės', 'Physical Attack Damage Leeched as Mana', 'Išsprendžia maną.'),
      ],
      notes: 'Trial of Chaos: Manifold Master. Parry, Engage ir Intimidate išimk – vienas dvirankis kardas visuose trijuose set\'uose.',
    },
    {
      fromLevel: 51, toLevel: 65, title: 'Act 5–6: Ancestral Crescendo',
      skills: [
        S('Perforate', ['Ancestral Crescendo', 'Rapid Attacks II', 'Rage II', 'Swift Affliction II'], 'Ancestral Crescendo – didžiausias šio etapo pastiprinimas. Reikia 4 lizdų.'),
        S('Rending Dash', ['Concentrated Area', 'Cooldown Recovery II', 'Pin'], ''),
        S('Bloodied Blade', ['Open Wound', 'Deep Cuts II', 'Brutality II'], ''),
        S('Blade Conduit', ['Astral Projection', 'Persistent Ground II', 'Encroaching Ground'], ''),
        S('Herald of Blood', ['Magnified Area I'], ''),
        S('Combat Frenzy', ['Charge Profusion I'], ''),
        S('Blood Rage', ['Cooldown Recovery II', 'Charge Profusion I'], ''),
        S('Skewer', ['Impaling Blade I'], ''),
        S('Berserk', [], 'Nuolatinis. Dėk tik jei gyvybės laikosi stabiliai – jis kainuoja Life už Rage.', 58),
      ],
      gear: [
        G('Kardas', 'Greater Essence of Abrasion, apie 500 DPS'),
        G('Visi šarvai', 'Life + atsparumai, artėk prie 75%'),
        G('Diržas', 'Life, atsparumai, Strength'),
      ],
      notes: '52 lygio Glory skill\'us (Sandblast ir kt.) kampanijoje gali praleisti.',
    },
    {
      fromLevel: 66, toLevel: 100, title: 'Žemėlapiai: tas pats, tik stipriau',
      skills: [
        S('Perforate', ['Ancestral Crescendo', 'Swift Affliction II', 'Brutality II', 'Rage III', 'Heft'], 'Su mažiau lizdų išmesk Heft arba Rage III. Haemocrystals čia NEDĖK.'),
        S('Bloodied Blade', ['Brutality II', 'Open Wound', 'Rapid Attacks II'], ''),
        S('Rending Dash', ['Brutality II', 'Pin', 'Concentrated Area'], ''),
        S('Blade Conduit', ['Astral Projection', 'Persistent Ground II', 'Encroaching Ground'], ''),
        S('Sandblast', ['Prolonged Duration II', 'Eroding Sands', 'Pin', 'Haemocrystals'], 'Kai Glory pilna. Haemocrystals dedamas čia, nes šis skill\'as pats kraujavimo neuždeda.'),
        S('Herald of Blood', ['Magnified Area I'], ''),
        S('Blood Rage', ['Charge Profusion I', 'Cooldown Recovery II'], ''),
        S('Combat Frenzy', ['Charge Profusion I'], ''),
        S('Berserk', [], ''),
      ],
      gear: [
        G('Atsparumai', '75% Fire, Cold, Lightning prieš pirmą žemėlapį'),
        G('Šarvai', 'Armour + „Armour also applies to Elemental Damage"', 'Pavojingiausi – elementiniai smūgiai.'),
        G('Kardas', 'Fizinė žala, greitis, + melee skill lygiai'),
        G('Diržas (vėliau)', 'Ryslatha\'s Coil', 'Neprivaloma. Unikalių daiktų pavadinimai nepatikrinti pagal žaidimo failus.'),
      ],
      notes: 'Likusius du ascendancy: Defensive Styles → Abundance, tada Traditions of Combat → Karui Artefacts. Du kardai su Giant\'s Blood – tik kai daiktai jau geri.',
    },
  ],
};
