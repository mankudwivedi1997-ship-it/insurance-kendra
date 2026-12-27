type AdminPageShellProps = {
  title: string;
  description: string;
  metrics?: { label: string; value: string }[];
};

export function AdminPageShell({ title, description, metrics = [] }: AdminPageShellProps) {
  return (
    <div className="grid gap-4">
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-blue">Admin Dashboard</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">{title}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{description}</p>
      </div>
      {metrics.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">{metric.label}</p>
              <p className="mt-2 text-2xl font-bold text-slate-950">{metric.value}</p>
            </div>
          ))}
        </div>
      ) : null}
      <div className="rounded-lg border border-dashed border-blue-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-slate-950">CMS Module Ready</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Tables, editors, filters, media pickers, publishing controls, and database actions will be connected in the next backend phase.
        </p>
      </div>
    </div>
  );
}
