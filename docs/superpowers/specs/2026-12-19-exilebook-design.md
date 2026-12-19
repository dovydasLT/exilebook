# Exilebook – PoE2 build'ų programa su overlay (dizainas)

Data: 2026-12-19. Patvirtino naudotojas („Taip, statyk").

## Tikslas ir kodėl

Naudotojas žaidžia Path of Exile 2 (1.0, išėjo 2026-12-11) dviem naujais veikėjais –
Duelist ir Shadow, abu ~5 lygio, 1 akte. Jis nori savo programos, kurioje galima kurti
ir žiūrėti build'us, ir overlay ant žaidimo, kad nereikėtų išeiti į naršyklę. Mano
skaitymas: svarbiausia – žaidžiant matyti „ką daryti toliau".

## Tikslai

- Build'o langas: skill'ai su support'ais pagal lygio etapą, tikras pasyvų medis su taškų
  eile, ascendancy, daiktai pagal etapą, kampanija aktas po akto su užduotimis, kurios
  duoda nuolatinius bonusus.
- Redaktorius: medžio taškai spaudžiami pele, gem'ai renkami iš viso žaidimo sąrašo,
  pastabos. Build'ai – JSON failai naudotojo kompiuteryje, su eksportu/importu.
- Overlay: permatomas, pelė praeina kiaurai, klavišas rodyti/slėpti. Seka žaidimo žurnalą:
  įėjus į zoną rodo, ko nepraleisti; pakilus lygiui – kitus taškus ir naujus gem'us.
- Du paruošti build'ai: Duelist ir Shadow, nuo 1 lygio iki endgame.

## Ne tikslai

- Žalos skaičiuoklė (kaip Path of Building) – neskaičiuojame DPS.
- Paskyros, debesis, build'ų dalijimasis internete.
- Kitos klasės gauna redaktorių ir duomenis, bet ne paruoštus build'us.

## Anti-tikslai (kas būtų nesėkmė)

- Bet koks žaidimo atminties skaitymas ar įsiterpimas į procesą (GGG taisyklių pažeidimas).
  Skaitome tik `logs/Client.txt`.
- Iš atminties sugalvoti skill'ų ar pasyvų pavadinimai. Kiekvienas build'o gem'as ir
  medžio taškas privalo egzistuoti surinktuose 1.0 duomenyse – tai tikrina testas.
- Mobalytics kodo, build'ų ar grafikos kopijavimas.

## Apribojimai

- Overlay yra atskiras langas, todėl žaidimas turi veikti „Windowed Fullscreen" režimu
  (dabar pas naudotoją „Fullscreen"). Programa tai parodo pirmo paleidimo metu.
- Ekranas 2560×1440. Windows 11. Yra Node 26, pnpm.
- Build'ų žaidime išbandyti negalime – jie pažymimi „neišbandyta žaidime".

## Svarstyti būdai

1. **Electron programa su dviem langais (pasirinkta).** Ta pati sandara kaip Mobalytics:
   pagrindinis langas + permatomas „passthrough" overlay langas. Permatomumas ir pelės
   praleidimas – po vieną nuostatą. Mano sprendimas, naudotojas „kaip" paliko man.
2. Tauri (Rust). Mažesnė programa, bet permatomi click-through langai virš žaidimo
   Windows'e reikalauja daugiau rankinio darbo; naudos naudotojui jokios.
3. Tik svetainė naršyklėje. Atkrenta: neturėtų overlay ir negalėtų skaityti žurnalo.

## Kaip (mano sprendimai)

- Electron, be rinkėjo (bundler): renderer'yje ES moduliai, Preact + htm.
- Logika (žurnalo skaitymas, build'o modelis, patarimų parinkimas) – grynos funkcijos
  `src/core/`, testuojamos `node --test`.
- Duomenys: oficialus `grindinggear/poe2-skilltree-export` 1.0.0 (medis) ir
  `PathOfBuildingCommunity/PathOfBuilding-PoE2` (gem'ai, užduočių atlygiai, zonos).
  Skriptas `tools/fetch-data.mjs` juos parsiunčia ir paverčia į `data/*.json`; tą patį
  skriptą galima paleisti po žaidimo atnaujinimo.
- Žaidimo stiliaus naudotojas nenurodė: build'ų archetipus parenku pagal tai, ką 1.0
  duomenys ir stiprūs žaidėjai rodo kaip veikiantį, ir tai parašau build'o aprašyme.

## Palikta statytojui

Failų išdėstymas, vizualus stilius, klavišų numatytosios reikšmės.
