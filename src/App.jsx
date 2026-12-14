import { useCallback, useEffect, useState } from 'react';
import Zahlavie from './components/Zahlavie.jsx';
import Dialog from './components/Dialog.jsx';
import Tlacidlo from './components/Tlacidlo.jsx';
import { S01Vyber, S02Slovensko, S03Prehlad } from './screens/Zaciatok.jsx';
import { S04Doklady, S05Adresa, S06Kontrola } from './screens/Formular.jsx';
import { S07Hotovo, S08ChybaSuhlas, S09Ulozene, S10VitajteSpat, S11Ulozene } from './screens/Koniec.jsx';
import { PRAZDNE_ODPOVEDE } from './data/texty.js';
import { nacitajPostup, ulozPostup, vymazPostup } from './data/ulozisko.js';

// Nadpis, krok v priebehu a obrazovka "Späť" pre každú obrazovku.
const OBRAZOVKY = {
  S01: { nadpis: 'Čo chcete vybaviť?', faza: 0 },
  S02: { nadpis: 'Sťahujete sa v rámci Slovenska?', spat: 'S01', faza: 1 },
  S03: { nadpis: 'Čo vás čaká', krok: 1, spat: 'S02', faza: 2 },
  S04: { nadpis: 'Čo potrebujete priniesť?', krok: 2, spat: 'S03', faza: 3 },
  S05: { nadpis: 'Aká je vaša nová adresa?', krok: 3, spat: 'S04', faza: 4 },
  S06: { nadpis: 'Skontrolujte odpovede', krok: 4, spat: 'S05', faza: 5 },
  S07: { nadpis: 'Hotovo. Toto urobte teraz:', faza: 6, konfety: true },
  S08: { nadpis: 'Chýba vám súhlas majiteľa', krok: 2, spat: 'S04', faza: 4 },
  S09: { nadpis: 'Uložené', faza: 5, konfety: true },
  S10: { nadpis: 'Vitajte späť', faza: 2 },
  S11: { nadpis: 'Zoznam je uložený', faza: 7, konfety: true },
};

