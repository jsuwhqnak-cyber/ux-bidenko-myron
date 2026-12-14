import Ikona from '../components/Ikona.jsx';
import Tlacidlo from '../components/Tlacidlo.jsx';
import Upozornenie from '../components/Upozornenie.jsx';
import { RiadokStavu } from '../components/Riadky.jsx';
import { KROKY, PRIKLADY } from '../data/texty.js';

// S01 – výber, čo chce používateľ vybaviť
export function S01Vyber({ naSťahovanie, naIne }) {
  const volby = [
    { ikona: 'domov', titul: 'Sťahujem sa', popis: 'Zmena trvalého pobytu', akcia: naSťahovanie },
    { ikona: 'karta', titul: 'Občiansky preukaz', popis: 'Nový alebo stratený preukaz', akcia: naIne },
    { ikona: 'otaznik', titul: 'Iné', popis: 'Iné vybavovanie na úrade', akcia: naIne },
  ];
  return (
    <>
      <p className="obsah__text">Vyberte jednu možnosť.</p>
      <ul className="zoznam">
        {volby.map((v) => (
          <li key={v.titul}>
            <button type="button" className="karta karta--klik" onClick={v.akcia}>
              <span className="cip"><Ikona nazov={v.ikona} /></span>
              <span className="karta__texty">
                <span className="karta__titul">{v.titul}</span>
                <span className="karta__popis">{v.popis}</span>
              </span>
              <Ikona nazov="sipka" />
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

// S02 – overenie, že ide o sťahovanie v rámci Slovenska
export function S02Slovensko({ naAno, naNie }) {
  return (
    <>
      <p className="obsah__text">Napríklad z Košíc do Prešova.</p>
      <section className="karta" aria-labelledby="priklady">
        <h2 className="karta__nadpis" id="priklady">Patrí sem napríklad</h2>
        <ul className="zoznam">
          {PRIKLADY.map((p) => <RiadokStavu key={p.text} ok={p.ok}>{p.text}</RiadokStavu>)}
        </ul>
      </section>
      <Upozornenie titul="Prečo sa pýtame?">
        Pri sťahovaní v rámci Slovenska všetko vybavíte na úrade v obci, kam sa sťahujete.
      </Upozornenie>
      <div className="obsah__medzera" />
      <div className="akcie">
        <Tlacidlo onClick={naAno}>Áno</Tlacidlo>
        <Tlacidlo variant="neutral" onClick={naNie}>Nie</Tlacidlo>
      </div>
    </>
  );
}

// S03 – prehľad 4 krokov, každý krok sa dá otvoriť
export function S03Prehlad({ naKrok, naZacat }) {
  return (
    <>
      <p className="obsah__text">
        Prejdeme 4 kroky. Trvá to asi 5 minút. Ťuknite na krok a uvidíte, čo v ňom budete robiť.
      </p>
      <ul className="zoznam mriezka">
        {KROKY.map((k) => (
          <li key={k.cislo}>
            <button type="button" className="karta karta--klik" onClick={() => naKrok(k)}>
              <span className="znacka" aria-hidden="true">{k.cislo}</span>
              <span className="karta__texty">
                <span className="karta__nadpis">{k.nazov}</span>
                <span className="karta__popis">{k.popis}</span>
              </span>
              <Ikona nazov="sipka" />
            </button>
          </li>
        ))}
      </ul>
      <div className="obsah__medzera" />
      <div className="akcie">
        <Tlacidlo onClick={naZacat}>Začať</Tlacidlo>
      </div>
    </>
  );
}
