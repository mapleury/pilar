/** Formula lines, one per row. Used by the lesson formula card and by flashcards so symbols look identical. */
export function MathLines({ lines, className = "" }: { lines: string[]; className?: string }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {lines.map((f) => <li key={f} className="font-mono text-[13px] leading-snug">{f}</li>)}
    </ul>
  );
}
