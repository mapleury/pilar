"use client";

import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SubjectMastery } from "../../types/analytics";
import type { SubjectKey } from "../../types/resources";
import { GlassCard } from "./GlassCard";

const BAR_COLORS: Record<SubjectKey, string> = {
  Matematika: "#3B5BDB",
  Fisika: "#F97316",
  Kimia: "#10B981",
};

interface SubjectAccuracyChartProps {
  items: SubjectMastery[];
  title?: string;
  subtitle?: string;
}

export function SubjectAccuracyChart({
  items,
  title = "Grafik Akurasi per Mata Pelajaran",
  subtitle = "Persentase akurasi rata-rata Matematika, Fisika, dan Kimia",
}: SubjectAccuracyChartProps) {
  return (
    <GlassCard className="rounded-2xl p-5">
      <div className="mb-4 space-y-0.5">
        <h3 className="text-base font-bold text-slate-900">{title}</h3>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>

      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={items}
            margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
          >
            <XAxis
              dataKey="subject"
              tick={{ fill: "#475569", fontSize: 12, fontWeight: 600 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: "#94A3B8", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              unit="%"
            />
            <Tooltip
              cursor={{ fill: "rgba(59, 91, 219, 0.06)" }}
              formatter={(value) => [`${value ?? 0}%`, "Akurasi"]}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #E2E8F0",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="accuracyPercent" radius={[8, 8, 0, 0]} maxBarSize={48}>
              {items.map((entry) => (
                <Cell key={entry.subject} fill={BAR_COLORS[entry.subject]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
