export function BrandLogo({ compact = false }) {
  return (
    <span className={`brand-lockup ${compact ? "is-compact" : ""}`}>
      <svg className="brand-symbol" viewBox="0 0 40 40" role="img" aria-label="Логотип Тихоборья">
        <circle cx="20" cy="20" r="18.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10.75 28.75 20 10.5l9.25 18.25" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.5 22.2h9M20 12v17.25" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span className="brand-wordmark">
        <strong>ТИХОБОРЬЕ</strong>
        {compact ? null : <small>ДОМА В ЛЕСУ</small>}
      </span>
    </span>
  );
}
