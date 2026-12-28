import { notFound } from "next/navigation";
import { FileText } from "lucide-react";
import { publishedPage } from "@/lib/cms/pages";
import { PageHero } from "@/components/site/page-hero";
import { SectionShell } from "@/components/site/section-shell";

export async function CmsPage({ slug }: { slug: string }) {
  const page = await publishedPage(slug).catch(() => null);
  if (!page) notFound();
  const content = page.content as { body?: string } | null;
  return <>
    <PageHero icon={FileText} eyebrow="Insurance Kendra" title={page.title} description={page.subtitle || ""} />
    <SectionShell title={page.title}>
      <article className="whitespace-pre-wrap rounded-lg bg-white p-6 leading-8 text-slate-700">{content?.body || ""}</article>
    </SectionShell>
  </>;
}
