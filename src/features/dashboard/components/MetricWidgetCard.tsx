import type { ReactNode } from "react";

interface MetricWidgetCardProps {
  title: string;
  meta?: string;
  wide?: boolean;
  dataTour?: string;
  children: ReactNode;
}

export function MetricWidgetCard({
  title,
  meta,
  wide = false,
  dataTour,
  children,
}: MetricWidgetCardProps) {
  return (
    <section
      data-tour={dataTour}
      className={`flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-sm shadow-slate-900/[0.03] transition duration-200 hover:border-slate-300/90 ${
        wide ? "sm:col-span-2" : ""
      }`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-slate-900">{title}</h2>
        {meta && (
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
            {meta}
          </span>
        )}
      </div>
      <div className="flex-1">{children}</div>
    </section>
  );
}
