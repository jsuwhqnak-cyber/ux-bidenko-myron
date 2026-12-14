// SDS Input Field s chybovým hlásením prepojeným cez aria-describedby.
export default function Pole({ id, label, placeholder, hodnota, naZmenu, chyba }) {
  return (
    <div className={`pole${chyba ? ' pole--chyba' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        value={hodnota}
        placeholder={placeholder}
        onChange={(e) => naZmenu(e.target.value)}
        aria-invalid={chyba ? 'true' : 'false'}
        aria-describedby={chyba ? `${id}-chyba` : undefined}
        autoComplete="off"
      />
      {chyba && (
        <p className="pole__chyba" id={`${id}-chyba`} role="alert">
          {chyba}
        </p>
      )}
    </div>
  );
}
