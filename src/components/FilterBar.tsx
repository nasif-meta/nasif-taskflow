import { Search, ArrowUpDown } from "lucide-react";
import type { FilterType, SortType } from "../types";

interface FilterBarProps {
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  sort: SortType;
  setSort: (s: SortType) => void;
  search: string;
  setSearch: (s: string) => void;
  count: number;
}

const filters: { label: string; value: FilterType }[] = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Completed", value: "completed" },
  { label: "Today", value: "today" },
  { label: "Upcoming", value: "upcoming" },
];

const sorts: { label: string; value: SortType }[] = [
  { label: "Newest", value: "newest" },
  { label: "Priority", value: "priority" },
  { label: "Due Date", value: "dueDate" },
  { label: "Oldest", value: "oldest" },
];

export default function FilterBar({ filter, setFilter, sort, setSort, search, setSearch, count }: FilterBarProps) {
  return (
    <div className="glass-card p-4 space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="glass-input w-full pl-10 pr-4 py-2.5 text-sm"
          />
        </div>

        {/* Sort */}
        <div className="relative">
          <ArrowUpDown size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortType)}
            className="glass-input pl-10 pr-4 py-2.5 text-sm appearance-none cursor-pointer min-w-[140px]"
          >
            {sorts.map((s) => (
              <option key={s.value} value={s.value} className="bg-[#161628]">{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 ${
              filter === f.value
                ? "bg-gradient-to-r from-accent-indigo to-accent-purple text-white shadow-lg shadow-accent-indigo/20"
                : "bg-white/[0.04] text-slate-400 hover:bg-white/[0.06] hover:text-slate-200 border border-white/[0.06]"
            }`}
          >
            {f.label}
          </button>
        ))}
        <span className="ml-auto text-xs text-slate-500 self-center">{count} tasks</span>
      </div>
    </div>
  );
}
