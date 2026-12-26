export function ProductivityTree({ className = "h-32 w-32" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 140"
      className={className}
      fill="none"
      role="img"
      aria-label="Ilustrasi pohon produktivitas belajar"
    >
      <ellipse cx="70" cy="126" rx="34" ry="6" fill="#E2E8F0" />
      <path d="M48 98H92L86 124H54L48 98Z" fill="#F97316" />
      <rect x="44" y="92" width="52" height="8" rx="4" fill="#EA580C" />
      <rect x="65" y="64" width="10" height="28" rx="4" fill="#92400E" />
      <circle cx="52" cy="58" r="20" fill="#10B981" />
      <circle cx="88" cy="58" r="20" fill="#059669" />
      <circle cx="70" cy="40" r="24" fill="#34D399" />
      <circle cx="80" cy="42" r="4" fill="#FDE68A" />
      <circle cx="58" cy="52" r="3.5" fill="#FED7AA" />
    </svg>
  );
}
