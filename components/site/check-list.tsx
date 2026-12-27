import { CheckCircle2 } from "lucide-react";

export function CheckList({ items }: { items: string[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item} className="flex items-center gap-3 rounded-md border border-slate-200 bg-white px-4 py-3">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
          <span className="text-sm font-medium text-slate-700">{item}</span>
        </div>
      ))}
    </div>
  );
}
