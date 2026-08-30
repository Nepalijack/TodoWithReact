export type Filter = "all" | "active" | "completed";

interface FilterTabsProps {
  value: Filter;
  onChange: (filter: Filter) => void;
}

const OPTIONS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

export default function FilterTabs({ value, onChange }: FilterTabsProps) {
  return (
    <div className="flex justify-center gap-2 text-sm">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={
            value === option.value
              ? "px-3 py-1 rounded-full bg-slate-900 text-white"
              : "px-3 py-1 rounded-full text-slate-600 hover:bg-slate-200"
          }
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
