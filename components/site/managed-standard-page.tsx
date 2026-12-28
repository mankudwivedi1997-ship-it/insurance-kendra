import { StandardPage } from "@/components/site/standard-page";
import { publishedPage } from "@/lib/cms/pages";
import { pageContent } from "@/content/site";
import { SectionShell } from "@/components/site/section-shell";
import { ManagedFaqs } from "@/components/site/managed-faqs";
import { CmsSections, replacesTemplate } from "@/components/site/cms-sections";
import { PageHero } from "@/components/site/page-hero";

type Key = "health" | "term" | "motor" | "travel" | "claims";
export async function ManagedStandardPage({ slug, contentKey }: { slug: string; contentKey: Key }) {
  const page = await publishedPage(slug).catch(() => null);
  const fallback = pageContent[contentKey];
  const content = page?.content as { body?: string } | null;
  return <>
    {page && replacesTemplate(page.content)
      ? <PageHero icon={fallback.icon} eyebrow={fallback.eyebrow} title={page.title} description={page.subtitle || fallback.description} />
      : <StandardPage {...fallback} faqs={page?.faqs.length ? [] : "faqs" in fallback ? fallback.faqs : []} {...(page ? { title: page.title, description: page.subtitle || fallback.description } : {})} />}
    {page?.faqs.length ? <ManagedFaqs items={page.faqs} /> : null}
    {content?.body && <SectionShell title="Further guidance"><article className="whitespace-pre-wrap rounded-lg bg-white p-6 leading-8 text-slate-700">{content.body}</article></SectionShell>}
    <CmsSections content={page?.content} />
  </>;
}
