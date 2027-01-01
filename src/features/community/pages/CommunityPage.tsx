"use client";

import { useRouter } from "next/navigation";
import { Hash, Megaphone, Search } from "lucide-react";
import { Shell } from "@/components/Shell";
import { GlassCard } from "../../../components/ui/GlassCard";
import { PageTransition } from "../../../components/ui/MotionPrimitives";
import { ChannelSidebar } from "../components/ChannelSidebar";
import { MessageCard } from "../components/MessageCard";
import { MessageComposer } from "../components/MessageComposer";
import { useCommunity } from "../hooks/useCommunity";

export function CommunityPage() {
  const router = useRouter();
  const state = useCommunity();

  const handleShellGo = (routeId: string) => {
    router.push(routeId === "home" ? "/dasbor" : `/dasbor#${routeId}`);
  };

  const ChannelIcon =
    state.activeChannel.category === "admin-only" ? Megaphone : Hash;

  return (
    <div className="pilar-surface pilar-grid-bg min-h-screen">
      <Shell route="community" go={handleShellGo}>
        <PageTransition>
          <main className="mx-auto max-w-6xl space-y-5 px-4 pb-24 pt-6 sm:px-6">
          <header className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Komunitas Pilar
            </h1>
            <p className="text-sm text-[#64748B]">
              Ikuti pengumuman resmi, tantangan mingguan, dan diskusi soal STEM bersama pelajar lain.
            </p>
          </header>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
            <ChannelSidebar
              activeChannelId={state.activeChannel.id}
              onSelectChannel={state.handleChannelChange}
            />

            <section
              aria-label={`Kanal ${state.activeChannel.name}`}
              className="flex-1 space-y-4"
            >
              <GlassCard className="flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
                <div className="space-y-0.5">
                  <h2 className="flex items-center gap-1.5 text-base font-bold text-slate-900">
                    <ChannelIcon className="h-4 w-4 text-[#3B5BDB]" />
                    {state.activeChannel.name}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {state.activeChannel.description}
                  </p>
                </div>

                <div className="relative w-full sm:w-64">
                  <label htmlFor="channel-search" className="sr-only">
                    Cari pesan di kanal ini
                  </label>
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="channel-search"
                    type="search"
                    value={state.searchQuery}
                    onChange={(e) => state.setSearchQuery(e.target.value)}
                    placeholder={`Cari di #${state.activeChannel.name}...`}
                    className="w-full rounded-xl border border-slate-200 bg-[#F6F8FC] py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#3B5BDB] focus:bg-white focus:outline-none"
                  />
                </div>
              </GlassCard>

              <MessageComposer
                channelName={state.activeChannel.name}
                canPost={state.canPost}
                onSubmit={state.submitPost}
              />

              {state.channelPosts.length === 0 ? (
                <GlassCard className="rounded-2xl p-8 text-center">
                  <p className="text-sm text-slate-500">
                    Belum ada kiriman yang cocok di kanal #{state.activeChannel.name}.
                  </p>
                </GlassCard>
              ) : (
                <div className="space-y-3">
                  {state.channelPosts.map((post) => (
                    <MessageCard
                      key={post.id}
                      post={post}
                      canReply={state.canReply}
                      canDelete={state.canDeletePost(post)}
                      onReply={state.submitReply}
                      onDelete={state.removePost}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
          </main>
        </PageTransition>
      </Shell>
    </div>
  );
}
