import { useEffect } from 'react';
import Ikona from '../components/Ikona.jsx';
import Tlacidlo from '../components/Tlacidlo.jsx';
import Upozornenie from '../components/Upozornenie.jsx';
import { RiadokStavu, RiadokKroku } from '../components/Riadky.jsx';
import { CO_DALEJ } from '../data/texty.js';

// S07 – hotovo, zoznam čo robiť
export function S07Hotovo({ naUlozit, naZaciatok }) {
  return (
    <>
      <p className="odznak"><Ikona nazov="ok" /> Všetko máte pripravené</p>
      <ol className="zoznam">
        {CO_DALEJ.map((k, i) => (
          <li key={k.titul} className="karta riadok">
            <span className="znacka" aria-hidden="true">{i + 1}</span>
            <span className="karta__texty">
              <span className="karta__nadpis">{k.titul}</span>
              {k.popis && <span className="karta__popis">{k.popis}</span>}
            </span>
          </li>
        ))}
      </ol>
      <div className="obsah__medzera" />
      <div className="akcie">
        <Tlacidlo onClick={naUlozit}>Uložiť zoznam</Tlacidlo>
        <Tlacidlo variant="subtle" onClick={naZaciatok}>Späť na začiatok</Tlacidlo>
      </div>
    </>
  );
}

// S11 – zoznam je uložený, po chvíli návrat na začiatok
export function S11Ulozene({ naZaciatok }) {
  useEffect(() => {
    const t = setTimeout(naZaciatok, 8000);
    return () => clearTimeout(t);
  }, [naZaciatok]);
  return (
    <>
      <span className="cip cip--velky"><Ikona nazov="ok" velkost={32} /></span>
      <p className="obsah__text" role="status">
        Nájdete ho v telefóne aj bez internetu. Sprievodca je hotový. O chvíľu sa vrátite na začiatok.
      </p>
      <section className="karta" aria-labelledby="ulozeny">
        <h2 className="karta__nadpis" id="ulozeny">Váš uložený zoznam</h2>
        <ol className="zoznam">
          {CO_DALEJ.map((k, i) => <RiadokKroku key={k.titul} cislo={i + 1}>{k.titul}</RiadokKroku>)}
        </ol>
      </section>
      <div className="obsah__medzera" />
      <div className="akcie">
        <Tlacidlo onClick={naZaciatok}>Späť na začiatok</Tlacidlo>
      </div>
    </>
  );
}

// S08 – problémový stav: chýba súhlas majiteľa
export function S08ChybaSuhlas({ naUlozit, naMamHo }) {
  return (
    <>
      <Upozornenie variant="alert" titul="Bez súhlasu vás na úrade neprihlásia">
        Požiadajte majiteľa bytu o podpis. Odpovede si môžete uložiť a pokračovať neskôr.
      </Upozornenie>
      <section className="karta" aria-labelledby="co-urobit">
        <h2 className="karta__nadpis" id="co-urobit">Čo môžete urobiť</h2>
        <ol className="zoznam">
          <RiadokKroku cislo={1}>Požiadajte majiteľa o podpis súhlasu.</RiadokKroku>
          <RiadokKroku cislo={2}>Uložte si postup – nič nestratíte.</RiadokKroku>
          <RiadokKroku cislo={3}>Vráťte sa, keď budete mať súhlas.</RiadokKroku>
        </ol>
      </section>
      <div className="obsah__medzera" />
      <div className="akcie">
        <Tlacidlo onClick={naUlozit}>Uložiť a pokračovať neskôr</Tlacidlo>
        <Tlacidlo variant="subtle" onClick={naMamHo}>Mám ho, chcem pokračovať</Tlacidlo>
      </div>
    </>
  );
}

// S09 – postup je uložený
export function S09Ulozene({ odpovede, naZavriet }) {
  return (
    <>
      <span className="cip cip--velky"><Ikona nazov="ok" velkost={32} /></span>
      <p className="obsah__text" role="status">
        Keď budete mať súhlas, otvorte sprievodcu znova. Začnete tam, kde ste skončili.
      </p>
      <section className="karta" aria-labelledby="co-sme-ulozili">
        <h2 className="karta__nadpis" id="co-sme-ulozili">Čo sme uložili</h2>
        <ul className="zoznam">
          <RiadokStavu ok>Sťahujete sa v rámci Slovenska</RiadokStavu>
          <RiadokStavu ok={odpovede.op === 'mam'}>Občiansky preukaz – {odpovede.op === 'mam' ? 'máte' : 'chýba'}</RiadokStavu>
          <RiadokStavu ok={false}>Súhlas majiteľa bytu – chýba</RiadokStavu>
        </ul>
      </section>
      <Upozornenie titul="Tip">Majiteľ môže súhlas podpísať aj osobne priamo na úrade.</Upozornenie>
      <div className="obsah__medzera" />
      <div className="akcie">
        <Tlacidlo onClick={naZavriet}>Zavrieť</Tlacidlo>
      </div>
    </>
  );
}

// S10 – návrat k uloženému postupu
export function S10VitajteSpat({ odpovede, naPokracovat, naOdznova }) {
  return (
    <>
      <span className="cip cip--domov"><Ikona nazov="domov" /></span>
      <p className="obsah__text">Naposledy ste skončili pri kroku 2: Doklady.</p>
      <section className="karta" aria-labelledby="vas-postup">
        <h2 className="karta__nadpis" id="vas-postup">Váš postup</h2>
        <ul className="zoznam">
          <RiadokStavu ok>Sťahovanie v rámci Slovenska</RiadokStavu>
          <RiadokStavu ok={odpovede.op === 'mam'}>Občiansky preukaz – {odpovede.op === 'mam' ? 'máte' : 'doplňte'}</RiadokStavu>
          <RiadokStavu ok={false}>Súhlas majiteľa bytu – doplňte</RiadokStavu>
        </ul>
      </section>
      <div className="obsah__medzera" />
      <div className="akcie">
        <Tlacidlo onClick={naPokracovat}>Pokračovať</Tlacidlo>
        <Tlacidlo variant="neutral" onClick={naOdznova}>Začať odznova</Tlacidlo>
      </div>
    </>
  );
}
