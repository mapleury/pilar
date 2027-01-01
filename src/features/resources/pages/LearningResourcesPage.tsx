"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Shell } from "@/components/Shell";
import { Button } from "../../../components/ui/Button";
import { GlassCard } from "../../../components/ui/GlassCard";
import { PageTransition } from "../../../components/ui/MotionPrimitives";
import { FormulaCard } from "../components/FormulaCard";
import { ResourceFilterBar } from "../components/ResourceFilterBar";
import { VideoCard } from "../components/VideoCard";
import { VideoPlayerModal } from "../components/VideoPlayerModal";
import { useLearningResources } from "../hooks/useLearningResources";

export function LearningResourcesPage() {
  const router = useRouter();
  const state = useLearningResources();

  const handleShellGo = (routeId: string) => {
    router.push(routeId === "home" ? "/dasbor" : `/dasbor#${routeId}`);
  };

  const isEmpty =
    state.activeTab === "formulas"
      ? state.formulas.length === 0
      : state.videos.length === 0;

  return (
    <div className="pilar-surface pilar-dash min-h-screen">
      <Shell route="library" go={handleShellGo}>
        <PageTransition>
          <main className="mx-auto max-w-6xl space-y-6 px-4 pb-24 pt-6 sm:px-6">
            <header className="relative flex min-h-[9rem] flex-wrap items-center justify-between gap-3 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-t from-blue-100 via-blue-50 to-white p-5 sm:p-7">
              <img src="/assets/banner.svg" alt="" aria-hidden className="pointer-events-none absolute -bottom-12 right-4 hidden h-56 opacity-90 md:block" />
              <div className="relative max-w-md space-y-1">
                <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                  Rumus &amp; Video
                </h1>
                <p className="text-sm text-[#64748B]">
                  {state.isAdmin
                    ? "Pratinjau pustaka siswa — tambah atau hapus rumus & video langsung untuk kelas."
                    : "Pustaka rumus inti dan video ringkas Matematika, Fisika, serta Kimia untuk persiapan TKA."}
                </p>
              </div>

              {state.isAdmin && (
                <Link
                  href="/admin?tab=content"
                  className="inline-flex items-center gap-1.5 relative rounded-full bg-[#3B5BDB] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#2F4AC2] sm:text-sm"
                >
                  <Plus className="h-4 w-4" />
                  Tambah Rumus / Video
                </Link>
              )}
            </header>

            <ResourceFilterBar
              activeTab={state.activeTab}
              searchQuery={state.searchQuery}
              selectedSubject={state.selectedSubject}
              onlyBookmarked={state.onlyBookmarked}
              bookmarkCount={state.bookmarkedIds.length}
              onTabChange={state.setActiveTab}
              onSearchChange={state.setSearchQuery}
              onSubjectChange={state.setSelectedSubject}
              onToggleOnlyBookmarked={() =>
                state.setOnlyBookmarked((prev) => !prev)
              }
            />

            {isEmpty ? (
              <GlassCard className="p-10 text-center">
                <p className="text-sm font-medium text-slate-600">
                  Tidak ada materi yang sesuai dengan pencarian atau filter saat ini.
                </p>
                <div className="mt-4">
                  <Button variant="secondary" size="sm" onClick={state.resetFilters}>
                    Reset filter
                  </Button>
                </div>
              </GlassCard>
            ) : state.activeTab === "formulas" ? (
              <section
                aria-label="Daftar rumus STEM"
                className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
              >
                {state.formulas.map((formula) => (
                  <FormulaCard
                    key={formula.id}
                    formula={formula}
                    isBookmarked={state.bookmarkedIds.includes(formula.id)}
                    isCopied={state.copiedId === formula.id}
                    canDelete={state.isAdmin && Boolean(formula.isCustom)}
                    onCopy={() => void state.copyFormula(formula)}
                    onToggleBookmark={() => void state.toggleBookmark(formula.id)}
                    onDelete={() => void state.removeCustomFormula(formula.id)}
                  />
                ))}
              </section>
            ) : (
              <section
                aria-label="Daftar video belajar"
                className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
              >
                {state.videos.map((video) => (
                  <VideoCard
                    key={video.id}
                    video={video}
                    isWatched={state.watchedIds.includes(video.id)}
                    canDelete={state.isAdmin && Boolean(video.isCustom)}
                    onSelect={() => state.setActiveVideo(video)}
                    onDelete={() => void state.removeCustomVideo(video.id)}
                  />
                ))}
              </section>
            )}
          </main>
        </PageTransition>
      </Shell>

      {state.activeVideo && (
        <VideoPlayerModal
          video={state.activeVideo}
          isWatched={state.watchedIds.includes(state.activeVideo.id)}
          onToggleWatched={() => void state.toggleWatched(state.activeVideo!.id)}
          onClose={() => state.setActiveVideo(null)}
        />
      )}
    </div>
  );
}
