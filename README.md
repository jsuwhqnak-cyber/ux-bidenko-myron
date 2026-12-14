# Sprievodca zmenou trvalého pobytu – React prototyp

**UX · 3. odovzdávka · Myron Bidenko · FEI TUKE 2026/2027**

Implementácia digitálneho prototypu z Figma Design v Reacte. Sprievodca pomáha človeku, ktorý ťažko číta, po krokoch zistiť, čo treba urobiť pri zmene trvalého pobytu, a uložiť si postup, keď mu chýba doklad.

## Video

**Video ukážka (YouTube):** https://youtu.be/2ewmVnz-6bw

## Spustenie

Potrebný je [Node.js](https://nodejs.org) 18 alebo novší.

```bash
npm install
npm run dev      # vývojový server, otvorte adresu, ktorú vypíše (napr. http://localhost:5173)
npm run build    # produkčná verzia do priečinka dist/
npm run preview  # spustí produkčnú verziu
```

## Scenáre

| Scenár | Používateľské príbehy | Postup v aplikácii |
|---|---|---|
| **HS-PP01** – hlavný scenár | PP01, PP02, PP03 | Sťahujem sa → Áno → prehľad krokov → doklady Mám/Mám → nová adresa → kontrola → Hotovo → Uložiť zoznam |
| **PS-PP04** – chýba súhlas vlastníka bytu | PP04 | doklady: súhlas Nemám → upozornenie → Uložiť a pokračovať neskôr → po návrate „Vitajte späť“ → pokračuje sa od kroku 2 |

Rozpracovaný postup sa ukladá do prehliadača (`localStorage`), takže po obnovení stránky sa zobrazí „Vitajte späť“. Všetky dáta sú lokálne a simulované, aplikácia nemá server.

## Štruktúra projektu

```
src/
  App.jsx               stav aplikácie a prechody medzi obrazovkami (S01–S11)
  components/           opakovane použité časti podľa SDS
    Zahlavie.jsx          modrý pás: Späť, krok, Prečítať nahlas, priebeh, nadpis
    Tlacidlo.jsx          SDS Button (primary / neutral / subtle)
    Dialog.jsx            prekrývacie okno (Esc, fokus ostáva v okne)
    Upozornenie.jsx       SDS Notification (message / alert)
    Pole.jsx              SDS Input Field s chybovým hlásením
    Riadky.jsx            riadok so stavom (fajka / výkričník) a očíslovaný krok
    Ikona.jsx             ikony v štýle Feather
  screens/              obrazovky
    Zaciatok.jsx          S01 výber, S02 Slovensko, S03 prehľad krokov
    Formular.jsx          S04 doklady, S05 adresa (+ chybový stav), S06 kontrola
    Koniec.jsx            S07 hotovo, S08 chýba súhlas, S09 uložené, S10 vitajte späť, S11 zoznam uložený
  data/
    texty.js              texty krokov a zoznamov
    ulozisko.js           uloženie postupu do localStorage
  styles/
    tokens.css            dizajnové tokeny SDS (farby, medzery, zaoblenia, písmo)
    app.css               štýly komponentov a responzivita
```

## Prístupnosť a použiteľnosť

- Sémantické HTML: `header`, `main`, nadpisy, zoznamy, `button`, `label` pri poliach.
- Po zmene obrazovky sa fokus presunie na nadpis, čítačka ho hneď prečíta.
- Ovládanie klávesnicou, viditeľný fokus, dialóg sa zavrie klávesom Esc a fokus z neho neodíde.
- Chyby vo formulári sú pri poli a prepojené cez `aria-describedby`, oznamujú sa čítačke (`role="alert"`).
- Prepínače Mám/Nemám majú `aria-pressed`, priebeh má `role="progressbar"`.
- Kontrast bieleho textu na modrej 5,6 : 1 (WCAG AA), dotykové plochy aspoň 44 px.
- „Prečítať nahlas“ používa Web Speech API prehliadača.
- Rešpektuje `prefers-reduced-motion` (bez animácií).
- Responzivita: mobil jeden stĺpec, od 900 px dva stĺpce a tlačidlá vpravo.

## Reflexia

**Hlavné zmeny oproti digitálnemu prototypu.** Polia adresy sú skutočné (dá sa písať) a chyba sa zobrazí až po stlačení Ďalej. „Prečítať nahlas“ naozaj číta text. Postup sa ukladá v prehliadači, takže „Vitajte späť“ sa zobrazí po skutočnom návrate. Modrú farbu som stmavil kvôli kontrastu a na počítači sú karty v dvoch stĺpcoch.

**Rozhodnutie, ktoré sa ukázalo ako nesprávne.** V prvej verzii bol zoznam krokov na obrazovke „Čo vás čaká“ iba na čítanie a na konci bolo tlačidlo „Vytlačiť zoznam“. Pri prechode prototypom som nevedel, na čo zoznam slúži, a po tlači nebolo jasné, čo sa stalo. Kroky som zmenil na klikateľné karty s krátkym popisom a tlač na „Uložiť zoznam“ s potvrdením a návratom na začiatok.

**Čo zostalo nevyriešené.** Prototyp som testoval iba sám, nie s ľuďmi z cieľovej skupiny, takže neviem, či sú texty pre nich naozaj zrozumiteľné. Čítanie nahlas závisí od prehliadača – nie každý má slovenský hlas. Uloženie postupu funguje len v tom istom prehliadači.

**Ďalšia iterácia.** Otestovať sprievodcu s piatimi ľuďmi, ktorí ťažko čítajú, aj s čítačkou obrazovky (NVDA). Podľa výsledkov zjednodušiť texty a doplniť ďalšie situácie (sťahovanie do zahraničia, strata občianskeho preukazu).

## Deklarácia použitia generatívnej AI

- **Použitie AI:** Áno, ako pomocník pri implementácii.
- **Nástroje:** Claude (Anthropic).
- **Podklady:** Implementácia vychádza z môjho digitálneho prototypu vo Figma Design a zo scenárov HS-PP01 a PS-PP04 z predchádzajúcich odovzdávok.
- **Na čo som AI použil:** Podľa môjho prototypu AI vygenerovala React kód aplikácie, pripravila ukážkové video a navrhla štruktúru tohto README.
- **Moja práca s výsledkom:** Kód som prešiel a spustil. Vlastné úpravy sú v histórii commitov.
- **Kritické posúdenie:** Pri prevode z Figmy som skontroloval, že sú zachované oba scenáre a všetky stavy (chyba vo formulári, chýbajúci súhlas, návrat k uloženému postupu). Modrú farbu som oproti Figme stmavil, aby mal biely text dostatočný kontrast. Funkcie, ktoré by vyžadovali server (skutočné podanie na úrad), som zámerne nerobil – sú mimo rozsahu.

## Nepovinné podklady

- Figma Design: https://www.figma.com/design/YNaHQA6Br0WVTSNJ3OrpoG/UX-Bidenko-Myron---Prototyp
- Interaktívny prototyp vo Figme: https://www.figma.com/proto/YNaHQA6Br0WVTSNJ3OrpoG/UX-Bidenko-Myron---Prototyp?node-id=2-219&starting-point-node-id=2%3A219
- FigJam (1. a 2. odovzdávka): https://www.figma.com/board/NZIgLReWemkM91v8m6E96v/UX-Bidenko-Myron?node-id=2004-410

## Moje zmeny

**V tejto odovzdávke (3. časť):**
- Spustil som aplikáciu (`npm install`, `npm run dev`) a prešiel som oba scenáre HS-PP01 a PS-PP04.
- Skontroloval som ukážkové video, nahral som ho na YouTube a doplnil odkaz do README.
- Prečítal som deklaráciu použitia AI a dal som ju prepísať tak, aby presne zodpovedala tomu, čo robila AI a čo ja.

**Z predchádzajúcich odovzdávok, na ktorých aplikácia stavia:**
- Vybral som tému a problém (zmena trvalého pobytu pre ľudí, ktorí ťažko čítajú).
- Pri digitálnom prototype som určoval vizuálny smer (tmavší modrý pás v hlavičke, farby, pozadie, animácie, viac obsahu na obrazovkách) a požadoval opravy (rozpadávanie na rôznych veľkostiach telefónov, nízky kontrast).
- Prototyp vo Figme som sám prešiel a kontroloval.
