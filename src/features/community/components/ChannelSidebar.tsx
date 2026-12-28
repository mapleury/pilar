import { Hash, Megaphone } from "lucide-react";
import {
  CHANNEL_CATEGORY_LABELS,
  COMMUNITY_CHANNELS,
} from "../../../data/communityData";
import type { ChannelCategory, ChannelId } from "../../../types/community";

const CATEGORIES: ChannelCategory[] = ["admin-only", "student-forum"];

interface ChannelSidebarProps {
  activeChannelId: ChannelId;
  onSelectChannel: (id: ChannelId) => void;
}

export function ChannelSidebar({
  activeChannelId,
  onSelectChannel,
}: ChannelSidebarProps) {
  return (
    <>
      <div className="lg:hidden">
        <label htmlFor="mobile-channel-select" className="sr-only">
          Pilih kanal komunitas
        </label>
        <select
          id="mobile-channel-select"
          value={activeChannelId}
          onChange={(e) => onSelectChannel(e.target.value as ChannelId)}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 focus:border-[#3B5BDB] focus:outline-none"
        >
          {CATEGORIES.map((category) => (
            <optgroup key={category} label={CHANNEL_CATEGORY_LABELS[category]}>
              {COMMUNITY_CHANNELS.filter((ch) => ch.category === category).map(
                (channel) => (
                  <option key={channel.id} value={channel.id}>
                    #{channel.name}
                  </option>
                )
              )}
            </optgroup>
          ))}
        </select>
      </div>

      <aside
        aria-label="Daftar kanal komunitas"
        className="hidden w-60 shrink-0 rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-sm backdrop-blur-md lg:block"
      >
        <div className="space-y-5">
          {CATEGORIES.map((category) => (
            <div key={category} className="space-y-1">
              <p className="px-2.5 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {CHANNEL_CATEGORY_LABELS[category]}
              </p>
              {COMMUNITY_CHANNELS.filter((ch) => ch.category === category).map(
                (channel) => {
                  const isActive = channel.id === activeChannelId;
                  const Icon = category === "admin-only" ? Megaphone : Hash;
                  return (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => onSelectChannel(channel.id)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
                        isActive
                          ? "bg-[#3B5BDB] text-white shadow-sm"
                          : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{channel.name}</span>
                    </button>
                  );
                }
              )}
            </div>
          ))}
        </div>
      </aside>
    </>
  );
}
