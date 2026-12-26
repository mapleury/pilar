export function HeroMolecule({ className = "h-36 w-36" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      className={className}
      fill="none"
      role="img"
      aria-label="Ilustrasi struktur molekul 3D"
    >
      <defs>
        <radialGradient id="orangeAtom" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FED7AA" />
          <stop offset="55%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#C2410C" />
        </radialGradient>
        <radialGradient id="softAtom" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#FDBA74" />
          <stop offset="100%" stopColor="#EA580C" />
        </radialGradient>
      </defs>
      <line x1="90" y1="90" x2="46" y2="48" stroke="#F97316" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.65" />
      <line x1="90" y1="90" x2="140" y2="54" stroke="#F97316" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.65" />
      <line x1="90" y1="90" x2="62" y2="142" stroke="#F97316" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.65" />
      <line x1="90" y1="90" x2="138" y2="134" stroke="#F97316" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.65" />
      <circle cx="90" cy="90" r="24" fill="url(#orangeAtom)" />
      <circle cx="46" cy="48" r="14" fill="url(#softAtom)" />
      <circle cx="140" cy="54" r="13" fill="url(#softAtom)" />
      <circle cx="62" cy="142" r="15" fill="url(#softAtom)" />
      <circle cx="138" cy="134" r="11" fill="url(#softAtom)" />
    </svg>
  );
}
