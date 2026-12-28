"use client";

import { useRouter } from "next/navigation";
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
    <div className="min-h-screen bg-[#F6F8FC]">
      <Shell route="library" go={handleShellGo}>
        <PageTransition>
          <main className="mx-auto max-w-6xl space-y-6 px-4 pb-16 pt-6 sm:px-6">
          <header className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Rumus &amp; Video
            </h1>
            <p className="text-sm text-slate-600">
              Pustaka rumus inti dan video ringkas Matematika, Fisika, serta Kimia untuk persiapan TKA.
            </p>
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
                  onCopy={() => void state.copyFormula(formula)}
                  onToggleBookmark={() => void state.toggleBookmark(formula.id)}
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
                  onSelect={() => state.setActiveVideo(video)}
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
