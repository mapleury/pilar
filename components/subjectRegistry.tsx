"use client";

import dynamic from "next/dynamic";
import type { ComponentType, ReactNode } from "react";
import type { SubjectId } from "@/lib/data";

/**
 * Everything the UI needs to know about a subject, in one place.
 * Adding a subject: add it to lib/data.ts, then add one entry here (TypeScript flags a missing one).
 */
export interface SubjectUi {
  label: string; // short name for the header and chips
  icon: ReactNode; // SVG paths drawn inside a 24x24 viewBox
  Viz: ComponentType<{ topic: number }>; // 3D scene, loaded only when needed
}

const Loading = () => (
  <div className="flex h-[360px] items-center justify-center rounded-3xl border border-line bg-soft text-sm text-muted sm:h-[440px]">Memuat model 3D…</div>
);

export const subjectUi: Record<SubjectId, SubjectUi> = {
  geometry: {
    label: "Geometri",
    icon: <><path d="M12 3 3 8l9 5 9-5-9-5Z" /><path d="M3 8v8l9 5 9-5V8M12 13v8" /></>,
    Viz: dynamic(() => import("./viz/GeometryViz"), { ssr: false, loading: Loading }),
  },
  algebra: {
    label: "Aljabar",
    icon: <><path d="M3 20h18M4 4v16" /><path d="M5 17c4 0 5-12 9-12s3 9 6 9" /></>,
    Viz: dynamic(() => import("./viz/AlgebraViz"), { ssr: false, loading: Loading }),
  },
  trigonometry: {
    label: "Trigonometri",
    icon: <><path d="M4 20V6l13 14H4Z" /><path d="M4 15a5 5 0 0 1 3 4" /></>,
    Viz: dynamic(() => import("./viz/TrigViz"), { ssr: false, loading: Loading }),
  },
  statistics: {
    label: "Statistika",
    icon: <><path d="M5 20V11M12 20V4M19 20v-6" /></>,
    Viz: dynamic(() => import("./viz/StatsViz"), { ssr: false, loading: Loading }),
  },
  physics: {
    label: "Fisika",
    icon: <><circle cx="12" cy="12" r="1.6" /><ellipse cx="12" cy="12" rx="9" ry="3.8" /><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" /></>,
    Viz: dynamic(() => import("./viz/PhysicsViz"), { ssr: false, loading: Loading }),
  },
  chemistry: {
    label: "Kimia",
    icon: <><path d="M9 3h6M10 3v6l-5 10a1.5 1.5 0 0 0 1.4 2h11.2a1.5 1.5 0 0 0 1.4-2L14 9V3M7.5 15h9" /></>,
    Viz: dynamic(() => import("./viz/KimiaViz"), { ssr: false, loading: Loading }),
  },
};
