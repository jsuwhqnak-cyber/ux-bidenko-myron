import { useState } from 'react';
import Tlacidlo from '../components/Tlacidlo.jsx';
import Pole from '../components/Pole.jsx';

// Prepínač Mám / Nemám pri jednom doklade
function VolbaDokladu({ id, nazov, popis, hodnota, naZmenu }) {
  return (
    <section className="karta" aria-labelledby={id}>
      <h2 className="karta__nadpis" id={id}>{nazov}</h2>
      {popis && <p className="karta__popis">{popis}</p>}
      <div className="volba" role="group" aria-labelledby={id}>
        <Tlacidlo variant="neutral" aria-pressed={hodnota === 'mam'} onClick={() => naZmenu('mam')}>Mám</Tlacidlo>
        <Tlacidlo variant="neutral" aria-pressed={hodnota === 'nemam'} onClick={() => naZmenu('nemam')}>Nemám</Tlacidlo>
      </div>
    </section>
  );
}

// S04 – doklady (stavy S04, S04-A, S04-B, S04-C vznikajú z odpovedí)
export function S04Doklady({ odpovede, naOp, naSuhlas, naDalej }) {
  const hotovo = odpovede.op === 'mam' && odpovede.suhlas === 'mam';
  return (
    <>
      <p className="obsah__text">Pri každom doklade vyberte Mám alebo Nemám.</p>
      <div className="mriezka zoznam">
        <VolbaDokladu id="doklad-op" nazov="Občiansky preukaz" hodnota={odpovede.op} naZmenu={naOp} />
        <VolbaDokladu
          id="doklad-suhlas"
          nazov="Súhlas majiteľa bytu"
          popis="Papier, kde majiteľ podpíše, že tu môžete bývať."
          hodnota={odpovede.suhlas}
          naZmenu={naSuhlas}
        />
      </div>
      <div className="obsah__medzera" />
      {!hotovo && <p className="napoveda" id="napoveda-doklady">Najprv vyberte pri oboch dokladoch.</p>}
      <div className="akcie">
        <Tlacidlo disabled={!hotovo} aria-describedby={hotovo ? undefined : 'napoveda-doklady'} onClick={naDalej}>
          Ďalej
        </Tlacidlo>
      </div>
    </>
  );
}

// S05 – nová adresa; S05-E = chybový stav pri prázdnych poliach
export function S05Adresa({ odpovede, naZmenu, naDalej }) {
  const [chyby, setChyby] = useState({});

  const odoslat = () => {
    const nove = {};
    if (!odpovede.ulica.trim()) nove.ulica = 'Napíšte ulicu a číslo domu.';
    if (!odpovede.mesto.trim()) nove.mesto = 'Napíšte mesto alebo obec.';
    setChyby(nove);
    if (Object.keys(nove).length === 0) naDalej();
    else document.getElementById(nove.ulica ? 'ulica' : 'mesto')?.focus();
  };

  return (
    <>
      <p className="obsah__text">Napíšte adresu, kde budete bývať.</p>
      <form className="zoznam" onSubmit={(e) => { e.preventDefault(); odoslat(); }} noValidate>
        <Pole id="ulica" label="Ulica a číslo domu" placeholder="napr. Hlavná 12"
          hodnota={odpovede.ulica} naZmenu={(v) => naZmenu({ ulica: v })} chyba={chyby.ulica} />
        <Pole id="mesto" label="Mesto alebo obec" placeholder="napr. Košice"
          hodnota={odpovede.mesto} naZmenu={(v) => naZmenu({ mesto: v })} chyba={chyby.mesto} />
        <button type="submit" hidden />
      </form>
      <div className="obsah__medzera" />
      <div className="akcie">
        <Tlacidlo onClick={odoslat}>Ďalej</Tlacidlo>
      </div>
    </>
  );
}

// S06 – kontrola odpovedí so Zmeniť
export function S06Kontrola({ odpovede, naZmenitDoklady, naZmenitAdresu, naPotvrdit }) {
  const riadky = [
    { popis: 'Sťahovanie', hodnota: 'V rámci Slovenska' },
    { popis: 'Doklady', hodnota: 'Občiansky preukaz – mám, súhlas majiteľa – mám', zmenit: naZmenitDoklady },
    { popis: 'Nová adresa', hodnota: `${odpovede.ulica}, ${odpovede.mesto}`, zmenit: naZmenitAdresu },
  ];
  return (
    <>
      <p className="obsah__text">Ak je niečo zle, stlačte Zmeniť.</p>
      <ul className="zoznam">
        {riadky.map((r) => (
          <li key={r.popis} className="karta suhrn">
            <div>
              <p className="suhrn__popis">{r.popis}</p>
              <p className="suhrn__hodnota">{r.hodnota}</p>
            </div>
            {r.zmenit && (
              <Tlacidlo variant="subtle" maly onClick={r.zmenit} aria-label={`Zmeniť: ${r.popis}`}>Zmeniť</Tlacidlo>
            )}
          </li>
        ))}
      </ul>
      <div className="obsah__medzera" />
      <div className="akcie">
        <Tlacidlo onClick={naPotvrdit}>Potvrdiť</Tlacidlo>
      </div>
    </>
  );
}
