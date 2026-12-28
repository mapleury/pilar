import type { ReactNode } from "react";
import { BookOpen, Box, Sparkles, Target } from "lucide-react";
import {
  StaggerContainer,
  StaggerItem,
} from "../../../components/ui/MotionPrimitives";
import { HIGHLIGHTS_ITEMS } from "../../../data/landingData";
import type { HighlightItem } from "../../../types/landing";

const ICON_MAP: Record<HighlightItem["iconName"], ReactNode> = {
  box: <Box className="h-4 w-4 text-[#3B5BDB]" />,
  target: <Target className="h-4 w-4 text-[#F97316]" />,
  book: <BookOpen className="h-4 w-4 text-[#3B5BDB]" />,
  sparkles: <Sparkles className="h-4 w-4 text-[#F97316]" />,
};

export function HighlightsStrip() {
  return (
    <section aria-label="Sorotan utama" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <StaggerContainer className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS_ITEMS.map((item) => (
          <StaggerItem key={item.id}>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-3.5 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-md">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                {ICON_MAP[item.iconName]}
              </span>
              <span>{item.label}</span>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
