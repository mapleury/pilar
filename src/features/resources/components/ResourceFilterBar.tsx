import { Bookmark, BookOpen, PlayCircle, Search } from "lucide-react";
import { SelectableChip } from "../../../components/ui/SelectableChip";
import { SUBJECT_FILTERS } from "../../../data/learningResourcesData";
import type { ResourceTab, SubjectFilter } from "../../../types/resources";

interface ResourceFilterBarProps {
  activeTab: ResourceTab;
  searchQuery: string;
  selectedSubject: SubjectFilter;
  onlyBookmarked: boolean;
  bookmarkCount: number;
  onTabChange: (tab: ResourceTab) => void;
  onSearchChange: (value: string) => void;
  onSubjectChange: (subject: SubjectFilter) => void;
  onToggleOnlyBookmarked: () => void;
}

export function ResourceFilterBar({
  activeTab,
  searchQuery,
  selectedSubject,
  onlyBookmarked,
  bookmarkCount,
  onTabChange,
  onSearchChange,
  onSubjectChange,
  onToggleOnlyBookmarked,
}: ResourceFilterBarProps) {
  return (
    <section
      aria-label="Filter pustaka rumus dan video"
      className="space-y-4 rounded-3xl border border-slate-200/90 bg-white/85 p-5 shadow-sm backdrop-blur-md"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Jenis materi"
          className="inline-flex rounded-2xl border border-slate-200 bg-slate-100/80 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "formulas"}
            onClick={() => onTabChange("formulas")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === "formulas"
                ? "bg-[#3B5BDB] text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            Pustaka Rumus
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "videos"}
            onClick={() => onTabChange("videos")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === "videos"
                ? "bg-[#3B5BDB] text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <PlayCircle className="h-4 w-4" />
            Video Belajar
          </button>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <label htmlFor="resource-search" className="sr-only">
            Cari rumus, topik, atau materi
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id="resource-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari rumus, topik, atau materi..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3B5BDB] focus:outline-none focus:ring-4 focus:ring-[#3B5BDB]/15"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {SUBJECT_FILTERS.map((subject) => (
            <SelectableChip
              key={subject}
              label={subject}
              selected={selectedSubject === subject}
              onClick={() => onSubjectChange(subject)}
            />
          ))}
        </div>

        {activeTab === "formulas" && (
          <button
            type="button"
            onClick={onToggleOnlyBookmarked}
            aria-pressed={onlyBookmarked}
            className={`inline-flex items-center gap-1.5 rounded-2xl border px-3.5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
              onlyBookmarked
                ? "border-[#F97316] bg-[#F97316]/10 text-[#EA580C]"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${onlyBookmarked ? "fill-current" : ""}`} />
            Tersimpan ({bookmarkCount})
          </button>
        )}
      </div>
    </section>
  );
}
