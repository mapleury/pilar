import { Bookmark, Check, Copy, Trash2 } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { GlassCard } from "../../../components/ui/GlassCard";
import { SUBJECT_BADGE_TONE } from "../../../data/learningResourcesData";
import type { FormulaItem } from "../../../types/resources";

interface FormulaCardProps {
  formula: FormulaItem;
  isBookmarked: boolean;
  isCopied: boolean;
  canDelete?: boolean;
  onCopy: () => void;
  onToggleBookmark: () => void;
  onDelete?: () => void;
}

export function FormulaCard({
  formula,
  isBookmarked,
  isCopied,
  canDelete = false,
  onCopy,
  onToggleBookmark,
  onDelete,
}: FormulaCardProps) {
  return (
    <article>
      <GlassCard className="flex h-full flex-col justify-between p-5 transition hover:border-slate-300">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={SUBJECT_BADGE_TONE[formula.subject]}>
                {formula.subject}
              </Badge>
              <span className="text-xs font-medium text-slate-500">
                {formula.topic}
              </span>
              {formula.isCustom && <Badge tone="orange">Admin</Badge>}
            </div>
            <button
              type="button"
              onClick={onToggleBookmark}
              aria-label={
                isBookmarked
                  ? `Hapus ${formula.title} dari tersimpan`
                  : `Simpan rumus ${formula.title}`
              }
              aria-pressed={isBookmarked}
              className={`rounded-xl p-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
                isBookmarked
                  ? "bg-[#F97316]/10 text-[#F97316]"
                  : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              }`}
            >
              <Bookmark
                className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`}
              />
            </button>
          </div>

          <h3 className="text-base font-bold text-slate-900">{formula.title}</h3>

          <div className="rounded-2xl border border-slate-200/80 bg-[#F6F8FC] px-4 py-3 font-mono text-sm font-semibold text-[#3B5BDB]">
            {formula.expression}
          </div>

          <p className="text-xs leading-relaxed text-slate-600">
            {formula.variables}
          </p>
          <p className="text-xs leading-relaxed text-slate-500">
            <span className="font-semibold text-slate-700">Tip:</span> {formula.note}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-[#3B5BDB]/40 hover:text-[#3B5BDB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
          >
            {isCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Tersalin
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Salin Rumus
              </>
            )}
          </button>

          {canDelete && onDelete && (
            <button
              type="button"
              onClick={onDelete}
              aria-label={`Hapus rumus kustom ${formula.title}`}
              className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Hapus
            </button>
          )}
        </div>
      </GlassCard>
    </article>
  );
}
