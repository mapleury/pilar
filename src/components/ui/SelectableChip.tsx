interface SelectableChipProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

export function SelectableChip({
  label,
  selected,
  onClick,
}: SelectableChipProps) {
  const stateClasses = selected
    ? "border-[#3B5BDB] bg-[#3B5BDB] text-white shadow-sm shadow-[#3B5BDB]/20"
    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`rounded-2xl border px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] focus-visible:ring-offset-2 ${stateClasses}`}
    >
      {label}
    </button>
  );
}
