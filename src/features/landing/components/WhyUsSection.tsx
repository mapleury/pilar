import type { ReactNode } from "react";
import { Box, Compass, TrendingUp } from "lucide-react";
import { GlassCard } from "../../../components/ui/GlassCard";
import {
  FadeInView,
  StaggerContainer,
  StaggerItem,
} from "../../../components/ui/MotionPrimitives";
import { WHY_US_ITEMS } from "../../../data/landingData";
import type { WhyUsItem } from "../../../types/landing";

const ICON_MAP: Record<WhyUsItem["iconName"], ReactNode> = {
  cube: <Box className="h-5 w-5" />,
  compass: <Compass className="h-5 w-5" />,
  trending: <TrendingUp className="h-5 w-5" />,
};

const TONE_MAP: Record<WhyUsItem["accentTone"], string> = {
  blue: "bg-[#3B5BDB]/10 text-[#3B5BDB]",
  orange: "bg-[#F97316]/10 text-[#F97316]",
  emerald: "bg-emerald-500/10 text-emerald-600",
};

export function WhyUsSection() {
  return (
    <section
      id="keunggulan"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6"
    >
      <FadeInView className="mb-8 space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-[#3B5BDB]">
          01 / KEUNGGULAN
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Kenapa Pilar?
        </h2>
      </FadeInView>

      <StaggerContainer className="grid gap-5 md:grid-cols-3">
        {WHY_US_ITEMS.map((item) => (
          <StaggerItem key={item.id}>
            <GlassCard className="flex h-full flex-col gap-4 p-6 transition hover:-translate-y-0.5 hover:shadow-md">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-2xl ${TONE_MAP[item.accentTone]}`}
              >
                {ICON_MAP[item.iconName]}
              </div>
              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
