export function Icon({ name, size = 22, className = '' }) {
  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    back: <><path d="M19 12H5" /><path d="m11 18-6-6 6-6" /></>,
    plane: <><path d="m22 2-7.4 20-3.8-8.8L2 9.4 22 2Z" /><path d="M22 2 10.8 13.2" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    face: <><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" /><path d="M9 10h.01M15 10h.01M9 15c1.7 1.4 4.3 1.4 6 0" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    people: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2M17 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v2" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.6 2.8-.2-.1a1.7 1.7 0 0 0-1.8.7l-.1.2h-3.2l-.1-.2a1.7 1.7 0 0 0-1.6-1.1 1.7 1.7 0 0 0-1.6 1.1l-.1.2H6.3l-.1-.2a1.7 1.7 0 0 0-1.8-.7l-.2.1-1.6-2.8.1-.1a1.7 1.7 0 0 0 .3-1.9l-.2-.2V9.2l.2-.2a1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.6-2.8.2.1a1.7 1.7 0 0 0 1.8-.7l.1-.2h3.2l.1.2a1.7 1.7 0 0 0 3.2 0l.1-.2h3.2l.1.2a1.7 1.7 0 0 0 1.8.7l.2-.1L20.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9l.2.2v5.6Z" /></>,
    download: <><path d="M12 3v12m-4-4 4 4 4-4" /><path d="M4 17v3h16v-3" /></>,
    document: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v5h4M9 12h6M9 16h6" /></>,
  };
  return <svg aria-hidden="true" focusable="false" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

export function Button({ children, variant = 'primary', icon, className = '', ...props }) {
  return <button className={`button button-${variant} ${className}`} {...props}>{children}{icon && <Icon name={icon} size={19} />}</button>;
}

export function Toggle({ checked, onChange, label, description, disabled = false }) {
  return (
    <label className={`toggle-row ${disabled ? 'is-disabled' : ''}`}>
      <span className="toggle-copy"><strong>{label}</strong>{description && <span>{description}</span>}</span>
      <input type="checkbox" className="toggle-input" checked={checked} onChange={(event) => onChange(event.target.checked)} disabled={disabled} />
      <span className="toggle-visual" aria-hidden="true"><span /></span>
    </label>
  );
}

export function StepHeader({ eyebrow, title, description }) {
  return <div className="step-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="muted">{description}</p>}</div>;
}
