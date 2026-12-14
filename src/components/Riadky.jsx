import Ikona from './Ikona.jsx';

// Zoznam stavov: zelená fajka = v poriadku, červený výkričník = chýba.
export function RiadokStavu({ ok, children }) {
  return (
    <li className="riadok">
      <Ikona nazov={ok ? 'ok' : 'pozor'} className={ok ? 'ok' : 'chyba-ikona'} />
      <span>
        <span className="vizualne-skryte">{ok ? 'V poriadku: ' : 'Chýba: '}</span>
        {children}
      </span>
    </li>
  );
}

// Očíslovaný krok (modrá značka s číslom).
export function RiadokKroku({ cislo, children }) {
  return (
    <li className="riadok">
      <span className="znacka" aria-hidden="true">{cislo}</span>
      <span>{children}</span>
    </li>
  );
}
