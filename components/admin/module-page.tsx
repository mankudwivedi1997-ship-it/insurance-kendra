import { AdminTable } from "@/components/admin/admin-table";
import { AdminToolbar } from "@/components/admin/admin-toolbar";

type ModulePageProps = {
  eyebrow: string;
  title: string;
  description: string;
  action: string;
  columns: string[];
  rows: string[][];
};

export function ModulePage({ eyebrow, title, description, action, columns, rows }: ModulePageProps) {
  return (
    <div className="grid gap-4">
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-blue">{eyebrow}</p>
        <div className="mt-2 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-950 sm:text-3xl">{title}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{description}</p>
          </div>
        </div>
      </section>
      <AdminToolbar actionLabel={action} />
      <AdminTable columns={columns} rows={rows} />
    </div>
  );
}
