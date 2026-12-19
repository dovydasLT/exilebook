// Shadow: Freezing Trap, Infiltrator. Trap weapon in set 1, dagger (for Shroud) in set 2.
// Authoring file – `node tools/make-build.mjs` turns it into builds/shadow-freezing-trap.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// Which game item each (Lithuanian) slot name means: the app shows that item's picture and the base that fits the level.
const ITEMS = {
  'Ginklai': 'TrapTool,Dagger',
  'Spąstai': 'TrapTool',
  'Žiedai, pirštinės': 'Ring,Gloves:dex',
  'Šarvai': 'Body Armour:dex',
  'Batai': 'Boots:dex',
  'Žiedai': 'Ring',
  'Šarvai, šalmas': 'Body Armour:dex,Helmet:dex',
  'Šalmas, šarvai': 'Helmet:dex_int,Body Armour:dex_int',
  'Kiekvienas šarvas': 'Body Armour:dex_int',
  'Amuletas': 'Amulet',
  'Žiedas arba pirštinės': 'Ring,Gloves:dex',
  'Diržas': 'Belt',
  'Diržas (vėliau)': 'Belt'
};
const G = (slot, want, note = '') => ({ slot, want, note, ...(ITEMS[slot.lt] ? { item: ITEMS[slot.lt] } : {}) });

