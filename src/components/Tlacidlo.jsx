// SDS Button – varianty primary / neutral / subtle.
export default function Tlacidlo({ variant = 'primary', maly = false, children, ...props }) {
  const trieda = `tlacidlo tlacidlo--${variant}${maly ? ' tlacidlo--maly' : ''}`;
  return (
    <button type="button" className={trieda} {...props}>
      {children}
    </button>
  );
}
