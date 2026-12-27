import { cn } from "@/lib/utils";

export function StatusBadge({ value }: { value: string }) {
  const normalized = value.toLowerCase();
  const tone =
    normalized.includes("published") || normalized.includes("complete") || normalized.includes("active") || normalized.includes("closed")
      ? "success"
      : normalized.includes("draft") || normalized.includes("missing") || normalized.includes("needs")
        ? "warning"
        : normalized.includes("new")
          ? "info"
          : "neutral";

  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center rounded-md px-2.5 text-xs font-semibold",
        tone === "success" && "bg-emerald-50 text-emerald-700",
        tone === "warning" && "bg-amber-50 text-amber-700",
        tone === "info" && "bg-blue-50 text-brand-blue",
        tone === "neutral" && "bg-slate-100 text-slate-700"
      )}
    >
      {value}
    </span>
  );
}
