import { Filter, Plus, Search } from "lucide-react";

type AdminToolbarProps = {
  actionLabel: string;
};

export function AdminToolbar({ actionLabel }: AdminToolbarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
      <label className="relative max-w-lg flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input
          className="min-h-11 w-full rounded-md border border-slate-300 pl-10 pr-3 text-sm outline-none focus:border-brand-blue focus:ring-2 focus:ring-blue-100"
          placeholder="Search records"
        />
      </label>
      <div className="flex gap-2">
        <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50">
          <Filter className="h-4 w-4" aria-hidden="true" />
          Filter
        </button>
        <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-brand-blue px-4 text-sm font-semibold text-white hover:bg-blue-800">
          <Plus className="h-4 w-4" aria-hidden="true" />
          {actionLabel}
        </button>
      </div>
    </div>
  );
}
