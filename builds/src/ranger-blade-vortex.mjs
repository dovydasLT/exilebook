// Ranger: poison with daggers – Viper Strike in the campaign, Blade Vortex in maps, Pathfinder.
// Authoring file – `node tools/make-build.mjs` turns it into builds/ranger-blade-vortex.json.

const T = (lt, en) => ({ lt, en });
const S = (gem, supports = [], note = '', fromLevel) => ({ gem, supports, note, ...(fromLevel ? { fromLevel } : {}) });
const G = (slot, item, want, note = '') => ({ slot, want, note, ...(item ? { item } : {}) });

const DAGGERS = T('Durklai', 'Daggers');
const GLOVES = T('Pirštinės', 'Gloves');
const RINGS = T('Žiedai', 'Rings');
const BOOTS = T('Batai', 'Boots');
const AMULET = T('Amuletas', 'Amulet');
const ARMOUR = T('Šarvai, šalmas', 'Body armour, helmet');

export default {
  id: 'ranger-blade-vortex',
  name: 'Poison Blade Vortex – Pathfinder',
  class: 'Ranger',
  ascendancy: 'Pathfinder',
  checkedOn: '2026-12-20',
  revision: 2,
  style: 'clear',
  ratings: { boss: 4, clear: 5, safety: 3, ease: 2, budget: 3 },
  bossNote: T(
    'Viper\'s Bite paverčia visus boso nuodus į Necrotic Poison, kuris kaupiasi be limito, o aplink tave besisukantys ašmenys vis prideda naujų. Kuo ilgiau stovi šalia, tuo greičiau krenta gyvybė. Ky sako, kad single target – stiprioji šio build\'o pusė, bet tikslaus boso laiko nei jis, nei kiti gidai neduoda.',
    'Viper\'s Bite turns all poison on the boss into Necrotic Poison, which stacks without a limit, while the blades spinning around you keep adding more. The longer you stay close, the faster the life drops. Ky calls single target the strong side of this build, but neither he nor other guides give a measured boss time.',
  ),
  summary: T(
    'Bėgi per žemėlapį, o aplink tave sukasi iki 50 nuodingų ašmenų. Kampanijoje tai dar kitas build\'as: du durklai, Viper Strike ir Stealth. Į Blade Vortex pereini tik žemėlapiuose, kai surenki daiktus.',
    'You run through the map with up to 50 poisonous blades spinning around you. In the campaign it is a different build: two daggers, Viper Strike and Stealth. You only switch to Blade Vortex in maps, once you have the gear.',
  ),
  playstyle: [
    T('Iki 30 lygio, būriai: Viper Strike, tada Pestilent Volley – nuodai persimeta visiems šalia.', 'Until level 30, packs: Viper Strike, then Pestilent Volley, which spreads the poison to everyone nearby.'),
    T('Iki 30 lygio, bosai: Shroud → du kartus Ethereal Knives iš Stealth → Viper Strike be sustojimo.', 'Until level 30, bosses: Shroud → Ethereal Knives twice from Stealth → Viper Strike without stopping.'),
    T('Nuo 31 lygio, bosai: tas pats, o kai nuodų pilna – Viper\'s Bite. Tada vėl Viper Strike.', 'From level 31, bosses: the same, and when the poison is full use Viper\'s Bite. Then back to Viper Strike.'),
    T('Žemėlapiai, būriai: Ravenous Swarm ir Repulsion patys uždeda nuodus ir Impale, tu trumpai palaikai Blade Vortex ir bėgi toliau.', 'Maps, packs: Ravenous Swarm and Repulsion apply poison and Impales on their own, you hold Blade Vortex for a moment and run on.'),
    T('Žemėlapiai, bosai: prieik su besisukančiais ašmenimis (pirmus nuodus uždeda jie ir Ravenous Swarm) ir spausk Viper\'s Bite. Kai ašmenys baigiasi, palaikyk Blade Vortex ir ištrauk naujus.', 'Maps, bosses: walk up with the blades spinning (they and Ravenous Swarm apply the first poison) and press Viper\'s Bite. When the blades run out, hold Blade Vortex and pull new ones.'),
  ],
  weakPoints: [
    T('Daug mygtukų. Keli žaidėjai Ky gido komentaruose kampaniją vadina nerangia.', 'Many buttons. Several players in the comments of Ky\'s guide call the campaign clumsy.'),
    T('Iki 31 lygio nešok su Shroud tiesiai į būrį: Stealth iškart dingsta. Tai sutvarko support\'as Beguiling Shades.', 'Until level 31 do not Shroud straight into a pack: Stealth breaks at once. The Beguiling Shades support fixes that.'),
    T('Pereiti prie Blade Vortex per anksti – didžiausia klaida. Pirma susirink viską, kas surašyta 65–79 lygių etape.', 'Switching to Blade Vortex too early is the biggest mistake. First collect everything listed in the level 65–79 stage.'),
    T('Nuodus stiprina tik fizinė ir chaos žala. Ugnis, šaltis ir žaibas ant durklų nieko neduoda.', 'Only physical and chaos damage make poison stronger. Fire, cold and lightning on daggers do nothing.'),
    T('1.0.0c susilpnino pagalbininkus: Ravenous Swarm nebesikaupia vienas ant kito, Shroud nebeatsistato nuo nužudymų.', '1.0.0c weakened two helpers: Ravenous Swarms no longer stack on each other, and Shroud no longer resets on kills.'),
    T('Viper\'s Bite pats nenuodija: jis tik paverčia jau esamus nuodus. Jei Blade Vortex lieka be ašmenų, pirmą dozę turi duoti Ravenous Swarm arba vienas Viper Strike. Be Ravenous Swarm apsieina tik brangus jewel Pale Sovereign\'s Demand.', 'Viper\'s Bite does not poison by itself: it only converts poison that is already there. If Blade Vortex runs out of blades, Ravenous Swarm or one Viper Strike has to apply the first dose. Only the expensive Pale Sovereign\'s Demand jewel lets you drop Ravenous Swarm.'),
  ],
  credits: [
    { who: 'Ky', what: T('visas build\'as: kampanija, perėjimas prie Blade Vortex, gem\'ai, pasyvai', 'the whole build: campaign, the switch to Blade Vortex, gems, passives'), url: 'https://mobalytics.gg/poe-2/builds/acidic-concoction-pathfinder' },
    { who: 'Ky (YouTube)', what: T('Blade Vortex gidas ir žemėlapio įrašas', 'Blade Vortex guide and map footage'), url: 'https://www.youtube.com/watch?v=p9WM7maHHlo' },
    { who: 'KamiLabs', what: T('bosų rotacija kampanijoje, silpnosios vietos', 'boss rotation in the campaign, weak points'), url: 'https://kami-labs.fr/en/path-of-exile-2/builds-path-of-exile-2/build-rodeuse-acidic-concoction-viper-strike-saison-1-0/' },
    { who: 'poecaddy', what: T('1.0.0c pakeitimai: Shroud ir Ravenous Swarm', '1.0.0c changes: Shroud and Ravenous Swarm'), url: 'https://poecaddy.com/patch-notes/1-0-0c' },
  ],
  sourceNote: T(
    'Pagrindas – Ky gidas. Skirtumas: jis pirma ima Brew Concoction (Acidic Concoction), vėliau jį meta. Pagal gem\'ų aprašymus Viper\'s Bite nuo 31 lygio nuodus paverčia lygiai taip pat, todėl čia iškart imamas Overwhelming Toxicity ir nieko nereikia keisti. Gruodžio 20 d. Ky gide atsirado „BV Step 3" su jewel Pale Sovereign\'s Demand ir batais su Decompose – čia jo nėra, nes jis pats jį vadina nebaigtu. Žaidime build\'as neišbandytas, Weapon Set taškai sudėti į vieną eilę.',
    'Based on Ky\'s guide. One difference: he takes Brew Concoction (Acidic Concoction) and drops it later. By the gem texts Viper\'s Bite converts poison in exactly the same way from level 31, so here you take Overwhelming Toxicity right away and refund nothing. On 20 December Ky added a "BV Step 3" with the Pale Sovereign\'s Demand jewel and Decompose boots; it is left out here because he still calls it work in progress. The build has not been tested in game, and Weapon Set points are folded into one line.',
  ),

  targets: [
    'Honed Instincts', 'Vile Wounds', 'Lasting Toxins', 'Stacking Toxins', 'Crippling Toxins', 'Maiming Strike',
    'Autumn Forest', "Viridi's Boon", 'Spring Forest', 'Imbibed Power', 'Low Tolerance', 'Honed Blade', 'Infused Edge',
    'Shuriken', 'Building Toxins', 'Escalating Toxins', 'Pure Chaos', 'Wither Away', "Torturer's Thrill",
    'Stylebender', 'Necrosectomy', 'Festering Wounds', 'Escape Velocity', 'Falcon Technique',
  ],
  ascendancyTargets: ['Overwhelming Toxicity', 'Enduring Elixirs', 'Relentless Pursuit', 'Running Assault'],
  ascendancySteps: [
    { node: 'Overwhelming Toxicity', choice: '', when: T('Trial of the Sekhemas, Act 2', 'Trial of the Sekhemas, Act 2'),
      why: T('Priešas gali turėti dvigubai daugiau tavo nuodų. Jie trumpesni, bet juos atnaujini paversdamas į Necrotic Poison.', 'An enemy can carry twice as many of your poisons. They are shorter, but converting them to Necrotic Poison refreshes them.') },
    { node: 'Enduring Elixirs', choice: '', when: T('Trial of Chaos, Act 3', 'Trial of Chaos, Act 3'),
      why: T('Life Flask gydo toliau net esant pilnoms gyvybėms. Ky dėl to ir giria šio build\'o gijimą.', 'Your Life Flask keeps healing even at full life. This is why Ky praises the recovery of this build.') },
    { node: 'Relentless Pursuit', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Niekas tavęs nebesulėtina.', 'Nothing slows you down any more.') },
    { node: 'Running Assault', choice: '', when: T('Bandymas po kampanijos', 'Trial after the campaign'),
      why: T('Laikydamas Blade Vortex juda greičiau, o sprint\'o metu tavęs neapsvaigina.', 'You move faster while holding Blade Vortex and cannot be Heavy Stunned while sprinting.') },
  ],
  attributeRule: T(
    'Attribute taškuose imk Dexterity, o kai durklai ar gem\'ai prašo Intelligence – ją. Strength – tik support\'ams.',
    'Take Dexterity on attribute points, and Intelligence when daggers or gems ask for it. Strength only for supports.',
  ),

  rewardChoices: {
    'a2-relic-altar': 0,
    'a3-venom-draught': 0,
    'a4-tribal-medicine': 0,
    'a4-tawhoa': 1,
    'a4-tasalio': 1,
    'a4-ngamahu': 1,
    'a4-goddess-of-justice': 0,
  },
  areaNotes: {
    G1_2: T('Ranger pradeda su lanku. Pirmą durklą ieškok pas prekeivį ar ant žemės, iki tol šauk Poisonburst Arrow.', 'The Ranger starts with a bow. Look for a first dagger at the vendor or on the ground, and shoot Poisonburst Arrow until then.'),
    G1_12: T('The King in the Mists: +30 Spirit. Įsijunk Withering Presence.', 'The King in the Mists: +30 Spirit. Turn on Withering Presence.'),
    G2_2: T('Balbala duoda Barya – su ja Trial of the Sekhemas. Rinkis Pathfinder.', 'Balbala gives a Barya for the Trial of the Sekhemas. Choose Pathfinder.'),
    G2_13: T('Pirmas ascendancy: Overwhelming Toxicity.', 'First ascendancy: Overwhelming Toxicity.'),
    G3_5: T('Xyclucian duoda Ultimatum – su juo Trial of Chaos.', 'Xyclucian gives an Ultimatum for the Trial of Chaos.'),
    G3_7: T('Ignagduk: +30 Spirit. Įsijunk Herald of Plague.', 'Ignagduk: +30 Spirit. Turn on Herald of Plague.'),
    G3_10: T('Antras ascendancy: Enduring Elixirs.', 'Second ascendancy: Enduring Elixirs.'),
    G5_8_2: T('The Blighted: +40 Spirit. Įsijunk Jagged Edge.', 'The Blighted: +40 Spirit. Turn on Jagged Edge.'),
  },

  stages: [
    {
      fromLevel: 1, toLevel: 13, title: T('Act 1: du durklai ir nuodai', 'Act 1: two daggers and poison'),
      skills: [
        S('Viper Strike', ['Escalating Poison', 'Brutality I'], T('Pagrindinis skill\'as visai kampanijai.', 'Your main skill for the whole campaign.')),
        S('Ethereal Knives', ['Brutality I'], T('Mesk iš Stealth: uždeda Impale ir tavęs neišduoda.', 'Throw from Stealth: it applies Impales without giving you away.')),
        S('Shroud', ['Second Wind I'], T('Judėjimas ir Stealth. Dash\'ink šalia būrio, ne į jį.', 'Movement and Stealth. Dash next to the pack, not into it.')),
        S('Pestilent Volley', ['Chaos Attunement'], T('Į nuodingą priešą: išplatina nuodus.', 'Into a poisoned enemy: spreads the poison.'), 6),
        S('Withering Presence', ['Prolonged Duration I'], T('Po Freythorn.', 'After Freythorn.'), 11),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Du durklai, kuo didesnė fizinė žala', 'Two daggers, as much physical damage as you can get'), T('Antrą dėkis vos radęs.', 'Equip a second one as soon as you find it.')),
        G(RINGS, 'Ring', T('Pridėtinė fizinė žala atakoms', 'Added physical damage to attacks'), T('Iron Ring tinka puikiai.', 'An Iron Ring is perfect.')),
        G(BOOTS, 'Boots:dex', T('Movement Speed', 'Movement Speed')),
      ],
      notes: T('Per daug mygtukų? Iki 30 lygio gali žaisti su lanku ir Poisonburst Arrow – Ky tai siūlo kaip paprastesnį kelią.', 'Too many buttons? Until level 30 you can use a bow and Poisonburst Arrow instead. Ky suggests it as the simpler way.'),
    },
    {
      fromLevel: 14, toLevel: 30, title: T('Act 2: dvigubai daugiau nuodų', 'Act 2: twice the poison'),
      skills: [
        S('Viper Strike', ['Escalating Poison', 'Brutality I', 'Deadly Poison I'], T('Smogk, kol nuodų pilna.', 'Hit until the poison is full.')),
        S('Pestilent Volley', ['Chaos Attunement', 'Deadly Poison I'], T('Būriams, po Viper Strike.', 'For packs, after Viper Strike.')),
        S('Ethereal Knives', ['Brutality I', 'Ricochet I'], T('Bosams, du kartus iš Stealth.', 'For bosses, twice from Stealth.')),
        S('Whispers of the Damned', [], T('Prieš bosą ar didelį būrį. Stealth nenutraukia.', 'Before a boss or a big pack. Does not break Stealth.')),
        S('Shroud', ['Second Wind I'], ''),
        S('Withering Presence', ['Prolonged Duration I'], ''),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Fizinė žala', 'Physical damage'), T('Naują porą ieškok kas kelis lygius.', 'Look for a new pair every few levels.')),
        G(RINGS, 'Ring', T('Fizinė žala, atsparumai', 'Physical damage, resistances')),
        G(ARMOUR, 'Body Armour:dex,Helmet:dex', T('Life ir atsparumai', 'Life and resistances')),
      ],
      notes: T('Overwhelming Toxicity padvigubina nuodų kiekį, bet trumpina jų laiką, todėl bosui muški be pertraukų.', 'Overwhelming Toxicity doubles the number of poisons but shortens them, so keep hitting the boss without breaks.'),
    },
    {
      fromLevel: 31, toLevel: 64, title: T('Act 3–6: Viper\'s Bite', 'Act 3–6: Viper\'s Bite'),
      skills: [
        S('Viper Strike', ['Escalating Poison', 'Deadly Poison II', 'Chaos Attunement', 'Magnified Area II'], T('Sukauna nuodus.', 'Builds the poison.')),
        S("Viper's Bite", ['Deadly Poison II', 'Rapid Attacks II', 'Impale'], T('Kai nuodų pilna: paverčia juos Necrotic Poison ir iškviečia gyvatę.', 'When the poison is full: turns it into Necrotic Poison and calls the serpent.')),
        S('Ethereal Knives', ['Brutality II', 'Ricochet I', 'Deliberation'], T('Bosams, iš Stealth.', 'For bosses, from Stealth.')),
        S('Shroud', ['Beguiling Shades', 'Second Wind I'], T('Beguiling Shades – pirmas support\'as, kurį pasiimk Act 3.', 'Beguiling Shades is the first support to take in Act 3.')),
        S('Whispers of the Damned', ['Echoing Cry'], ''),
        S('Herald of Plague', [], T('Nužudyto priešo nuodai peršoka kitam. 30 Spirit.', 'Poison from a killed enemy jumps to another. 30 Spirit.')),
        S('Pestilent Volley', ['Chaos Attunement', 'Deadly Poison I'], T('Dideliems būriams.', 'For big packs.')),
        S('Withering Presence', ['Prolonged Duration I'], T('30 Spirit.', '30 Spirit.')),
        S('Jagged Edge', [], T('Po The Blighted (Act 5, +40 Spirit). Ištraukti Impale prideda fizinės žalos tavo smūgiams. 30 Spirit.', 'After The Blighted (Act 5, +40 Spirit). Extracted Impales add physical damage to your melee hits. 30 Spirit.'), 58),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Fizinė žala, Attack Speed', 'Physical damage, Attack Speed')),
        G(GLOVES, 'Gloves:dex', T('Fizinė žala atakoms, Life', 'Physical damage to attacks, life')),
        G(AMULET, 'Amulet', T('+ melee skill lygiai arba Life', '+ melee skill levels or life')),
        G(ARMOUR, 'Body Armour:dex,Helmet:dex', T('Evasion, Life, artėk prie 75% atsparumų', 'Evasion, life, get close to 75% resistances')),
      ],
      notes: T('Life ir Mana Flask atnaujink laiku: pasyvai Autumn Forest ir Spring Forest juos užpildo patys.', 'Keep your Life and Mana Flasks up to date: Autumn Forest and Spring Forest on the tree refill them for you.'),
    },
    {
      fromLevel: 65, toLevel: 79, title: T('Žemėlapiai: perėjimas prie Blade Vortex', 'Maps: the switch to Blade Vortex'),
      skills: [
        S('Blade Vortex', ['Excision', 'Durability II', 'Deadly Poison II', 'Brutality II'], T('1 set. Ištraukia Impale ir paverčia juos ašmenimis. Ašmenys iš nuodingų priešų patys nuodija su 500% more Magnitude.', 'Set 1. Pulls Impales out and turns them into blades. Blades from poisoned enemies poison on their own with 500% more Magnitude.')),
        S("Viper's Bite", ['Deadly Poison II', 'Rapid Attacks II', 'Impale', 'Close Combat II'], T('2 set. Bosams ir judėjimui tarp būrių.', 'Set 2. For bosses and for moving between packs.')),
        S('Ravenous Swarm', [], T('Pati nuodija. Ky įdeda Impale, Escalating Poison ir Corrosion: pagal duomenis jie netinka pačiam buff\'ui, jie skirti spiečiaus atakoms. 30 Spirit.', 'Poisons by itself. Ky sockets Impale, Escalating Poison and Corrosion: by the data they do not fit the buff, they are meant for the attacks of the swarm. 30 Spirit.')),
        S('Herald of Plague', [], T('30 Spirit.', '30 Spirit.')),
        S('Verisium Manifestations', ['Last Gasp'], T('Iš Runic Ward kviečia padėjėjus. Ky dar įdeda Impale ir Rapid Attacks II – jie veikia padėjėjų atakas. 30 Spirit.', 'Summons helpers from Runic Ward. Ky also sockets Impale and Rapid Attacks II, which work on the helpers\' attacks. 30 Spirit.')),
        S('Whispers of the Damned', ['Echoing Cry', 'Raging Cry', 'Mobility'], T('Tik dideliems būriams.', 'Only for big packs.')),
        S('Shroud', ['Beguiling Shades', 'Second Wind I', 'Cooldown Recovery II'], T('Judėjimas.', 'Movement.')),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Dvi Cinquedea po 170–180 fizinio DPS', 'Two Cinquedea with 170–180 physical DPS each'), T('Ant jų arba pirštinių reikia Life gained on Hit: ašmenys pataiko labai dažnai.', 'You need Life gained on Hit on them or on your gloves: the blades hit very often.')),
        G(ARMOUR, 'Body Armour:dex/int,Helmet:dex/int', T('Runeforge: iš viso apie 600 Runic Ward', 'Runeforge: about 600 Runic Ward in total'), T('Runeforge daromas prie Verisium Anvil savo hideout\'e.', 'You runeforge at the Verisium Anvil in your hideout.')),
        G(GLOVES, 'Gloves:dex/int', T('Life gained on Hit, fizinė žala, Life', 'Life gained on Hit, physical damage, life')),
        G(T('Diržas', 'Belt'), 'Belt', T('Shavronne\'s Satchel', 'Shavronne\'s Satchel'), T('Ky jį nešioja iškart po kampanijos.', 'Ky wears it right after the campaign.')),
      ],
      notes: T('Kol neturi bent 4 lizdų 20% quality Blade Vortex, dviejų gerų durklų ir Runic Ward, lik prie ankstesnio etapo skill\'ų – jie žemėlapius irgi valo.', 'Until you have a 20% quality Blade Vortex with at least 4 sockets, two good daggers and Runic Ward, stay with the skills of the previous stage. They clear maps too.'),
    },
    {
      fromLevel: 80, toLevel: 100, title: T('Žemėlapiai: pilnas sūkurys', 'Maps: the full vortex'),
      skills: [
        S('Blade Vortex', ['Excision', 'Durability II', 'Deadly Poison II', 'Brutality II', 'Chaos Attunement'], T('1 set. Vėliau vietoj Chaos Attunement dėk brangų Tacati\'s Ire, jei turi Rage iš Viper\'s Bite.', 'Set 1. Later swap Chaos Attunement for the expensive Tacati\'s Ire, if Viper\'s Bite keeps your Rage up.')),
        S("Viper's Bite", ['Deadly Poison II', 'Rage III', 'Rapid Attacks II', 'Impale', 'Close Combat II'], T('2 set. Prie boso spausk be sustojimo.', 'Set 2. Press it non-stop on a boss.')),
        S('Blasphemy', ['Magnified Area II'], T('Įdėk į jį Repulsion (pirk, nes pats jo neišpjausi): sprogimai su Impale support\'u patys paruošia ašmenis. 60 Spirit.', 'Socket Repulsion into it (buy it, you cannot cut it): with the Impale support its explosions prepare blades for you. 60 Spirit.')),
        S('Ravenous Swarm', [], T('Su Impale, Escalating Poison ir Corrosion, kaip anksčiau. 30 Spirit.', 'With Impale, Escalating Poison and Corrosion as before. 30 Spirit.')),
        S('Verisium Manifestations', ['Last Gasp'], T('30 Spirit. Impale – taip pat čia.', '30 Spirit. Impale goes here too.')),
        S('Whispers of the Damned', ['Echoing Cry', 'Raging Cry', 'Mobility', 'Magnified Area II'], ''),
        S('Shroud', ['Beguiling Shades', 'Second Wind I', 'Cooldown Recovery II'], ''),
      ],
      gear: [
        G(DAGGERS, 'Dagger', T('Fizinė žala, Attack Speed, Life gained on Hit', 'Physical damage, Attack Speed, Life gained on Hit')),
        G(AMULET, 'Amulet', T('Defiance of Destiny arba geltonas su Spirit', 'Defiance of Destiny, or a rare one with Spirit')),
        G(ARMOUR, 'Body Armour:dex/int,Helmet:dex/int', T('Runic Ward, Evasion ir Energy Shield, 75% atsparumai', 'Runic Ward, Evasion and Energy Shield, 75% resistances')),
        G(T('Diržas', 'Belt'), 'Belt', T('Ryslatha\'s Coil', 'Ryslatha\'s Coil'), T('Vėliau: didesnė didžiausia fizinė žala.', 'Later: raises your maximum physical damage.')),
      ],
      notes: T('Spirit: iš kampanijos turi 100, o čia reikia 120, todėl bent 20 ieškok ant daiktų. Iki tol išjunk Verisium Manifestations.', 'Spirit: the campaign gives you 100 and this needs 120, so find at least 20 on gear. Until then turn Verisium Manifestations off.'),
    },
  ],
};
