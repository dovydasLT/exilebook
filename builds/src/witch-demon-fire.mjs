// Witch: Fireball and Flameblast in uncapped Demon Form, Infernalist. Reverie keeps the form alive, Ashcaller boosts the fire spells.
// Authoring file – `node tools/make-build.mjs` turns it into builds/witch-demon-fire.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
// `item` is the game item class (and armour kind) whose picture and base the app shows for the row.
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const WEAPON = T('Lazdelė ir focus', 'Wand and focus');
const RINGS = T('Žiedai', 'Rings');
const BOOTS = T('Batai', 'Boots');
const BODY = T('Šarvai', 'Body armour');

export default {
  id: 'witch-demon-fire',
  name: 'Fire Demon Fireball – Infernalist',
  class: 'Witch',
  ascendancy: 'Infernalist',
  checkedOn: '2026-12-20',
  revision: 1,
  style: 'boss',
  ratings: { boss: 5, clear: 5, safety: 3, ease: 2, budget: 3 },
  bossNote: T(
    "FunkehChicken įraše du žemėlapių bosai su 200% Delirium miršta maždaug per 4–5 sekundes, vienas iš jų – su pigesne įranga (laiką skaičiavau iš vaizdo). Bosus jis muša su Fireball, ne Flameblast. Pinnacle boso kovos su šia ugnies versija neradau, tad ten ji neįrodyta.",
    "In FunkehChicken's video two map bosses with 200% Delirium die in roughly 4–5 seconds each, one of them on his cheaper gear (I timed it from the footage). He uses Fireball on bosses, not Flameblast. I found no pinnacle boss fight with this fire version, so that part is unproven.",
  ),
  summary: T(
    "Virsti demonu ir juo lieki: kuo ilgiau, tuo didesnė žala, be jokios ribos. Flameblast valo ekraną, Fireball naikina bosus. Tikroji jėga ateina po kampanijos, kai apsivelki Reverie.",
    "You turn into a demon and stay one: the longer it lasts, the more damage you deal, with no limit. Flameblast clears the screen, Fireball kills bosses. The real power comes after the campaign, once you wear Reverie.",
  ),
  playstyle: [
    T("Kampanija: Contagion ir Essence Drain būriams, Orb of Storms, tada Ember Fusillade ir Living Bomb stipriems priešams.", "Campaign: Contagion and Essence Drain for packs, then Orb of Storms, Ember Fusillade and Living Bomb for tough enemies."),
    T("Demon Form iki Reverie junk tik sunkioms kovoms. Formoje naudok tik spells: bet kas kitas tave išmeta iš jos.", "Before Reverie use Demon Form only for hard fights. Cast only spells in it: anything else throws you out."),
    T("Žemėlapio pradžia: virsk demonu, mesk Living Bomb į būrį ir susprogdink, kad gautum pirmą Fire Infusion.", "Map start: turn into a demon, throw Living Bomb on a pack and blow it up to get your first Fire Infusion."),
    T("Būriai: Flameblast, Fireball, Flameblast, Fireball. Fireball išleidžia Infusion, todėl gali gauti naują, o ji vėl įjungia Ashcaller bonusą.", "Packs: Flameblast, Fireball, Flameblast, Fireball. Fireball spends an Infusion so you can gain a new one, and that turns the Ashcaller bonus back on."),
    T("Bosai: Frost Bomb, tada vien Fireball. Maną laikyk aukštai: nuo jos priklauso Pyromantic Pact žala.", "Bosses: Frost Bomb, then only Fireball. Keep your mana high, because Pyromantic Pact damage depends on it."),
    T("Kai gyvybė ima kristi greičiau, nei atsistato, išeik iš Demon Form ir virsk iš naujo.", "When life drops faster than it recovers, leave Demon Form and transform again."),
  ],
  weakPoints: [
    T("Iki Reverie ir trečio ascendancy tai paprastas burtininkas. Pilnam perėjimui ruoškis apie 65 lygį.", "Until Reverie and the third ascendancy this is an ordinary caster. Plan the full switch for around level 65."),
    T("Demonflame ėda gyvybę: 20 lygio gem'as ima 18,5 life per sekundę už kiekvieną. Be gero flask build'as tiesiog tave nužudo.", "Demonflame eats your life: a level 20 gem takes 18.5 life per second for each one. Without a good flask the build simply kills you."),
    T("Komentaruose žmonės rašo, kad prie 110–180 Demonflame forma nutrūksta. Dažniausiai trūksta flask atstatymo.", "People in the comments say the form drops at 110–180 Demonflame. Usually their flask recovery is too low."),
    T("Jei nesurenki Fire Infusion, Ashcaller bonusas dingsta ir žala krenta.", "If you stop collecting Fire Infusions, the Ashcaller bonus is gone and damage falls."),
    T("Su Reverie negali gerti life flask rankomis.", "With Reverie you cannot drink a life flask by hand."),
    T("Nerf rizika: Ignatius mini, kad ankstesniuose sezonuose GGG silpnino panašius build'us, o MaxDPS duomenimis, nuo 1.0.0c Pyromantic Pact nebekrenta ant Prospero's Coins. Pats ascendancy taškas nepakeistas.", "Nerf risk: Ignatius says GGG weakened similar builds in past seasons, and according to MaxDPS Pyromantic Pact no longer appears on Prospero's Coins since 1.0.0c. The ascendancy point itself was not changed."),
  ],
  credits: [
    { who: 'FunkehChicken', what: T("ugnies versija: gem'ai, įranga, medis, rotacija", 'the fire version: gems, gear, tree, rotation'), url: 'https://mobalytics.gg/poe-2/builds/demon-flameblast-fireball-uncapped-demon-form-infernalist' },
    { who: 'FunkehChicken (YouTube)', what: T('bosų įrašas ir paaiškinimas, kodėl jiems Fireball', 'boss footage and why Fireball is the boss skill'), url: 'https://www.youtube.com/watch?v=G4tWKiJEJzI' },
    { who: 'FunkehChicken (Plants)', what: T('kaip ir kada pereiti prie Reverie', 'how and when to switch to Reverie'), url: 'https://mobalytics.gg/poe-2/builds/funkeh-chicken-demon-form-infernalist' },
    { who: 'DEADRABB1T', what: T("kampanijos skill'ai su Demon Form", 'campaign skills with Demon Form'), url: 'https://mobalytics.gg/poe-2/builds/edc-blackflame-infernalist-league-starter-to-endgame' },
    { who: 'Ignatius', what: T('įspėjimas dėl Pyromantic Pact', 'the warning about Pyromantic Pact'), url: 'https://www.youtube.com/watch?v=5sg3xBanwjY' },
    { who: 'PoE2DB', what: T('unikalių daiktų lygiai ir skaičiai', 'levels and numbers of the unique items'), url: 'https://poe2db.tw/us/Ashcaller' },
    { who: 'MaxDPS', what: T('1.0.0c neskelbti pakeitimai', 'unlisted changes in 1.0.0c'), url: 'https://maxdps.com/poe2/patch-notes/unlisted' },
  ],
  sourceNote: T(
    "Žemėlapių dalis – FunkehChicken, kampanijos skill'ai – DEADRABB1T, tik be jo Blackflame Covenant, kad medžio nereikėtų perdaryti. Šito sujungimo niekas nebandė. Taškų kelią apskaičiavo programa, Weapon Set taškai sudėti į vieną eilę, tekstai parašyti iš naujo.",
    "The map part comes from FunkehChicken, the campaign skills from DEADRABB1T, but without his Blackflame Covenant so you do not have to rebuild the tree. Nobody has tested this mix. This app computed the path, Weapon Set points are folded into one line, and the texts were written from scratch.",
  ),

  targets: [
    'Potent Incantation', 'Practiced Signs', 'Firestarter', 'Intense Flames', 'Explosive Impact', 'Burning Nature', 'Sigil of Fire',
    'Sacrificial Blood', 'Swift Claw', 'Piercing Claw', 'Hard to Kill', 'Hale Heart', 'Heavy Drinker',
    'Tempered Defences', 'Heavy Armour', 'Made to Last', 'Unwavering Stance', 'Hastening Barrier',
  ],
  ascendancyTargets: ['Demonic Possession', 'Pyromantic Pact', 'Mastered Darkness', 'Altered Flesh'],
  ascendancySteps: [
    { node: 'Demonic Possession', choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Duoda Demon Form: 3% daugiau spell žalos už kiekvieną Demonflame, kol kas iki 10.', 'Grants Demon Form: 3% more spell damage per Demonflame, up to 10 for now.') },
    { node: 'Pyromantic Pact', choice: '', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Kuo daugiau manos turi, tuo daugiau Fire žalos prideda Fireball. Flameblast nestiprina, nes jis channelling.', 'The more mana you have, the more fire damage Fireball gains. It does nothing for Flameblast, which is a channelling skill.') },
    { node: 'Mastered Darkness', choice: '', when: T('Bandymas po kampanijos, kai jau turi Reverie', 'Trial after the campaign, once you own Reverie'),
      why: T('Demonflame nebeturi ribos. Be Reverie šito taško neimk.', 'Demonflame has no limit any more. Do not take this point without Reverie.') },
    { node: 'Altered Flesh', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Dalis fizinės, šalčio ir žaibo žalos tampa ugnimi, tad viena atsparumo rūšis saugo nuo visko po truputį.', 'Part of the physical, cold and lightning damage you take becomes fire, so one resistance helps against all of them.') },
  ],
  attributeRule: T(
    "Intelligence imk tiek, kiek prašo gem'ai ir lazdelė. Visa kita – Strength: jos reikia šarvams, be to, ji duoda life.",
    'Take as much Intelligence as your gems and wand ask for. Everything else goes into Strength: armour needs it and it gives life.',
  ),

  rewardChoices: {
    'a2-relic-altar': 0,
    'a3-venom-draught': 2,
    'a4-tribal-medicine': 1,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 1,
    'a4-goddess-of-justice': 0,
  },
  areaNotes: {
    G1_12: T('The King in the Mists: +30 Spirit. Įsijunk Withering Presence.', 'The King in the Mists: +30 Spirit. Turn on Withering Presence.'),
    G1_14: T('14 lygis: pjauk Ember Fusillade ir Orb of Storms.', 'Level 14: cut Ember Fusillade and Orb of Storms.'),
    G2_2: T('Balbala čia duoda Barya – su ja Trial of the Sekhemas.', 'Balbala gives you the Barya here, the key to the Trial of the Sekhemas.'),
    G2_13: T('Pirmas ascendancy: Demonic Possession. Nuo čia turi Demon Form.', 'First ascendancy: Demonic Possession. You have Demon Form from here on.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo Trial of Chaos.', 'Xyclucian drops the Ultimatum for the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Įsijunk Siphon Elements.', 'Ignagduk: +30 Spirit. Turn on Siphon Elements.'),
    G3_10: T('Antras ascendancy: Pyromantic Pact.', 'Second ascendancy: Pyromantic Pact.'),
    G5_8_2: T('The Blighted: +40 Spirit. Siphon Elements keisk į Blasphemy su Enfeeble.', 'The Blighted: +40 Spirit. Swap Siphon Elements for Blasphemy with Enfeeble.'),
    G6_6_2: T('Prieš žemėlapius nusipirk Reverie: kuo mažesnis „less Life Flask Recovery", tuo geriau.', 'Buy Reverie before maps: the lower its "less Life Flask Recovery", the better.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: Contagion ir pirmos bombos', 'Act 1: Contagion and the first bombs'),
      skills: [
        S('Contagion', ['Unleash', 'Magnified Area I'], T('Mesk į silpną priešą: jam mirus liga pereina kitiems.', 'Put it on a weak enemy: when that one dies, it spreads.')),
        S('Volcano', ['Burgeon I'], T('Stipriems priešams. Reikia truputį Strength.', 'For tough enemies. Needs a little Strength.')),
        S('Essence Drain', ['Swift Affliction I', 'Chain I'], T('Po Contagion, į tą patį priešą.', 'After Contagion, on the same enemy.'), 6),
        S('Living Bomb', ['Concentrated Area'], T('Sprogsta, kai priešas gauna pakankamai žalos.', 'Explodes once the enemy takes enough damage.'), 6),
        S('Withering Presence', ['Prolonged Duration I'], T('Nuolatinis, 30 Spirit.', 'Persistent, 30 Spirit.'), 11),
      ],
      gear: [
        G(WEAPON, 'Wand,Focus', T('+ Level of all Spell Skills, more Spell Damage', '+ Level of all Spell Skills, more Spell Damage'), T('Ginklas svarbiausias. Parduotuves tikrink po kiekvieno lygio.', 'The weapon matters most. Check vendors after every level.')),
        G(T('Šarvai, šalmas', 'Body armour, helmet'), 'Body Armour:str,Helmet:str', T('Life, armour', 'Life, armour')),
        G(BOOTS, 'Boots:str', T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Prieš Act 1 galutinį bosą susirink Cold Resistance.', 'Stack Cold Resistance before the last boss of Act 1.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: ugnis ir Demon Form', 'Act 2: fire and Demon Form'),
      skills: [
        S('Ember Fusillade', ['Concentrated Area', 'Controlled Destruction'], T('Sukrauk kelias žarijas prie Orb of Storms ir paleisk.', 'Stack a few embers next to Orb of Storms, then release.')),
        S('Orb of Storms', ['Overabundance I'], T('Pirmas. Duoda Lightning Infusion.', 'Cast it first. Gives a Lightning Infusion.')),
        S('Living Bomb', ['Concentrated Area', 'Fire Attunement']),
        S('Contagion', ['Unleash', 'Magnified Area I']),
        S('Essence Drain', ['Swift Affliction I', 'Chain I']),
        S('Demon Form', [], T('Iš ascendancy. Junk bosams.', 'From your ascendancy. Use it on bosses.'), 22),
        S('Withering Presence', ['Prolonged Duration I']),
      ],
      gear: [
        G(WEAPON, 'Wand,Focus', T('+ Spell arba Fire Spell lygiai, Spell Damage', '+ Spell or Fire Spell levels, Spell Damage')),
        G(T('Pirštinės', 'Gloves'), 'Gloves', T('Candlemaker (12 lygis)', 'Candlemaker (level 12)'), T('Dvigubina Flammability. Pigios ir tinka ilgam.', 'Doubles Flammability. Cheap and useful for a long time.')),
        G(T('Šarvai, žiedai', 'Body armour, rings'), 'Body Armour:str,Ring', T('Life regeneration, atsparumai', 'Life regeneration, resistances'), T('Regeneracija ilgiau palaiko Demon Form.', 'Regeneration keeps Demon Form going longer.')),
      ],
      notes: T('Trial of the Sekhemas: Infernalist → Demonic Possession.', 'Trial of the Sekhemas: Infernalist → Demonic Possession.'),
    },
    {
      fromLevel: 31, toLevel: 51, title: T('Act 3–4: Fireball su Pyromantic Pact', 'Act 3–4: Fireball with Pyromantic Pact'),
      skills: [
        S('Fireball', ['Considered Casting', 'Controlled Destruction', 'Zenith I'], T('Pagrindinis, kai turi Pyromantic Pact. Maną laikyk virš 90%.', 'Main skill once you have Pyromantic Pact. Keep mana above 90%.')),
        S('Ember Fusillade', ['Concentrated Area', 'Controlled Destruction', 'Rapid Casting I'], T('Kol Fireball dar silpnas.', 'While Fireball is still weak.')),
        S('Living Bomb', ['Concentrated Area', 'Fire Attunement'], T('Duoda Fire Infusion, o ją Fireball paverčia ugnies žiedu.', 'Gives a Fire Infusion, which Fireball turns into a ring of fire.')),
        S('Orb of Storms', ['Overabundance I']),
        S('Frost Bomb', ['Potent Exposure'], T('Bosams: mažina jų atsparumus.', 'For bosses: lowers their resistances.')),
        S('Demon Form'),
        S('Pyromantic Pact', [], T('Iš ascendancy, Spirit nekainuoja.', 'From your ascendancy, costs no Spirit.'), 38),
        S('Mana Remnants', ['Harmonic Remnants I'], T('Vietoj Withering Presence.', 'Replaces Withering Presence.')),
        S('Siphon Elements', ['Harmonic Remnants I'], T('Po antro +30 Spirit.', 'After the second +30 Spirit.'), 40),
      ],
      gear: [
        G(T('Lazdelė', 'Wand'), 'Wand', T('Ashcaller (45 lygis)', 'Ashcaller (level 45)'), T('Po kiekvienos Fire Infusion sustiprina 2–3 ugnies burtus. Ieškok tokios, kur 3.', 'Boosts 2–3 fire spells after each Fire Infusion. Look for one with 3.')),
        G(T('Focus', 'Focus'), 'Focus', T('Spell lygiai, Spell Damage', 'Spell levels, Spell Damage')),
        G(RINGS, 'Ring', T('Maksimali mana, atsparumai, Cast Speed', 'Maximum mana, resistances, Cast Speed')),
        G(BODY, 'Body Armour:str', T('Life, life regeneration, atsparumai', 'Life, life regeneration, resistances')),
      ],
      notes: T('Trial of Chaos: Pyromantic Pact. Jei ima trūkti manos, tašką gali susigrąžinti pas Hooded One.', 'Trial of Chaos: Pyromantic Pact. If you run dry, the Hooded One can refund the point.'),
    },
    {
      fromLevel: 52, toLevel: 64, title: T('Act 5–6: Flameblast ir ruošimasis', 'Act 5–6: Flameblast and getting ready'),
      skills: [
        S('Fireball', ['Considered Casting', 'Controlled Destruction', 'Zenith II'], T('Bosams ir Infusion išleidimui.', 'For bosses and for spending Infusions.')),
        S('Flameblast', ['Magnified Area II', 'Zenith II', 'Rapid Casting II'], T('Būriams. Palaikyk kelias stadijas ir paleisk.', 'For packs. Hold it for a few stages and let go.')),
        S('Living Bomb', ['Concentrated Area', 'Fire Attunement']),
        S('Frost Bomb', ['Potent Exposure', 'Cooldown Recovery II']),
        S('Demon Form'),
        S('Pyromantic Pact'),
        S('Mana Remnants', ['Harmonic Remnants II', 'Abundant Remnants II']),
        S('Blasphemy', ['Ritualistic Curse'], T('Viduje – Enfeeble: priešai aplink tave silpniau muša.', 'Put Enfeeble inside: enemies around you hit weaker.'), 58),
      ],
      gear: [
        G(T('Lazdelė', 'Wand'), 'Wand', T('Ashcaller', 'Ashcaller')),
        G(T('Skeptras', 'Sceptre'), 'Sceptre', T('Sacred Flame (55 lygis)', 'Sacred Flame (level 55)'), T('Vietoj focus: Fire žala ir Spirit.', 'Replaces the focus: fire damage and Spirit.')),
        G(T('Diržas', 'Belt'), 'Belt', T('Rawhide Belt su Flask Life Recovery rate', 'Rawhide Belt with Flask Life Recovery rate'), T('Būtinas prieš Mastered Darkness.', 'You need it before Mastered Darkness.')),
        G(T('Šalmas, batai', 'Helmet, boots'), 'Helmet:str,Boots:str', T('Armour, atsparumai, Movement Speed', 'Armour, resistances, Movement Speed')),
      ],
      notes: T('Susirink prieš perėjimą: Reverie, Ultimate Life Flask su kuo didesniu Life Recovered, Rawhide Belt ir 50–75 tūkst. aukso.', 'Collect before the switch: Reverie, an Ultimate Life Flask with high Life Recovered, a Rawhide Belt and 50–75k gold.'),
    },
    {
      fromLevel: 65, toLevel: 84, title: T('Žemėlapiai: Reverie, jokios ribos', 'Maps: Reverie, no more limit'),
      skills: [
        S('Demon Form', ['Second Wind II'], T('Dabar laikyk visą žemėlapį.', 'Now you keep it up for the whole map.')),
        S('Fireball', ['Considered Casting', 'Controlled Destruction', 'Zenith II', 'Efficiency II'], T('Efficiency II palik: daugiau likusios manos reiškia didesnę Pyromantic Pact žalą.', 'Keep Efficiency II: more mana left means more Pyromantic Pact damage.')),
        S('Flameblast', ['Magnified Area II', 'Overchannel', 'Zenith II', 'Rapid Casting II'], T('Overchannel bonusą gauna ir kitas Fireball.', 'The next Fireball also gets the Overchannel bonus.')),
        S('Living Bomb', ['Spell Cascade', 'Efficiency II'], T('Kartą žemėlapio pradžioje ir kai baigiasi Infusions.', 'Once at the start of a map and whenever Infusions run out.')),
        S('Spirit of Ngamahu', ['Controlled Destruction', 'Concentrated Area'], T('Duoda Ashcaller. Veikia pats.', 'Granted by Ashcaller. Works on its own.')),
        S('Frost Bomb', ['Potent Exposure', 'Cooldown Recovery II', 'Magnified Area II']),
        S('Pyromantic Pact'),
        S('Mana Remnants', ['Harmonic Remnants II', 'Abundant Remnants II']),
        S('Blasphemy', ['Ritualistic Curse', 'Magnified Area II'], T('Viduje – Enfeeble.', 'Enfeeble goes inside.')),
        S('Rite of Restoration', ['Magnified Area II', 'Prolonged Duration II'], T('Duoda Reverie. Padėk prieš bosą ir stovėk viduje.', 'Granted by Reverie. Place it before a boss and stand in it.')),
      ],
      gear: [
        G(T('Lazdelė', 'Wand'), 'Wand', T('Ashcaller: 3 burtai, kuo arčiau 25%', 'Ashcaller: 3 spells, as close to 25% as you can')),
        G(BODY, 'Body Armour:str_int', T('Reverie (28 lygis), 60–65% less', 'Reverie (level 28), 60–65% less'), T("Life flask veikia nuolat. Tai viso build'o variklis.", 'Your life flask works all the time. This is the engine of the build.')),
        G(T('Diržas ir flask', 'Belt and flask'), 'Belt', T('Rawhide Belt su ~40% Flask Life Recovery rate; Ultimate Life Flask su 20% quality', 'Rawhide Belt with ~40% Flask Life Recovery rate; Ultimate Life Flask with 20% quality')),
        G(T('Amuletas', 'Amulet'), 'Amulet', T('35+ Spirit, mana, Cast Speed', '35+ Spirit, mana, Cast Speed'), T('Anoint: Spring Well. Dalis flask gydymo grįžta kaip mana.', 'Anoint: Spring Well. Part of the flask healing comes back as mana.')),
        G(T('Skeptras, pirštinės', 'Sceptre, gloves'), 'Sceptre,Gloves', T('Sacred Flame, Candlemaker', 'Sacred Flame, Candlemaker')),
        G(T('Šalmas, batai', 'Helmet, boots'), 'Helmet:str,Boots:str', T('Daug armour, 75% atsparumai', 'High armour, 75% resistances')),
      ],
      notes: T('Pasitikrink prieš Mastered Darkness: 20 lygio Demon Form kas sekundę ima 18,5 life už Demonflame. 2000 life per sekundę iš flask išlaiko apie 108 Demonflame, o tai jau 324% daugiau spell žalos.', 'Check before Mastered Darkness: a level 20 Demon Form takes 18.5 life per second per Demonflame. 2000 life per second from your flask holds about 108 of them, which is already 324% more spell damage.'),
    },
    {
      fromLevel: 85, toLevel: 100, title: T('Vėlyvi žemėlapiai: bombos pačios', 'Late maps: automatic bombs'),
      skills: [
        S('Demon Form', ['Second Wind II'], T('Autorius palaiko 150–200 Demonflame.', 'The author keeps 150–200 Demonflame.')),
        S('Fireball', ['Considered Casting', 'Controlled Destruction', 'Zenith II', 'Efficiency II', "Sione's Temper"], T("Sione's Temper kartais paleidžia 8 papildomus ugnies kamuolius ratu.", "Sione's Temper sometimes adds 8 extra fireballs in a circle.")),
        S('Flameblast', ['Magnified Area II', 'Overchannel', 'Zenith II', 'Rapid Casting II', 'Burgeon II']),
        S('Cast on Elemental Ailment', ['Spell Cascade', 'Efficiency II', 'Zenith II'], T("Viduje – Living Bomb, support'ai veikia ją. 100 Spirit. Duoda Fire Infusions be papildomo mygtuko.", 'Put Living Bomb inside; the supports act on it. 100 Spirit. Gives Fire Infusions without an extra button.')),
        S('Living Bomb', ['Spell Cascade', 'Efficiency II', 'Harmonic Remnants II', 'Abundant Remnants II'], T('Rankomis – tik pradžiai.', 'By hand only to get started.')),
        S('Spirit of Ngamahu', ['Controlled Destruction', 'Concentrated Area', 'Rapid Casting II', 'Zenith I']),
        S('Frost Bomb', ['Potent Exposure', 'Cooldown Recovery II', 'Magnified Area II', 'Prolonged Duration II', 'Efficiency II']),
        S('Pyromantic Pact'),
        S('Mana Remnants', ['Harmonic Remnants II', 'Abundant Remnants II']),
        S('Blasphemy', ['Ritualistic Curse', 'Magnified Area II'], T('Viduje – Enfeeble. 20% quality sumažina Spirit kainą.', 'Enfeeble goes inside. 20% quality lowers the Spirit cost.')),
        S('Rite of Restoration', ['Magnified Area II', 'Prolonged Duration II', 'Rapid Casting I']),
      ],
      gear: [
        G(T('Lazdelė, skeptras', 'Wand, sceptre'), 'Wand,Sceptre', T('Ashcaller ir Sacred Flame, geresni skaičiai', 'Ashcaller and Sacred Flame with better rolls')),
        G(T('Šalmas', 'Helmet'), 'Helmet:str', T('1500+ armour', '1500+ armour'), T('Brangus vėlesnis patobulinimas: augment, kuris armour paverčia mana.', 'A costly later upgrade: an augment that turns armour into mana.')),
        G(T('Žiedai, amuletas', 'Rings, amulet'), 'Ring,Amulet', T('Mana, Cast Speed, Spirit, atsparumai', 'Mana, Cast Speed, Spirit, resistances'), T('Mana didina Fireball žalą bosams.', 'Mana raises Fireball damage on bosses.')),
        G(T('Jewel', 'Jewels'), '', T('Damage taken from Mana before Life', 'Damage taken from Mana before Life')),
      ],
      notes: T('Spirit: Cast on Elemental Ailment 100, Blasphemy apie 60, Mana Remnants 30 – iš viso apie 190. Jei trūksta, pirma atsisakyk Blasphemy. Mano skaičiavimu, su šiais daiktais ir 6000 manos Fireball vienam priešui daro apie 1,2–1,8 karto daugiau žalos nei Flameblast, o su 12 000 – iki 3 kartų, nes Pyromantic Pact stiprina tik jį.', 'Spirit: Cast on Elemental Ailment 100, Blasphemy about 60, Mana Remnants 30, so about 190 in total. If you are short, drop Blasphemy first. By my count, with these items and 6000 mana Fireball does about 1.2–1.8 times the damage of Flameblast to one target, and up to 3 times with 12,000, because only Fireball gets Pyromantic Pact.'),
    },
  ],
};
