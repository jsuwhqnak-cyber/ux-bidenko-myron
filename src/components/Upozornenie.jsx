import Ikona from './Ikona.jsx';

// SDS Notification – variant "message" (informácia) alebo "alert" (problém).
export default function Upozornenie({ variant = 'message', titul, children }) {
  return (
    <div className={`upozornenie upozornenie--${variant}`} role={variant === 'alert' ? 'alert' : 'note'}>
      <Ikona nazov={variant === 'alert' ? 'pozor' : 'info'} />
      <div>
        <p className="upozornenie__titul">{titul}</p>
        <p>{children}</p>
      </div>
    </div>
  );
}
