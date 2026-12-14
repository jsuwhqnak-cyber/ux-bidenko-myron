import { useEffect, useRef } from 'react';

// Prekrývacie okno (modálny dialóg). Esc ho zavrie, fokus ostáva vnútri.
export default function Dialog({ nadpis, children, akcie, naZavretie }) {
  const okno = useRef(null);

  useEffect(() => {
    const predtym = document.activeElement;
    const prve = okno.current.querySelector('button');
    prve?.focus();

    const klaves = (e) => {
      if (e.key === 'Escape') naZavretie();
      if (e.key === 'Tab') {
        const tlacidla = okno.current.querySelectorAll('button');
        const prvy = tlacidla[0];
        const posledny = tlacidla[tlacidla.length - 1];
        if (e.shiftKey && document.activeElement === prvy) { e.preventDefault(); posledny.focus(); }
        else if (!e.shiftKey && document.activeElement === posledny) { e.preventDefault(); prvy.focus(); }
      }
    };
    document.addEventListener('keydown', klaves);
    return () => {
      document.removeEventListener('keydown', klaves);
      predtym?.focus?.();
    };
  }, [naZavretie]);

  return (
    <div className="dialog-pozadie" onClick={(e) => e.target === e.currentTarget && naZavretie()}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-nadpis" ref={okno}>
        <h2 className="dialog__nadpis" id="dialog-nadpis">{nadpis}</h2>
        <div>{children}</div>
        <div className="akcie">{akcie}</div>
      </div>
    </div>
  );
}
