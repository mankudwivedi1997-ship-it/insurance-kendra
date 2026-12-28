import Link from "next/link";
import { prisma } from "@/lib/db/prisma";
import { LeadEditor } from "@/components/admin/lead-editor";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin Leads", "Manage Insurance Kendra inquiries and leads.");

export default async function AdminLeadsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const requested = Number((await searchParams).page || 1);
  const page = Number.isSafeInteger(requested) && requested > 0 ? Math.min(requested, 100000) : 1;
  const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" }, skip: (page - 1) * 25, take: 26 }).catch(() => null);
  return (
    <div className="grid gap-4">
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-950">Customer Leads</h1>
        {!leads ? <p className="mt-3 text-slate-600">Database unavailable. Check your hosting database connection.</p> :
          leads.length === 0 ? <p className="mt-3 text-slate-600">No inquiries have been received yet.</p> :
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b"><th className="p-3">Name</th><th className="p-3">Mobile</th><th className="p-3">Insurance</th><th className="p-3">Date</th></tr></thead>
              <tbody>{leads.slice(0, 25).map(lead => <tr key={lead.id} className="border-b border-slate-100 align-top"><td className="p-3"><Link className="text-brand-blue underline" href={"/admin/leads/" + lead.id}>{lead.name}</Link></td><td className="p-3">{lead.mobile}</td><td className="p-3">{lead.insuranceType || "-"}</td><td className="p-3">{lead.createdAt.toLocaleDateString("en-IN")}</td><td className="p-3"><LeadEditor id={lead.id} status={lead.status} notes={lead.staffNotes || ""} followUpAt={lead.followUpAt ? lead.followUpAt.toISOString().slice(0, 16) : ""} /></td></tr>)}</tbody>
            </table>
          </div>}
        <nav className="mt-4 flex gap-4 text-sm text-brand-blue">
          {page > 1 && <Link href={"/admin/leads?page=" + (page - 1)}>Previous</Link>}
          <span>Page {page}</span>
          {leads && leads.length > 25 && <Link href={"/admin/leads?page=" + (page + 1)}>Next</Link>}
        </nav>
      </section>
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
