"use client";

import { treeStageFromXp } from "@/lib/gamification";

export function ProductivityTree({ xp }: { xp: number }) {
  const { stage, maxStage, label } = treeStageFromXp(xp);

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 160 120" className="h-32 w-full max-w-[180px]" role="img" aria-label={`Pohon produktivitas tahap ${stage} dari ${maxStage}: ${label}`}>
        {/* Ground */}
        <ellipse cx="80" cy="108" rx="48" ry="7" fill="#E5E7EB" />
        {stage >= 8 && <circle cx="80" cy="52" r="46" fill="#FEF3C7" opacity="0.55" />}

        {/* Stage 1: Seed */}
        {stage === 1 && (
          <ellipse cx="80" cy="101" rx="7" ry="5" fill="#A66A45" />
        )}

        {/* Stage 2: Sprout */}
        {stage >= 2 && stage < 4 && (
          <>
            <path d="M80 106 Q80 86 80 76" stroke="#4D8B55" strokeWidth="4" strokeLinecap="round" fill="none" />
            <ellipse cx="72" cy="80" rx="9" ry="5" transform="rotate(-25 72 80)" fill="#55B87F" />
            {stage >= 3 && <ellipse cx="88" cy="74" rx="10" ry="5" transform="rotate(22 88 74)" fill="#3F9E6A" />}
          </>
        )}

        {/* Stage 4+: Trunk & Canopy */}
        {stage >= 4 && (
          <>
            <rect x="73" y="60" width="14" height="48" rx="5" fill="#8C583A" />
            {stage >= 5 && (
              <>
                <path d="M77 74 L60 62" stroke="#8C583A" strokeWidth="5" strokeLinecap="round" />
                <path d="M83 72 L100 60" stroke="#8C583A" strokeWidth="5" strokeLinecap="round" />
              </>
            )}
            <circle cx="80" cy="48" r={stage === 4 ? 20 : 25} fill="#3F9E6A" />
            {stage >= 5 && (
              <>
                <circle cx="58" cy="56" r="18" fill="#368F5E" />
                <circle cx="102" cy="56" r="18" fill="#368F5E" />
                <circle cx="80" cy="34" r="21" fill="#55B87F" />
              </>
            )}
            {/* Stage 6+: Blossoms */}
            {stage >= 6 && (
              <>
                <circle cx="66" cy="42" r="4" fill="#FDE68A" />
                <circle cx="94" cy="44" r="4" fill="#FDE68A" />
                <circle cx="80" cy="24" r="4" fill="#FDE68A" />
              </>
            )}
            {/* Stage 7+: Fruits */}
            {stage >= 7 && (
              <>
                <circle cx="62" cy="56" r="4.5" fill="#FC9F6E" />
                <circle cx="97" cy="58" r="4.5" fill="#FC9F6E" />
                <circle cx="82" cy="46" r="4.5" fill="#FC9F6E" />
              </>
            )}
          </>
        )}
      </svg>
      <p className="text-center text-sm font-medium">{label}</p>
      <p className="text-center text-xs text-muted">Tahap {stage} dari {maxStage}</p>
    </div>
  );
}
