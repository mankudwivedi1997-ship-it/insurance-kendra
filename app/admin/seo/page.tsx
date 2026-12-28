import Link from "next/link";
import { prisma } from "@/lib/db/prisma";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin SEO Settings", "Manage metadata, schema, sitemap and robots settings.");

export default async function AdminSeoPage() {
  const pages = await prisma.page.findMany({ include: { seo: true } }).catch(() => null);
  return <section className="grid gap-4 rounded-lg bg-white p-5">
    <h1 className="text-2xl font-bold">SEO Overview</h1>
    <p>Edit page metadata in Page Management and article metadata in Blog Management.</p>
    <Link href="/admin/pages" className="text-brand-blue underline">Manage pages</Link>
    <Link href="/admin/blogs" className="text-brand-blue underline">Manage blogs</Link>
    {!pages ? <p>Database unavailable.</p> : pages.map(p => <div key={p.id} className="border-b py-2">
      <p className="font-semibold">{p.title}</p><p>{p.seo?.title || "SEO title not set"}</p>
    </div>)}
    <a href="/sitemap.xml" className="text-brand-blue underline">View sitemap</a>
    <a href="/robots.txt" className="text-brand-blue underline">View robots.txt</a>
  </section>;
}