export default {
  id: 'shadow-freezing-trap',
  name: 'Freezing Trap – Infiltrator',
  class: 'Shadow',
  ascendancy: 'Infiltrator',
  checkedOn: '2026-12-19',
  revision: 3,
  style: 'safe',
  ratings: { boss: 3, clear: 2, safety: 4, ease: 3, budget: 4 },
  bossNote: T(
    'Bosą sušaldai, tada Concussive Trap sunaudoja Freeze ir sprogsta. GGG rašo, kad Shadow bosus žudo gerai, o būrius valo lėčiau už kitus, bet šaltinio su tiksliu nužudymo laiku šitam build\'ui neradau.',
    'You freeze the boss, then Concussive Trap consumes the Freeze and explodes. GGG writes that Shadow kills bosses well and clears slower than other classes, but I found no source with an actual kill time for this build.',
  ),
  summary:
    T('Kovoji iš atstumo: Freezing Trap sušaldo būrį, Concussive Trap sušalusius susprogdina, Herald of Ice išvalo likusius. Shroud – judėjimas ir slėpimasis. Iki žemėlapių nereikia jokio unikalaus daikto.', 'You fight from range: Freezing Trap freezes the pack, Concussive Trap blows up what is frozen, Herald of Ice cleans up the rest. Shroud is for moving and hiding. No unique item needed until maps.'),
  playstyle: [
    T('Shroud link būrio – esi Stealth, spąstai laukia.', 'Shroud toward the pack: you are in Stealth and the traps wait.'),
    T('Mesk Shrapnel Trap, ant viršaus Freezing Trap.', 'Throw Shrapnel Trap, then Freezing Trap on top.'),
    T('Dagger Stab (nuo 31 lygio – Detonate): išeini iš Stealth, viskas sprogsta ir būrys sušąla.', 'Dagger Stab (Detonate from level 31): you leave Stealth, everything goes off and the pack freezes.'),
    T('Concussive Trap ant to, kas sušalo, bet dar gyva. Visada pirma šaldyk, tik tada Concussive.', 'Concussive Trap on whatever is frozen but still alive. Always freeze first, Concussive second.'),
    T('Bosai nuo 22 lygio: Freezing Mark → Shroud → Shrapnel Trap ×2 → Freezing Trap ×2 → Concussive Trap ×2 → Detonate.', 'Bosses from level 22: Freezing Mark → Shroud → Shrapnel Trap ×2 → Freezing Trap ×2 → Concussive Trap ×2 → Detonate.'),
    T('Kai Shroud neatsistatęs – ką nors nužudyk kitu skill\'u: nužudymas ne iš Stealth jį atstato.', 'When Shroud is on cooldown, kill something with another skill: a kill outside Stealth resets it.'),
  ],
  weakPoints: [
    T('Pradžioje trapus: gynyba silpna, saugo atstumas, Freeze ir Blind. Nestovėk prie priešų.', 'Fragile early on: defences are weak, so range, Freeze and Blind keep you alive. Do not stand next to enemies.'),
    T('Mana: spąstų lygiai kelia kainą. Geras mana flask, vėliau mana leech ant žiedo ar pirštinių.', 'Mana: trap levels raise the cost. Get a good mana flask, later mana leech on a ring or gloves.'),
    T('Visa žala ateina iš spąstų ginklo. Planuok naują bazę 11, 16, 33, 45 ir 54–57 lygyje.', 'All damage comes from the trap weapon. Plan a new base at levels 11, 16, 33, 45 and 54–57.'),
    T('Kol esi Stealth, spąstai nesuveikia. Vienu metu gali būti tik 5.', 'Traps do not go off while you are in Stealth. You can have only 5 at a time.'),
    T('Iki Herald of Ice (apie 10 lygį) silpni būriai valosi lėtai.', 'Until Herald of Ice (around level 10) weak packs clear slowly.'),
    T('Daug mygtukų. Pradžiai užtenka keturių: Shroud, Freezing Trap, Dagger Stab/Detonate, Concussive Trap.', 'Many buttons. Four are enough to start: Shroud, Freezing Trap, Dagger Stab/Detonate, Concussive Trap.'),
    T('GGG paskelbė spąstų pakeitimus, kurių 1.0.0c dar nėra – po pataisos build\'ą reikės peržiūrėti.', 'GGG announced trap changes that are not in 1.0.0c yet. The build needs another look after that patch.'),
  ],
  credits: [
    { who: 'Maxroll', what: T('Freezing Trap Infiltrator: etapai, support\'ai, pasyvų kryptis', 'Freezing Trap Infiltrator: stages, supports, direction of the tree'), url: 'https://maxroll.gg/poe2/build-guides/freezing-trap-infiltrator' },
    { who: 'Redviles', what: T('nepriklausomas spąstų levelinimo planas', 'an independent trap levelling plan'), url: 'https://mobalytics.gg/poe-2/builds/redviles-shadow-traps-leveling-guide' },
    { who: 'games.gg', what: T('spąstų taisyklės ir 1.0.0c pakeitimai', 'trap rules and the 1.0.0c changes'), url: 'https://games.gg/path-of-exile-2/guides/path-of-exile-2-shadow-leveling-guide-traps-or-daggers/' },
  ],
  sourceNote:
    T('Skill\'ų ir pasyvų kryptis paimta iš viešų 1.0 gidų. Taškų kelias medyje apskaičiuotas šios programos, tekstai parašyti iš naujo. Weapon Set taškai čia sudėti į vieną bendrą eilę (spąstų pusė).', 'The direction of skills and passives comes from public 1.0 guides. This app computed the path through the tree, and the texts were written from scratch. Weapon Set points are folded into one line here (the trap side).'),

  targets: [
    'Nimble Hands', 'Weak Points', 'Concussive Attack', 'Paralysed in Fear',
    'Killer Instinct', 'Dizzying Sweep', 'Engineering Enigma', 'Catalytic Trigger', "Prospero's Pact",
    'Specialty Sapper', 'Clever Construction', 'Mindful Awareness', 'Heavy Frost', 'Thin Ice',
    'Brain Freeze', 'First Teachings of the Keeper', 'First Principle of the Hollow', 'The Hollowkeeper',
    'Spectral Ward', 'Shadow Dancing', 'Conservative Casting', 'Devastating Devices', 'Shattering',
    'Echoing Frost', 'Immaterial', 'Shimmering',
  ],
  ascendancyTargets: ['Expert Planning', "Target: The Lord's Labyrinth", "Target: Cadigan's Forge", 'The Grand Heist'],
  ascendancySteps: [
    { node: 'Expert Planning', choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('+1 panaudojimas kiekvienam skill\'ui su cooldown – daugiau spąstų ir dar vienas Shroud.', '+1 use for every skill with a cooldown: more traps and one more Shroud.') },
    { node: "Target: The Lord's Labyrinth", choice: '', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Duoda Dart Traps: jie iššauna kaskart, kai sprogsta tavo spąstai.', 'Grants Dart Traps, which fire every time your traps go off.') },
    { node: "Target: Cadigan's Forge", choice: 'Remnants of Kalguur', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Runic Ward – papildomas gynybos sluoksnis.', 'Runic Ward, an extra layer of defence.') },
    { node: 'The Grand Heist', choice: "Cadigan's Masterwork", when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Sargybinis, kiekvienoje zonoje duodantis atsitiktinių runų stiprinimų.', 'A sentry that gives random runic bonuses in every area.') },
  ],
  attributeRule: T('Attribute taškuose imk Dexterity, Intelligence – kai prašo gem\'as. Strength tik tiek, kiek reikia Brutality ar šarvams. (Mano išvada, gidai tikslios taisyklės neduoda.)', 'Take Dexterity on attribute points, Intelligence when a gem asks for it. Strength only as much as Brutality or armour needs. (My conclusion, the guides give no exact rule.)'),

  rewardChoices: {
    'a2-relic-altar': 0,
    'a3-venom-draught': 2,
    'a4-tribal-medicine': 1,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 1,
    'a4-goddess-of-justice': 1,
  },
  areaNotes: {
    G1_5: T('Ginklo pagerinimo atlygiuose pirma rinkis spąstus (trap), ne durklą.', 'In the weapon upgrade rewards pick the trap first, not the dagger.'),
    G1_12: T('The King in the Mists: +30 Spirit. Iškart įsijunk Herald of Ice. Charm atlygiui rinkis apsaugą nuo šalčio.', 'The King in the Mists: +30 Spirit. Turn on Herald of Ice right away. Take the cold protection charm as the reward.'),
    G2_2: T('Balbala čia duoda Barya – su ja Trial of the Sekhemas. Rinkis Infiltrator ir Expert Planning.', 'Balbala gives you the Barya here, the key to the Trial of the Sekhemas. Choose Infiltrator and Expert Planning.'),
    G2_13: T('Pirmas ascendancy: Cooldown Recovery Rate → Expert Planning.', 'First ascendancy: Cooldown Recovery Rate → Expert Planning.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo Trial of Chaos. Imk Hazard Damage → Target: The Lord\'s Labyrinth.', 'Xyclucian drops the Ultimatum for the Trial of Chaos. Take Hazard Damage → Target: The Lord\'s Labyrinth.'),
    G3_7: T('Ignagduk: +30 Spirit. Po to įsijunk Wind Dancer.', 'Ignagduk: +30 Spirit. Turn on Wind Dancer after it.'),
    G3_10: T('Antras ascendancy: Target: The Lord\'s Labyrinth (Dart Traps).', 'Second ascendancy: Target: The Lord\'s Labyrinth (Dart Traps).'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: šaldyk ir sprogdink', 'Act 1: freeze and blow up'),
      skills: [
        S('Freezing Trap', ['Elemental Armament I', 'Ice Bite I'], T('Paruošimas: sušaldo būrį.', 'The setup: freezes the pack.')),
        S('Concussive Trap', ['Elemental Armament I', 'Rearm I'], T('Atpildas: ant sušalusių priešų sprogsta šalčiu.', 'The payoff: explodes with cold on frozen enemies.')),
        S('Shrapnel Trap', ['Brutality I'], T('Skill\'ą duoda pats spąstų ginklas, gem\'o lizdo nereikia.', 'The trap weapon itself grants this skill, no gem slot needed.')),
        S('Shroud', ['Conceal', 'Rapid Attacks I'], T('Judėjimas ir Stealth. Reikia durklo antrame set\'e.', 'Movement and Stealth. Needs a dagger in the second set.')),
        S('Dagger Stab', [], T('Vienas dūris, kad išeitum iš Stealth ir spąstai suveiktų.', 'One stab to leave Stealth so the traps go off.')),
        S('Frost Bomb', [], T('Bosams pradžioje (Exposure).', 'For bosses early on (Exposure).')),
        S('Herald of Ice', ['Magnified Area I', 'Elemental Armament I'], T('Nuolatinis, 30 Spirit. Reikia Freythorn atlygio.', 'Persistent, 30 Spirit. Needs the Freythorn reward.'), 11),
      ],
      gear: [
        G(T('Ginklai', 'Weapons'), T('1 set: spąstų ginklas (trap). 2 set: durklas', 'Set 1: trap weapon. Set 2: dagger'), T('Žaidimas set\'us keičia pats.', 'The game swaps the sets by itself.')),
        G(T('Spąstai', 'Trap'), T('Fizinė žala; nauja bazė 11 lygyje', 'Physical damage; new base at level 11'), T('Tai vienintelis daiktas, nuo kurio priklauso žala.', 'This is the only item your damage depends on.')),
        G(T('Žiedai, pirštinės', 'Rings, gloves'), T('Pridėtinė fizinė žala atakoms', 'Added physical damage to attacks')),
        G(T('Šarvai', 'Body armour'), T('Life ir atsparumai', 'Life and resistances'), T('Bazė kol kas nesvarbi.', 'The base does not matter yet.')),
      ],
      notes: T('Vieną ankstyvą žalos essence pasilaikyk 16 lygio spąstams.', 'Save one early damage essence for the level 16 trap.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: daugiau spąstų', 'Act 2: more traps'),
      skills: [
        S('Freezing Trap', ['Elemental Armament II', 'Ice Bite I'], ''),
        S('Concussive Trap', ['Elemental Armament II', 'Rearm I', 'Concentrated Area'], ''),
        S('Shrapnel Trap', ['Brutality II'], ''),
        S('Shroud', ['Conceal', 'Rapid Attacks I'], ''),
        S('Dagger Stab', [], T('Iki 31 lygio, tada jį pakeis Detonate.', 'Until level 31, then Detonate replaces it.')),
        S('Freezing Mark', ['Mark of Siphoning I'], T('Bosų žymė.', 'Mark for bosses.')),
        S('Frost Bomb', [], T('Bosų pradžia.', 'Boss opener.')),
        S('Herald of Ice', ['Elemental Armament II', 'Magnified Area I'], ''),
      ],
      gear: [
        G(T('Spąstai', 'Trap'), T('16 lygio bazė su 65–84% increased Physical Damage', 'Level 16 base with 65–84% increased Physical Damage'), T('Čia išleisk pasilaikytą essence.', 'Spend the saved essence here.')),
        G(T('Batai', 'Boots'), T('15% Movement Speed', '15% Movement Speed')),
        G(T('Žiedai', 'Rings'), T('Atsparumai iš Act 2 prekeivio (23–26 lygis)', 'Resistances from the Act 2 vendor (level 23–26)')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), T('Life arba atsparumai', 'Life or resistances')),
      ],
      notes: T('Trial of the Sekhemas: Infiltrator → Expert Planning.', 'Trial of the Sekhemas: Infiltrator → Expert Planning.'),
    },
    {
      fromLevel: 31, toLevel: 50, title: T('Act 3–4: Detonate ir Dart Traps', 'Act 3–4: Detonate and Dart Traps'),
      skills: [
        S('Freezing Trap', ['Elemental Armament II', 'Freeze', 'Ice Bite II'], T('Nuo 41 lygio pridėk Elemental Penetration.', 'Add Elemental Penetration from level 41.')),
        S('Concussive Trap', ['Elemental Armament II', 'Concentrated Area', 'Elemental Focus'], ''),
        S('Shrapnel Trap', ['Brutality II'], ''),
        S('Dart Traps', ['Brutality II', 'Impale'], T('Ascendancy skill\'as – atsiranda po Trial of Chaos.', 'Ascendancy skill, available after the Trial of Chaos.'), 36),
        S('Detonate', [], T('Pakeičia Dagger Stab: susprogdina spąstus neišeinant artyn.', 'Replaces Dagger Stab: sets off the traps without getting close.')),
        S('Shroud', ['Conceal', 'Rapid Attacks I', 'Beguiling Shades'], ''),
        S('Freezing Mark', ['Eternal Mark', 'Mark of Siphoning I'], ''),
        S('Herald of Ice', ['Elemental Armament II', 'Magnified Area II', 'Elemental Focus'], ''),
        S('Wind Dancer', ['Surprise Attack', 'Knockback'], T('Antras nuolatinis – po +30 Spirit iš The Azak Bog.', 'Second persistent, after the +30 Spirit from The Azak Bog.'), 36),
      ],
      gear: [
        G(T('Spąstai', 'Trap'), T('33 lygio bazė su 85%+ Physical; Act 4 pradžioje – naujesnė', 'Level 33 base with 85%+ Physical; a newer one early in Act 4'), T('48 lygio bazės venk: ji lėta.', 'Avoid the level 48 base: it is slow.')),
        G(T('Šalmas, šarvai', 'Helmet, body armour'), T('Evasion/Energy Shield bazės', 'Evasion/Energy Shield bases')),
        G(T('Kiekvienas šarvas', 'Every armour piece'), T('20%+ vieno atsparumo', '20%+ of one resistance'), T('Nuo Act 4 atsparumai jau svarbūs.', 'Resistances start to matter from Act 4.')),
        G(T('Amuletas', 'Amulet'), T('+1 to Level of all Trap Skills', '+1 to Level of all Trap Skills')),
      ],
      notes: T('Trial of Chaos: Target: The Lord\'s Labyrinth. Abandoned Prison atlygyje rinkis mana flask.', 'Trial of Chaos: Target: The Lord\'s Labyrinth. Pick the mana flask reward in Abandoned Prison.'),
    },
    {
      fromLevel: 51, toLevel: 65, title: T('Act 5–6: keturi support\'ai', 'Act 5–6: four supports'),
      skills: [
        S('Freezing Trap', ['Elemental Armament II', 'Ice Bite II', 'Elemental Penetration', 'Cold Attunement'], T('Jei priešai nebesušąla – grąžink Freeze vietoj Cold Attunement.', 'If enemies stop freezing, put Freeze back instead of Cold Attunement.')),
        S('Concussive Trap', ['Elemental Armament II', 'Concentrated Area', 'Elemental Focus', 'Rearm II'], ''),
        S('Shrapnel Trap', ['Brutality II', 'Heft', 'Magnified Area II', 'Rearm II'], ''),
        S('Dart Traps', ['Brutality II', 'Impale', 'Heft'], ''),
        S('Detonate', [], ''),
        S('Shroud', ['Conceal', 'Rapid Attacks II', 'Beguiling Shades', 'Cooldown Recovery II'], ''),
        S('Freezing Mark', ['Eternal Mark', 'Mark of Siphoning II', 'Charged Mark'], ''),
        S('Herald of Ice', ['Elemental Armament II', 'Magnified Area II', 'Elemental Focus'], ''),
        S('Wind Dancer', ['Knockback', 'Close Combat II', 'Surprise Attack'], ''),
        S('Ghost Dance', ['Cooldown Recovery II'], T('Trečias nuolatinis – po +40 Spirit Act 5.', 'Third persistent, after the +40 Spirit in Act 5.'), 56),
      ],
      gear: [
        G(T('Spąstai', 'Trap'), T('54/57 lygio bazė: fizinė žala, tada šalčio', 'Level 54/57 base: physical damage, then cold')),
        G(T('Mana flask', 'Mana flask'), T('Su papildomais užtaisais', 'With extra charges')),
        G(T('Žiedas arba pirštinės', 'Ring or gloves'), T('Mana leech', 'Mana leech'), T('Nuo čia – būtina.', 'Required from here on.')),
        G(T('Diržas', 'Belt'), T('Atsparumai', 'Resistances')),
      ],
      notes: T('Lizdų eilė su Jeweller\'s Orb: Freezing Trap, Concussive Trap, Shroud, Herald of Ice.', 'Socket order for Jeweller\'s Orbs: Freezing Trap, Concussive Trap, Shroud, Herald of Ice.'),
    },
    {
      fromLevel: 66, toLevel: 100, title: T('Žemėlapiai', 'Maps'),
      skills: [
        S('Freezing Trap', ['Elemental Armament II', 'Ice Bite II', 'Elemental Penetration', 'Cold Attunement'], ''),
        S('Concussive Trap', ['Elemental Armament II', 'Concentrated Area', 'Elemental Focus', 'Rearm II'], ''),
        S('Shrapnel Trap', ['Brutality II', 'Heft', 'Magnified Area II', 'Rearm II'], ''),
        S('Dart Traps', ['Brutality II', 'Impale', 'Heft'], ''),
        S('Detonate', [], ''),
        S('Shroud', ['Conceal', 'Rapid Attacks II', 'Beguiling Shades', 'Cooldown Recovery II'], ''),
        S('Freezing Mark', ['Eternal Mark', 'Mark of Siphoning II', 'Charged Mark'], ''),
        S('Herald of Ice', ['Elemental Armament II', 'Magnified Area II', 'Elemental Focus'], ''),
        S('Wind Dancer', ['Knockback', 'Close Combat II', 'Surprise Attack'], ''),
        S('Ghost Dance', ['Cooldown Recovery II'], ''),
        S('Remnants of Kalguur', ['Harmonic Remnants II', 'Abundant Remnants II', 'Direstrike II'], T('Po trečio ascendancy (Target: Cadigan\'s Forge).', 'After the third ascendancy (Target: Cadigan\'s Forge).')),
      ],
      gear: [
        G(T('Atsparumai', 'Resistances'), T('75% Fire, Cold, Lightning', '75% Fire, Cold, Lightning')),
        G(T('Spąstai', 'Trap'), T('500+ fizinio DPS ir +3 spąstų lygiai', '500+ physical DPS and +3 trap levels')),
        G(T('Šarvai', 'Body armour'), T('„Deflection from Evasion", apie pusę evasion', '"Deflection from Evasion", about half of your evasion')),
        G(T('Amuletas', 'Amulet'), T('40+ Spirit', '40+ Spirit')),
        G(T('Diržas (vėliau)', 'Belt (later)'), T('Coward\'s Legacy', 'Coward\'s Legacy'), T('Neprivaloma. Unikalių daiktų pavadinimai nepatikrinti pagal žaidimo failus.', 'Optional. Unique item names were not checked against the game files.')),
      ],
      notes: T('Su Coward\'s Legacy spąstuose vietoj Rearm II dedamas Execute III. Be diržo laikykis šio sąrašo.', 'With Coward\'s Legacy, put Execute III in the traps instead of Rearm II. Without the belt, follow this list.'),
    },
  ],
};
