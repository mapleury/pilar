export function AuthSolarSystem({ className = "h-64 w-64" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 280"
      className={className}
      fill="none"
      role="img"
      aria-label="Ilustrasi tata surya STEM 3D"
    >
      <defs>
        <radialGradient id="planetBlue" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="55%" stopColor="#3B5BDB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </radialGradient>
        <radialGradient id="moonOrange" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FED7AA" />
          <stop offset="60%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#C2410C" />
        </radialGradient>
      </defs>
      <circle cx="140" cy="140" r="112" stroke="#3B5BDB" strokeOpacity="0.18" strokeDasharray="5 6" strokeWidth="1.5" />
      <circle cx="140" cy="140" r="78" stroke="#3B5BDB" strokeOpacity="0.25" strokeDasharray="4 5" strokeWidth="1.5" />
      <ellipse
        cx="140"
        cy="140"
        rx="94"
        ry="30"
        transform="rotate(-22 140 140)"
        stroke="#60A5FA"
        strokeWidth="3"
        strokeOpacity="0.7"
      />
      <circle cx="140" cy="140" r="44" fill="url(#planetBlue)" />
      <circle cx="216" cy="96" r="16" fill="url(#moonOrange)" />
      <g transform="translate(46 184)">
        <polygon points="18,0 36,10 18,20 0,10" fill="#93C5FD" />
        <polygon points="0,10 18,20 18,38 0,28" fill="#3B5BDB" />
        <polygon points="36,10 18,20 18,38 36,28" fill="#60A5FA" />
      </g>
      <circle cx="88" cy="52" r="4.5" fill="#F97316" />
      <circle cx="222" cy="204" r="4" fill="#3B5BDB" />
    </svg>
  );
}
