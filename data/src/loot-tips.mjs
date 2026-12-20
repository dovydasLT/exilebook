// General rules new players trip over most, by level. Sources: Maxroll, outputlag, poe2db, 1.0 beginner guides.
const T = (lt, en) => ({ lt, en });
const MAXROLL = 'https://maxroll.gg/poe2/getting-started/beginner-guide';
export const loot = [];
export const hints = {};
export const advice = [
  { from: 1, to: 30, text: T('Laikant dodge mygtuką veikėjas ima sprintuoti. Jei tada gauni smūgį, jis parkrenta. Kovoje dodge spausk trumpai.', 'Holding the dodge key starts a sprint. A hit while sprinting knocks you down, so tap dodge in fights.'), sources: [MAXROLL] },
  { from: 1, to: 65, text: T('Flask\'us pripildo checkpoint\'ai ir šulinys mieste. Naujai užsidėtas flask\'as būna tuščias, todėl keisk jį mieste, ne prieš bosą.', 'Checkpoints and the well in town refill flasks. A newly equipped flask starts empty, so swap it in town, not before a boss.'), sources: ['https://outputlag.com/guides/path-of-exile-2-duelist-leveling-guide-1-0/'] },
  { from: 1, to: 65, text: T('Kelk visus geltonus (rare) daiktus. Iš mėlynų imk tik papuošalus, batus, savo ginklo rūšį ir flask\'us.', 'Pick up every yellow (rare) item. Of the blue ones take only jewellery, boots, your weapon type and flasks.'), sources: [MAXROLL] },
  { from: 1, to: 65, text: T('Daiktus su lizdais ar quality ardyk Salvage Bench, kitus pradžioje parduok už auksą.', 'Salvage items with sockets or quality at the Salvage Bench; sell the rest for gold early on.'), sources: [MAXROLL] },
  { from: 5, to: 65, text: T('Charm\'ai nuo 5 lygio: Ruby, Sapphire ir Topaz duoda +25% to atsparumo 4 sekundėms, kai gauni tokios žalos. Keisk pagal bosą.', 'Charms from level 5: Ruby, Sapphire and Topaz give +25% of that resistance for 4 seconds when you take that damage. Swap them for the boss.'), sources: ['https://poe2db.tw/us/Charms'] },
  { from: 1, to: 100, text: T('Pasyvų medyje Ctrl+F ieško pagal pavadinimą. Žemėlapyje (U) kaukolė su pliusu rodo, kur liko nuolatinis atlygis.', 'In the passive tree Ctrl+F searches by name. On the map (U) a skull with a plus marks a permanent reward you have not taken.'), sources: [MAXROLL] },
  { from: 1, to: 65, text: T('Ctrl+paspaudimas ant zonos įėjimo sukuria naują zonos kopiją – taip gali ją pereiti iš naujo dėl XP.', 'Ctrl+click on a zone entrance makes a fresh copy of the zone, so you can run it again for XP.'), sources: [MAXROLL] },
];
