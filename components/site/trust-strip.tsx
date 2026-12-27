import { CheckCircle2, Clock3, FileCheck2, Headphones, ShieldCheck } from "lucide-react";

const trustItems = [
  { label: "Insurance Guidance", detail: "Health, life, motor and travel", icon: ShieldCheck },
  { label: "Claim Support", detail: "Documents and process clarity", icon: FileCheck2 },
  { label: "Fast Callback", detail: "Speak with a real advisor", icon: Clock3 },
  { label: "Customer First", detail: "Simple, transparent explanations", icon: Headphones }
];

export function TrustStrip() {
  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-3 px-4 py-5 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {trustItems.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.label} className="flex items-start gap-3 rounded-md px-2 py-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-blue-50 text-brand-blue">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-slate-950">{item.label}</h2>
                <p className="mt-1 text-xs leading-5 text-slate-500">{item.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function AssuranceList() {
  return (
    <div className="grid gap-3">
      {["No rushed selling", "Clear policy checks", "Claim document guidance", "India-focused advice"].map((item) => (
        <div key={item} className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          {item}
        </div>
      ))}
    </div>
  );
}
