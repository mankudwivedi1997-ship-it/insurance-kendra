import { whyChoose } from "@/content/site";

export function FeatureGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {whyChoose.map((item) => {
        const Icon = item.icon;

        return (
          <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-blue-50 text-brand-blue">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="text-base font-semibold text-slate-950">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Practical support designed to make insurance decisions clearer and less stressful.
            </p>
          </div>
        );
      })}
    </div>
  );
}
