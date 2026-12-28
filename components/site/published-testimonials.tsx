import { prisma } from "@/lib/db/prisma";
import { SectionShell } from "@/components/site/section-shell";
import { databaseConfigured } from "@/lib/db/configured";
export async function PublishedTestimonials() {
  if (!databaseConfigured()) return null;
  const items = await prisma.testimonial.findMany({ where: { status: "PUBLISHED" }, take: 3, orderBy: { updatedAt: "desc" } }).catch(() => []);
  if (!items.length) return null;
  return <SectionShell tone="gray" eyebrow="Customer feedback" title="Customer experiences">
    <div className="grid gap-4 md:grid-cols-3">{items.map(item => <article key={item.id} className="rounded-lg border bg-white p-5">
      <p className="leading-7 text-slate-700">{item.message}</p>
      <p className="mt-4 font-semibold">{item.name}</p>
      {item.designation && <p className="text-sm text-slate-500">{item.designation}</p>}
    </article>)}</div>
  </SectionShell>;
}
