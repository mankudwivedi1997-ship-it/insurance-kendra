import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/db/prisma";
import { LeadEditor } from "@/components/admin/lead-editor";
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const lead = await prisma.lead.findUnique({ where: { id: (await params).id } });
  if (!lead) notFound();
  return <section className="grid gap-4 rounded-lg bg-white p-5">
    <Link href="/admin/leads">Back to leads</Link>
    <h1 className="text-2xl font-bold">{lead.name}</h1>
    <dl className="grid gap-2 text-sm">
      {Object.entries({ Mobile: lead.mobile, Email: lead.email, City: lead.city, Type: lead.insuranceType, Source: lead.source, Message: lead.message, "Selected plan": lead.selectedPlanId }).map(([key, value]) =>
        <div key={key}><dt className="font-semibold">{key}</dt><dd className="whitespace-pre-wrap">{value || "-"}</dd></div>)}
    </dl>
    <LeadEditor id={lead.id} status={lead.status} notes={lead.staffNotes || ""} followUpAt={lead.followUpAt?.toISOString().slice(0, 16) || ""} />
  </section>;
}
