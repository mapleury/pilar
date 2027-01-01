/** Faint drifting dots behind admin pages. */
export function Sparks() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      <style>{`@keyframes rise{to{transform:translateY(-110vh)}}@media(prefers-reduced-motion:reduce){.spark{animation:none!important}}`}</style>
      {Array.from({ length: 28 }, (_, i) => (
        <span key={i} className="spark absolute h-1.5 w-1.5 rounded-sm" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100 + 10}%`, background: i % 3 ? "#3B5BDB" : "#F97316", opacity: 0.18, animation: `rise ${18 + (i % 7) * 4}s linear ${-i * 2}s infinite` }} />
      ))}
    </div>
  );
}
