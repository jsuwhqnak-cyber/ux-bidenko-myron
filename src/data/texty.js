// Texty a lokálne (simulované) dáta sprievodcu. Žiadny server ani databáza.

export const KROKY = [
  { cislo: 1, nazov: 'Doklady', popis: 'Občiansky preukaz a súhlas majiteľa',
    detail: 'Skontrolujete, či máte občiansky preukaz a súhlas majiteľa bytu. Ak niečo chýba, poradíme vám, čo robiť.' },
  { cislo: 2, nazov: 'Nová adresa', popis: 'Kam sa sťahujete',
    detail: 'Napíšete ulicu, číslo domu a mesto, kam sa sťahujete.' },
  { cislo: 3, nazov: 'Kontrola', popis: 'Skontrolujete odpovede',
    detail: 'Uvidíte všetky odpovede naraz. Čo je zle, opravíte tlačidlom Zmeniť.' },
  { cislo: 4, nazov: 'Čo ďalej', popis: 'Kam ísť a čo si zobrať',
    detail: 'Dostanete krátky zoznam: kam ísť, čo si zobrať a komu povedať novú adresu.' },
];

export const CO_DALEJ = [
  { titul: 'Choďte na obecný úrad v novom meste.', popis: 'Zoberte občiansky preukaz a súhlas majiteľa.' },
  { titul: 'Požiadajte o nový občiansky preukaz.', popis: 'Bude v ňom nová adresa.' },
  { titul: 'Povedzte novú adresu zamestnávateľovi a poisťovni.', popis: '' },
];

export const PRIKLADY = [
  { ok: true, text: 'Z Košíc do Prešova' },
  { ok: true, text: 'V rámci jedného mesta alebo obce' },
  { ok: true, text: 'Z bytu do domu v inom kraji' },
  { ok: false, text: 'Do zahraničia – tam je iný postup' },
];

export const PRAZDNE_ODPOVEDE = { op: null, suhlas: null, ulica: '', mesto: '' };
