// Duelist: Eviscerate, Master at Arms. Two-handed sword in set 1, two Greentusk in set 2 for Engage.
// Authoring file – `node tools/make-build.mjs` turns it into builds/duelist-eviscerate.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// Which game item each (Lithuanian) slot name means: the app shows that item's picture and the base that fits the level.
const ITEMS = {
  'Kardas (1 set)': 'Two Hand Sword',
  'Du Greentusk (2 set)': 'One Hand Sword',
  'Šarvai': 'Body Armour:str',
  'Šarvai, šalmas': 'Body Armour:str,Helmet:str',
  'Batai': 'Boots:str',
  'Pirštinės': 'Gloves:str',
  'Žiedai': 'Ring',
  'Amuletas': 'Amulet',
};
const G = (slot, want, note = '') => ({ slot, want, note, ...(ITEMS[slot.lt] ? { item: ITEMS[slot.lt] } : {}) });

const SWORD = T('Kardas (1 set)', 'Sword (set 1)');
const TUSKS = T('Du Greentusk (2 set)', 'Two Greentusk (set 2)');

export default {
  id: 'duelist-eviscerate',
  name: 'Eviscerate – Master at Arms',
  class: 'Duelist',
  ascendancy: 'Master at Arms',
  checkedOn: '2026-12-20',
  revision: 3,
  style: 'boss',
  ratings: { boss: 5, clear: 4, safety: 3, ease: 2, budget: 3 },
  bossNote: T(
    'Engage užpildo Frenzy Charges, Eviscerate visas išleidžia vienu pliūpsniu. cArn_ įraše trijų bosų gyvybių juostos ištuštėja maždaug per 2–4 sekundes, bet jis žaidžia su dviem Greatsword ir Giant\'s Blood. Vienas korėjietis kūrėjas video pavadinime rašo apie Arbiter of Divinity per 30 sekundžių, bet kokie jo daiktai – nežinau. poe.ninja gruodžio 20 d.: Eviscerate žaidė 22 712 iš 29 140 Master at Arms (85+ lygio), ir 72% iš jų – su dviem dvirankiais kardais.',
    'Engage fills your Frenzy Charges and Eviscerate spends them all in one burst. In cArn_\'s video three boss life bars empty in roughly 2–4 seconds each, but he plays with two Greatswords and Giant\'s Blood. A Korean creator\'s video title claims Arbiter of Divinity in 30 seconds, but I could not check the gear. On poe.ninja on December 20, 22,712 of 29,140 Master at Arms characters (level 85+) played Eviscerate, 72% of them with two two-handed swords.',
  ),
  summary: T(
    'Pliūpsnio build\'as bosams: Engage užpildo Frenzy Charges, Eviscerate jas visas iššauna į taikinį. Pagrindinis skill\'as ateina tik 41 lygyje, iki tol muši su Charged Slash ir Perforate.',
    'A burst build for bosses: Engage fills your Frenzy Charges, Eviscerate unloads them all into the target. The main skill only arrives at level 41; until then you fight with Charged Slash and Perforate.',
  ),
  playstyle: [
    T('Iki 41 lygio, būriai: palaikyk Bloodied Blade, kol pakeli kardą, tada Charged Slash.', 'Before level 41, packs: hold Bloodied Blade until the sword is readied, then Charged Slash.'),
    T('Iki 41 lygio, bosai: Intimidate, War Banner, tada Perforate. Nuo 31 lygio prieš Perforate spausk Echoing Strikes.', 'Before level 41, bosses: Intimidate, War Banner, then Perforate. From level 31 press Echoing Strikes before Perforate.'),
    T('Nuo 41 lygio: Engage → Eviscerate → vėl Engage. Tu pats šokinėji nuo priešo prie priešo, taikytis beveik nereikia.', 'From level 41: Engage → Eviscerate → Engage again. Your character jumps from enemy to enemy, so you barely aim.'),
    T('Bosai: War Banner ir šūksnis iš anksto, tada kaitaliok Engage ir Eviscerate. Sandblast (nuo 52) spausk, kai pilna Glory – su Eroding Sands jis laužo armour.', 'Bosses: War Banner and a warcry first, then alternate Engage and Eviscerate. Use Sandblast (from 52) when Glory is full: with Eroding Sands it breaks armour.'),
    T('Kai boso juostoje daug Blood Loss, prabėk su Rending Dash – jis jį sunaudoja ir tave pagydo.', 'When the boss bar shows a lot of Blood Loss, go through with Rending Dash: it consumes it and heals you.'),
  ],
  weakPoints: [
    T('Be Frenzy Charges Eviscerate neveikia. Kol jis suka smūgius, naujų charges negauni – nešvaistyk vienam silpnam priešui.', 'No Frenzy Charges, no Eviscerate. You gain no charges while it runs, so do not waste it on one weak enemy.'),
    T('Reikia bent vieno Greentusk antroje rankoje (unikalus vienarankis kardas, nuo 10 lygio); antras tik patogiau. Be jo teks pačiam atmušti smūgį su Parry ir tik tada spausti Engage.', 'You need at least one Greentusk in the off hand (a unique one-handed sword, level 10); a second one is only more convenient. Without it you have to Parry a hit yourself before every Engage.'),
    T('Eviscerate suryja daug manos. Mana leech ant pirštinių čia būtinas.', 'Eviscerate costs a lot of mana. Mana leech on your gloves is a must.'),
    T('Šuoliai įneša tave į patį būrį ir į pavojingas balas ant žemės.', 'The jumps carry you into the middle of the pack and into dangerous ground effects.'),
    T('Iki 41 lygio tai dar ne tas build\'as: kampanijos pirma pusė paprasta, ne greita.', 'Before level 41 this is not the real build yet: the first half of the campaign is ordinary, not fast.'),
    T('Act 6 bosas The Beast: forume pranešta, kad po pirmos fazės jis kartais nebegauna žalos iš Eviscerate ar Engage. Turėk po ranka Perforate.', 'Act 6 boss The Beast: forum reports say he sometimes stops taking damage from Eviscerate or Engage after the first phase. Keep Perforate at hand.'),
    T('CyclonDefinitiv spėja, kad GGG gali pakeisti Greentusk. Pataisose iki 1.0.0c Hotfix 5 jis neminimas.', 'CyclonDefinitiv expects GGG may change Greentusk. Hotfixes up to 1.0.0c Hotfix 5 do not mention it.'),
  ],
  credits: [
    { who: 'FGKorbyn21', what: T('kiek Greentusk iš tikro reikia, Whispers of the Damned vietoj Infernal Cry', 'how many Greentusk you really need, Whispers of the Damned instead of Infernal Cry'), url: 'https://mobalytics.gg/poe-2/builds/fgkorbyn21-eviscerate-duelist' },
    { who: 'YouTube, NmOYmonI5w0', what: T('teiginys apie Arbiter of Divinity per 30 s', 'the claim of Arbiter of Divinity in 30 s'), url: 'https://www.youtube.com/watch?v=NmOYmonI5w0' },
    { who: 'cArn_', what: T('Eviscerate bosams: gem\'ai, rotacija, įrašas su bosų kovomis', 'Eviscerate for bosses: gems, rotation, footage of boss fights'), url: 'https://www.youtube.com/watch?v=9Uge4VCA2QY' },
    { who: 'Chrix (RaidDex)', what: T('kelias nuo 1 iki 100 lygio, pasyvų eilė, Greentusk paaiškinimas', 'the route from level 1 to 100, order of passives, how Greentusk works'), url: 'https://raiddex.com/en/path-of-exile-2/builds/eviscerate-master-at-arms' },
    { who: 'CyclonDefinitiv (KamiLabs)', what: T('Rending Dash gydymas prieš bosus, ascendancy', 'Rending Dash healing on bosses, ascendancy'), url: 'https://kami-labs.fr/en/path-of-exile-2/builds-path-of-exile-2/build-duelliste-eviscerate-master-at-arms-saison-1-0/' },
    { who: 'poe.ninja', what: T('kiek Master at Arms žaidžia Eviscerate ir su kokiais ginklais', 'how many Master at Arms characters play Eviscerate and with which weapons'), url: 'https://poe.ninja/poe2/builds/conquerorsofwraeclast?class=Master+at+Arms&skills=Eviscerate' },
    { who: 'OnlyFarms.gg', what: T('žinomos bėdos: The Beast, mana', 'known problems: The Beast, mana'), url: 'https://onlyfarms.gg/guides/path-of-exile-2-master-at-arms-eviscerate-build-guide/' },
  ],
  sourceNote: T(
    'Skill\'ų ir pasyvų kryptis paimta iš viešų 1.0 gidų ir cArn_ planner\'io. Taškų kelias medyje apskaičiuotas šios programos, tekstai parašyti iš naujo. Dviejų dvirankių kardų versija čia tik paminėta, nes jai reikia gerų daiktų. Weapon Set taškai sudėti į vieną bendrą eilę.',
    'The direction of skills and passives comes from public 1.0 guides and cArn_\'s planner. This app computed the path through the tree, and the texts were written from scratch. The version with two two-handed swords is only mentioned here, because it needs good gear. Weapon Set points are folded into one line.',
  ),

  targets: [
    'Guts and Glory', 'Armed to the Teeth', 'Overwhelm', 'Colossal Weapon', 'Heavy Weaponry',
    'Prolonged Fury', 'Devastation', 'Singular Purpose', 'Combat Prowess', 'Battle Trance',
    'For Justice', 'Tempered Defences', 'Blade Catcher', 'For Battle', 'Cruel Methods',
    'Goring', 'Ripping Blade', 'Heavy Blade', 'Mass Hysteria',
  ],
  ascendancyTargets: ['Formative Years', 'Manifold Master', 'Defensive Styles', 'Traditions of Combat'],
  ascendancySteps: [
    { node: 'Formative Years', choice: T('Pit Fighter', 'Pit Fighter'), when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Duoda Blood of the Arena: fiziniai smūgiai palieka Blood Loss, o tu iš jo gydaisi.', 'Grants Blood of the Arena: physical hits leave Blood Loss and you heal from it.') },
    { node: 'Manifold Master', choice: T('Ruin (1 set, Eviscerate), Determination (2 set, Engage)', 'Ruin (set 1, Eviscerate), Determination (set 2, Engage)'), when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Su Ruin smūgiai kliudo ir šalia stovinčius. Trečią set\'ą gali palikti tuščią.', 'With Ruin your strikes also hit enemies standing nearby. You can leave the third set empty.') },
    { node: 'Defensive Styles', choice: T('Abundance', 'Abundance'), when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('Life Leech gali pakelti gyvybes virš maksimumo. Stovint prie boso tai tavo atsarga.', 'Life Leech can push your life above the maximum. That is your buffer when you stand next to a boss.') },
    { node: 'Traditions of Combat', choice: T('Karui Artefacts', 'Karui Artefacts'), when: T('Bandymas po kampanijos', 'A trial after the campaign'),
      why: T('+200 maksimalių gyvybių. Vaal Artefacts imk tik jei dviem dvirankiams kardams trūksta atributų.', '+200 maximum life. Take Vaal Artefacts only if you lack attributes for two two-handed swords.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Strength. Dexterity – tik tiek, kiek prašo kardas, Greentusk ar gem\'as, kurio negali užsidėti.',
    'Take Strength on attribute points. Dexterity only as much as a sword, Greentusk or a gem you cannot equip asks for.',
  ),

  rewardChoices: {
    'a2-relic-altar': 0,
    'a3-venom-draught': 0,
    'a4-tribal-medicine': 1,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 1,
    'a4-goddess-of-justice': 1,
  },
  areaNotes: {
    G1_12: T('Nukauk The King in the Mists: +30 Spirit. Įsijunk War Banner.', 'Kill The King in the Mists: +30 Spirit. Turn on War Banner.'),
    G1_14: T('14 lygis: pjauk Perforate (bosams) ir Rending Dash (judėjimui).', 'Level 14: cut Perforate (for bosses) and Rending Dash (for moving).'),
    G2_2: T('Balbala čia duoda Barya – su ja eik į Trial of the Sekhemas.', 'Balbala gives a Barya here. Use it for the Trial of the Sekhemas.'),
    G2_13: T('Pirmas ascendancy: Formative Years, pasirink Pit Fighter.', 'First ascendancy: Formative Years, choose Pit Fighter.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo eisi į Trial of Chaos.', 'Xyclucian gives an Ultimatum. It opens the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Įjunk Herald of Blood šalia War Banner.', 'Ignagduk: +30 Spirit. Turn on Herald of Blood next to War Banner.'),
    G3_10: T('Antras ascendancy: Manifold Master. Ruin – set\'ui su dvirankiu, Determination – set\'ui su Greentusk.', 'Second ascendancy: Manifold Master. Ruin for the two-handed set, Determination for the Greentusk set.'),
    G6_6_1: T('Jei The Beast po pirmos fazės nebegauna žalos iš Eviscerate ar Engage, pribaik su Perforate.', 'If The Beast stops taking damage from Eviscerate or Engage after the first phase, finish with Perforate.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: Bloodied Blade ir Charged Slash', 'Act 1: Bloodied Blade and Charged Slash'),
      skills: [
        S('Charged Slash', ['Elemental Armament I', 'Rapid Attacks I'], T('Pagrindinis smūgis būriams. Spausk, kai kardas pakeltas.', 'Main hit for packs. Press it when the sword is readied.')),
        S('Bloodied Blade', ['Rage I', 'Rapid Attacks I'], T('Laikyk nuspaudęs: Ready Stance ir Rage.', 'Hold it: Ready Stance and Rage.')),
        S('Intimidate', ['Tireless'], T('Šūksnis prieš bosą.', 'Warcry before a boss.'), 6),
        S('War Banner', [], T('Reikia 30 Spirit iš Freythorn. Statyk, kai pilna Glory.', 'Needs 30 Spirit from Freythorn. Place it when Glory is full.'), 11),
      ],
      gear: [
        G(SWORD, T('Dvirankis, kuo didesnė fizinė žala', 'Two-handed, as much physical damage as you can get'), T('Naują ieškok kas kelis lygius.', 'Look for a new one every few levels.')),
        G(T('Šarvai', 'Body armour'), T('Life ir atsparumai', 'Life and resistances')),
        G(T('Batai', 'Boots'), T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Jei iškrenta Greentusk, nemesk: nuo 10 lygio jį gali užsidėti, ir be jo Engage nesuksi.', 'If Greentusk drops, keep it: you can wear it from level 10, and Engage depends on it.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: Perforate bosams, pirmi Engage', 'Act 2: Perforate for bosses, first Engage'),
      skills: [
        S('Charged Slash', ['Elemental Armament I', 'Rapid Attacks I'], T('Būriams, po Bloodied Blade.', 'For packs, after Bloodied Blade.')),
        S('Bloodied Blade', ['Rage I', 'Rapid Attacks I'], T('Stovėsena ir Rage.', 'Stance and Rage.')),
        S('Perforate', ['Brutality I', 'Crescendo I'], T('Bosams: trečias dūris uždeda stiprų Bleeding.', 'For bosses: the third stab applies a strong Bleeding.')),
        S('Engage', ['Rapid Attacks I', 'Rage I', 'Charge Profusion I'], T('2 set, du Greentusk: kiekvienas pataikymas duoda Frenzy Charge. Be jų pirma Parry.', 'Set 2, two Greentusk: every hit gives a Frenzy Charge. Without them, Parry first.'), 16),
        S('Rending Dash', ['Brutality I'], T('Judėjimas ir silpnų priešų pribaigimas.', 'Movement and finishing off weak enemies.')),
        S('Intimidate', ['Tireless'], ''),
        S('War Banner', ['Prolonged Duration I'], T('Bosams, kai pilna Glory.', 'For bosses, when Glory is full.')),
      ],
      gear: [
        G(SWORD, T('Dvirankis, didžiausia fizinė žala', 'Two-handed, highest physical damage')),
        G(TUSKS, T('Skaičiai nesvarbūs, svarbus tik efektas', 'The numbers do not matter, only the effect'), T('Antroje rankoje jis uždeda Parried, pagrindinėje – neleidžia Parried nusiimti.', 'In the off hand it applies Parried, in the main hand it keeps Parried from being removed.')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), T('Life ir atsparumai', 'Life and resistances')),
        G(T('Batai', 'Boots'), T('15%+ Movement Speed', '15%+ Movement Speed')),
      ],
      notes: T('Trial of the Sekhemas: Formative Years → Pit Fighter. Skill\'ų lange priskirk Engage 2 set\'ui – kardus žaidimas pakeis pats.', 'Trial of the Sekhemas: Formative Years → Pit Fighter. In the skill window assign Engage to set 2 and the game swaps swords for you.'),
    },
    {
      fromLevel: 31, toLevel: 40, title: T('Act 3: mokaisi kaupti ir išleisti charges', 'Act 3: learning to build and spend charges'),
      skills: [
        S('Charged Slash', ['Elemental Armament II', 'Rapid Attacks I'], T('Būriams.', 'For packs.')),
        S('Bloodied Blade', ['Rage I', 'Rapid Attacks I'], T('Stovėsena.', 'Stance.')),
        S('Perforate', ['Brutality II', 'Crescendo I', 'Deep Cuts I'], T('Bosams, iškart po Echoing Strikes.', 'For bosses, right after Echoing Strikes.')),
        S('Echoing Strikes', ['Heightened Charges'], T('Išleidžia visas Frenzy Charges: šešėliai pakartoja tavo Perforate.', 'Spends all Frenzy Charges: afterimages repeat your Perforate.')),
        S('Engage', ['Rapid Attacks I', 'Rage I', 'Charge Profusion I'], T('Užpildo charges. Tas pats ritmas bus su Eviscerate.', 'Fills your charges. Eviscerate will use the same rhythm.')),
        S('Rending Dash', ['Brutality II', 'Cooldown Recovery I'], ''),
        S('Intimidate', ['Tireless'], ''),
        S('War Banner', ['Prolonged Duration I'], ''),
        S('Herald of Blood', [], T('Po antro +30 Spirit (The Azak Bog).', 'After the second +30 Spirit (The Azak Bog).'), 36),
      ],
      gear: [
        G(SWORD, T('Dvirankis, fizinė žala', 'Two-handed, physical damage')),
        G(TUSKS, T('Laikyk 2 set\'e', 'Keep them in set 2')),
        G(T('Pirštinės', 'Gloves'), T('Physical Attack Damage Leeched as Mana', 'Physical Attack Damage Leeched as Mana'), T('Susirask iki 41 lygio.', 'Find them before level 41.')),
        G(T('Žiedai', 'Rings'), T('Fizinė žala atakoms, atsparumai, Life', 'Physical damage to attacks, resistances, life')),
      ],
      notes: T('Trial of Chaos: Manifold Master. Pasitaupyk Uncut Skill Gem – 41 lygyje pjausi Eviscerate.', 'Trial of Chaos: Manifold Master. Save an Uncut Skill Gem, because you cut Eviscerate at level 41.'),
    },
    {
      fromLevel: 41, toLevel: 65, title: T('Act 4–6: Eviscerate', 'Act 4–6: Eviscerate'),
      skills: [
        S('Eviscerate', ['Heightened Charges', 'Vampirism', 'Heavy Swing', 'Momentum'], T('1 set. Trys smūgiai už kiekvieną charge, kiekvienas stipresnis už buvusį. Momentum aprašymas sako, kad teleportas nesiskaito, bet cArn_ bandyme efektas įsijungė.', 'Set 1. Three strikes per charge, each stronger than the last. The text of Momentum says teleporting does not count, but in cArn_\'s test the effect switched on.')),
        S('Engage', ['Charge Profusion I', 'Rapid Attacks II', 'Rage II', 'Ancestral Advantage'], T('2 set. Nuo 8 gem\'o lygio duoda 2 charges, nuo 16 – 3. Aukščiau 16 nekelk.', 'Set 2. Gives 2 charges from gem level 8 and 3 from level 16. Do not raise it above 16.')),
        S('Rending Dash', ['Brutality II', 'Cooldown Recovery II'], T('Judėjimas, gydymas iš Blood Loss.', 'Movement, healing from Blood Loss.')),
        S('Intimidate', ['Tireless', 'Infernal Empowerment'], T('Prieš bosą.', 'Before a boss.')),
        S('War Banner', ['Prolonged Duration II', 'Magnified Area I'], T('Bosams ir dideliems būriams.', 'For bosses and big packs.')),
        S('Herald of Blood', ['Magnified Area I'], T('Kraujuojantys priešai sprogsta.', 'Bleeding enemies explode.')),
        S('Perforate', ['Brutality II', 'Crescendo I'], T('Tik atsargai: prieš The Beast arba kai nėra charges.', 'Only as a backup: for The Beast or when you have no charges.')),
        S('Sandblast', ['Eroding Sands', 'Prolonged Duration II'], T('Neprivalomas. Laužo armour, bet naudoja Glory kaip ir War Banner.', 'Optional. Breaks armour, but uses Glory just like War Banner.'), 52),
      ],
      gear: [
        G(SWORD, T('Dvirankis, didžiausia fizinė žala; greitis mažiau svarbus', 'Two-handed, highest physical damage; speed matters less'), T('Eviscerate smūgių skaičius priklauso nuo charges, ne nuo greičio.', 'The number of Eviscerate strikes depends on charges, not on speed.')),
        G(TUSKS, T('Lieka tie patys', 'Keep the same ones')),
        G(T('Pirštinės', 'Gloves'), T('Mana leech, fizinė žala, Life', 'Mana leech, physical damage, life'), T('Be mana leech greitai liksi be manos.', 'Without mana leech you run dry fast.')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), T('Armour bazė, Life, artėk prie 75% atsparumų', 'Armour base, life, get close to 75% resistances')),
      ],
      notes: T('41 lygyje išimk Charged Slash, Bloodied Blade ir Echoing Strikes. Pasyvų taškų keisti nereikia.', 'At level 41 take out Charged Slash, Bloodied Blade and Echoing Strikes. You do not have to refund any passive points.'),
    },
    {
      fromLevel: 66, toLevel: 100, title: T('Žemėlapiai: bosų pliūpsnis', 'Maps: the boss burst'),
      skills: [
        S('Eviscerate', ['Heightened Charges', 'Close Combat II', 'Vampirism', 'Momentum', 'Rageforged II'], T('Su mažiau lizdų išmesk Rageforged II. Vampirism gydo ir tada, kai prie boso nėra ko žudyti.', 'With fewer sockets drop Rageforged II. Vampirism heals you even when there is nothing else to kill around the boss.')),
        S('Engage', ['Rapid Attacks II', 'Rage III', 'Ancestral Advantage', 'Mana Leech'], T('16 lygio gem\'ui Charge Profusion nebereikia.', 'At gem level 16 you no longer need Charge Profusion.')),
        S('Sandblast', ['Eroding Sands', 'Prolonged Duration II', 'Rage III'], T('Prieš bosą, jei Glory pilna: laužo armour, kol muši.', 'Before a boss if Glory is full: breaks armour while you hit.')),
        S('Whispers of the Damned', ['Raging Cry', 'Echoing Cry', 'Tireless'], T('Šalia boso, prieš pat Eviscerate: +49% žalos kaip Chaos, o cooldown 6 s (Infernal Cry – 8 s). Su Echoing Cry pirma reikia truputį nubėgti.', 'Next to the boss, right before Eviscerate: 49% of damage as extra Chaos on a 6 s cooldown (Infernal Cry has 8 s). With Echoing Cry you have to travel a bit first.')),
        S('Rending Dash', ['Brutality II', 'Cooldown Recovery II'], T('Gydymas, kai bosas turi daug Blood Loss.', 'Healing when the boss has a lot of Blood Loss.')),
        S('War Banner', ['Prolonged Duration II', 'Magnified Area II'], ''),
        S('Herald of Blood', ['Magnified Area II', 'Brutality II'], ''),
      ],
      gear: [
        G(SWORD, T('Greatsword (73 lygis), fizinė žala, + melee skill lygiai', 'Greatsword (level 73), physical damage, + melee skill levels'), T('Lėtas kardas čia tinka: svarbu, kad kiekvienas smūgis būtų kuo stipresnis.', 'A slow sword is fine here: you want every strike to be as heavy as possible.')),
        G(TUSKS, T('2 set, Engage', 'Set 2, Engage')),
        G(T('Pirštinės', 'Gloves'), T('Mana leech, + melee skill lygiai, Life', 'Mana leech, + melee skill levels, life')),
        G(T('Amuletas', 'Amulet'), T('+ melee skill lygiai, Life', '+ melee skill levels, life')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), T('Armour, Life, „Armour also applies to Elemental Damage"', 'Armour, life, "Armour also applies to Elemental Damage"')),
      ],
      notes: T('75% atsparumai prieš pirmą žemėlapį. Vėliau (RaidDex – apie 85 lygį): keystone Giant\'s Blood ir antras dvirankis kardas. cArn_ bandymuose tai davė maždaug dvigubą Eviscerate žalą, bet atributų reikia trigubai. Taip žaidžia dauguma (72% poe.ninja), o cArn_ atnaujintą video pavadino „ONE-SHOTS bosses“. FGKorbyn tam ima Vaal Artefacts: su Manifold Master kardai prašo perpus mažiau atributų.', '75% resistances before your first map. Later (RaidDex says around level 85): the Giant\'s Blood keystone and a second two-handed sword. In cArn_\'s tests that gave about double Eviscerate damage, but attribute requirements triple. Most of the ladder plays it this way (72% on poe.ninja), and cArn_ titled his updated video "ONE-SHOTS bosses". FGKorbyn takes Vaal Artefacts for it: together with Manifold Master the swords ask for half the attributes.'),
    },
  ],
};
