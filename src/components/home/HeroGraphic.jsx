export default function HeroGraphic() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <svg viewBox="0 0 420 300" fill="none" xmlns="http://w3.org">
        <rect x="20" y="20" width="380" height="260" rx="20" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="2" />
        <rect x="44" y="42" width="110" height="10" rx="5" fill="#DBEAFE" />
        <circle cx="352" cy="47" r="6" fill="#10B981" />
        <circle cx="372" cy="47" r="6" fill="#3B82F6" />

        {/* Top Paper Tray */}
        <path d="M135 72H285V118H135V72Z" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" />
        <line x1="158" y1="88" x2="262" y2="88" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
        <line x1="158" y1="101" x2="235" y2="101" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />

        {/* Printer Body */}
        <rect x="85" y="114" width="250" height="92" rx="14" fill="#1D4ED8" />
        <rect x="102" y="128" width="216" height="22" rx="6" fill="#1E40AF" />
        <circle cx="296" cy="139" r="5" fill="#34D399" />
        <rect x="118" y="135" width="76" height="8" rx="4" fill="#93C5FD" />

        {/* Output Paper */}
        <rect x="130" y="176" width="160" height="74" rx="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
        <line x1="152" y1="196" x2="268" y2="196" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
        <line x1="152" y1="212" x2="245" y2="212" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" />
        <line x1="152" y1="228" x2="215" y2="228" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />

        {/* Status Badge */}
        <rect x="255" y="218" width="118" height="36" rx="18" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
        <circle cx="275" cy="236" r="5" fill="#10B981" />
        <text x="288" y="240" fill="#065F46" fontSize="12" fontWeight="700" fontFamily="sans-serif">
          Ready • Wi-Fi
        </text>
      </svg>
    </div>
  );
}
