import { useEffect, useRef } from 'react';
import Ikona from './Ikona.jsx';

// Modrý pás hore: Späť, krok, Prečítať nahlas, priebeh a nadpis obrazovky.
// Na každej obrazovke má rovnakú výšku, takže nadpis neposkakuje.
export default function Zahlavie({ nadpis, krok, faza = 0, naSpat, naCitanie, konfety = false }) {
  const nadpisRef = useRef(null);

  // Po zmene obrazovky presunieme fokus na nadpis – čítačka obrazovky ho hneď prečíta.
  useEffect(() => {
    nadpisRef.current?.focus();
  }, [nadpis]);

  // Bubliny sa medzi krokmi jemne posunú (rovnaký efekt ako Smart Animate vo Figme).
  const posun = { transform: `translate(${Math.round(Math.sin(faza) * 18)}px, ${Math.round(Math.cos(faza) * 10)}px)` };

  return (
    <header className="zahlavie">
      <span className="zahlavie__bublina zahlavie__bublina--1" style={posun} />
      <span className="zahlavie__bublina zahlavie__bublina--2" style={posun} />
      <span className="zahlavie__kruh" />
      {konfety && <Konfety />}

      <div className="hlavicka">
        {naSpat ? (
          <button type="button" className="hlavicka__tlacidlo" onClick={naSpat}>
            <Ikona nazov="spat" /> Späť
          </button>
        ) : (
          <span className="hlavicka__miesto" />
        )}
        {krok && <span className="hlavicka__krok">Krok {krok} z 4</span>}
        <button type="button" className="hlavicka__tlacidlo" onClick={naCitanie}>
          <Ikona nazov="hlas" /> Prečítať nahlas
        </button>
      </div>

      {krok ? (
        <div className="priebeh" role="progressbar" aria-label="Priebeh" aria-valuemin={1} aria-valuemax={4} aria-valuenow={krok}>
          {[1, 2, 3, 4].map((i) => (
            <span key={i} className={`priebeh__usek${i <= krok ? ' priebeh__usek--hotovo' : ''}`} />
          ))}
        </div>
      ) : (
        <div className="priebeh--prazdny" />
      )}

      <h1 className="nadpis" tabIndex={-1} ref={nadpisRef}>
        {nadpis}
      </h1>
    </header>
  );
}

const FARBY = ['#14ae5c', '#ffe8a3', '#f5f5f5', '#8fb8f5'];
function Konfety() {
  return Array.from({ length: 12 }, (_, i) => (
    <span
      key={i}
      className="konfeta"
      aria-hidden="true"
      style={{
        left: `${6 + i * 8}%`,
        background: FARBY[i % FARBY.length],
        '--dy': `${40 + ((i * 37) % 120)}px`,
        '--rot': `${(i % 2 ? 1 : -1) * (120 + i * 25)}deg`,
        animationDelay: `${(i % 4) * 90}ms`,
      }}
    />
  ));
}
