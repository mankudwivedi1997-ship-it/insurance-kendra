import Link from "next/link";
import { ModulePage } from "@/components/admin/module-page";
import { adminModules } from "@/content/admin";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin Leads", "Manage Insurance Kendra inquiries and leads.");

export default function AdminLeadsPage() {
  return (
    <div className="grid gap-4">
      <ModulePage {...adminModules.leads} />
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-slate-950">Lead Export</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Download all customer inquiries, comparison requests, selected plan IDs, budget, city and insurance type details as a CSV file.
        </p>
        <Link
          href="/api/admin/leads?export=csv&limit=100"
          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-md bg-brand-blue px-5 text-sm font-bold text-white hover:bg-blue-700"
        >
          Export Leads CSV
        </Link>
      </section>
    </div>
  );
}