export default function App() {
  const ulozene = nacitajPostup();
  const [obrazovka, setObrazovka] = useState(ulozene ? 'S10' : 'S01');
  const [odpovede, setOdpovede] = useState(ulozene?.odpovede ?? PRAZDNE_ODPOVEDE);
  const [dialog, setDialog] = useState(null);
  const [oznam, setOznam] = useState(null);

  const ist = useCallback((kam) => { setDialog(null); setObrazovka(kam); window.scrollTo(0, 0); }, []);
  const zmen = (cast) => setOdpovede((o) => ({ ...o, ...cast }));
  const zavriDialog = useCallback(() => setDialog(null), []);
  const naZaciatok = useCallback(() => { setOdpovede(PRAZDNE_ODPOVEDE); ist('S01'); }, [ist]);

  // Oznam sa po 4 s sám schová
  useEffect(() => {
    if (!oznam) return undefined;
    const t = setTimeout(() => setOznam(null), 4000);
    return () => clearTimeout(t);
  }, [oznam]);

  // Prečítať nahlas – Web Speech API, ak ho prehliadač podporuje
  const citat = () => {
    const text = document.querySelector('main')?.innerText ?? '';
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const veta = new SpeechSynthesisUtterance(`${OBRAZOVKY[obrazovka].nadpis}. ${text}`);
      veta.lang = 'sk-SK';
      window.speechSynthesis.speak(veta);
      setOznam('Text sa číta nahlas.');
    } else {
      setOznam('Tento prehliadač čítanie nahlas nepodporuje.');
    }
  };

  const info = OBRAZOVKY[obrazovka];

  const obsah = {
    S01: <S01Vyber
      naSťahovanie={() => ist('S02')}
      naIne={() => setDialog({
        nadpis: 'Táto časť ešte nie je hotová',
        text: 'Sprievodca zatiaľ pomáha len so sťahovaním.',
        akcie: [{ text: 'Rozumiem', akcia: zavriDialog }],
      })} />,
    S02: <S02Slovensko
      naAno={() => ist('S03')}
      naNie={() => setDialog({
        nadpis: 'Len pre sťahovanie na Slovensku',
        text: 'Sťahovanie do zahraničia tento sprievodca nerieši. Spýtajte sa na obecnom úrade.',
        akcie: [{ text: 'Späť na začiatok', akcia: naZaciatok }, { text: 'Zavrieť', variant: 'subtle', akcia: zavriDialog }],
      })} />,
    S03: <S03Prehlad
      naKrok={(k) => setDialog({ nadpis: `${k.cislo}. ${k.nazov}`, text: k.detail, akcie: [{ text: 'Rozumiem', akcia: zavriDialog }] })}
      naZacat={() => ist('S04')} />,
    S04: <S04Doklady
      odpovede={odpovede}
      naOp={(v) => {
        zmen({ op: v });
        if (v === 'nemam') setDialog({
          nadpis: 'Bez občianskeho preukazu to nejde',
          text: 'Najprv si vybavte nový občiansky preukaz. Potom sa sem vráťte.',
          akcie: [{ text: 'Rozumiem', akcia: zavriDialog }],
        });
      }}
      naSuhlas={(v) => { zmen({ suhlas: v }); if (v === 'nemam') ist('S08'); }}
      naDalej={() => ist('S05')} />,
    S05: <S05Adresa odpovede={odpovede} naZmenu={zmen} naDalej={() => ist('S06')} />,
    S06: <S06Kontrola odpovede={odpovede}
      naZmenitDoklady={() => ist('S04')} naZmenitAdresu={() => ist('S05')} naPotvrdit={() => { vymazPostup(); ist('S07'); }} />,
    S07: <S07Hotovo
      naZaciatok={naZaciatok}
      naUlozit={() => setDialog({
        nadpis: 'Uložiť zoznam do telefónu?',
        text: 'Zoznam budete mať v telefóne aj bez internetu.',
        akcie: [{ text: 'Áno, uložiť', akcia: () => ist('S11') }, { text: 'Zrušiť', variant: 'neutral', akcia: zavriDialog }],
      })} />,
    S08: <S08ChybaSuhlas
      naUlozit={() => { ulozPostup({ ...odpovede, suhlas: null }); ist('S09'); }}
      naMamHo={() => { zmen({ suhlas: 'mam' }); ist('S04'); }} />,
    S09: <S09Ulozene odpovede={odpovede} naZavriet={() => ist('S10')} />,
    S10: <S10VitajteSpat
      odpovede={odpovede}
      naPokracovat={() => { zmen({ suhlas: null }); ist('S04'); }}
      naOdznova={() => setDialog({
        nadpis: 'Naozaj začať odznova?',
        text: 'Uložené odpovede sa vymažú.',
        akcie: [
          { text: 'Áno, začať odznova', akcia: () => { vymazPostup(); naZaciatok(); } },
          { text: 'Zrušiť', variant: 'neutral', akcia: zavriDialog },
        ],
      })} />,
    S11: <S11Ulozene naZaciatok={naZaciatok} />,
  }[obrazovka];

  return (
    <div className="aplikacia">
      <a className="vizualne-skryte" href="#obsah">Preskočiť na obsah</a>
      <Zahlavie
        nadpis={info.nadpis}
        krok={info.krok}
        faza={info.faza}
        konfety={info.konfety}
        naSpat={info.spat ? () => ist(info.spat) : null}
        naCitanie={citat}
      />
      <main className="obsah" id="obsah" key={obrazovka}>
        {obsah}
      </main>

      {dialog && (
        <Dialog
          nadpis={dialog.nadpis}
          naZavretie={zavriDialog}
          akcie={dialog.akcie.map((a) => (
            <Tlacidlo key={a.text} variant={a.variant ?? 'primary'} onClick={a.akcia}>{a.text}</Tlacidlo>
          ))}
        >
          <p>{dialog.text}</p>
        </Dialog>
      )}

      <div aria-live="polite" className={oznam ? '' : 'vizualne-skryte'}>
        {oznam && (
          <div className="oznam">
            <span>{oznam}</span>
            <button type="button" onClick={() => { window.speechSynthesis?.cancel(); setOznam(null); }}>Zavrieť</button>
          </div>
        )}
      </div>
    </div>
  );
}
