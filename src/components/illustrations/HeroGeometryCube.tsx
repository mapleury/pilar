export function HeroGeometryCube({ className = "h-44 w-44" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      role="img"
      aria-label="Ilustrasi kubus geometri 3D"
    >
      <defs>
        <linearGradient id="cubeTop" x1="40" y1="30" x2="160" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#93C5FD" stopOpacity="0.9" />
          <stop offset="1" stopColor="#3B5BDB" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="cubeLeft" x1="40" y1="75" x2="100" y2="165" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B5BDB" stopOpacity="0.85" />
          <stop offset="1" stopColor="#1E3A8A" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id="cubeRight" x1="100" y1="75" x2="160" y2="165" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60A5FA" stopOpacity="0.75" />
          <stop offset="1" stopColor="#3B5BDB" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <ellipse
        cx="100"
        cy="106"
        rx="82"
        ry="28"
        transform="rotate(-18 100 106)"
        stroke="#3B5BDB"
        strokeWidth="1.6"
        strokeDasharray="5 5"
        strokeOpacity="0.45"
      />
      <polygon points="100,40 156,72 100,104 44,72" fill="url(#cubeTop)" stroke="#3B5BDB" strokeWidth="1.5" />
      <polygon points="44,72 100,104 100,164 44,132" fill="url(#cubeLeft)" stroke="#3B5BDB" strokeWidth="1.5" />
      <polygon points="156,72 100,104 100,164 156,132" fill="url(#cubeRight)" stroke="#3B5BDB" strokeWidth="1.5" />
      <line x1="100" y1="40" x2="100" y2="100" stroke="white" strokeOpacity="0.5" strokeDasharray="3 3" />
      <circle cx="172" cy="82" r="5" fill="#F97316" />
      <circle cx="32" cy="126" r="4" fill="#3B5BDB" />
    </svg>
  );
}
