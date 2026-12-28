import { PageHero } from "@/components/site/page-hero";
import { SectionShell } from "@/components/site/section-shell";
import { legalPages } from "@/content/site";
import { managedMetadata, publishedPage } from "@/lib/cms/pages";
import { publicPageMetadata } from "@/lib/seo/metadata";
import { CmsSections } from "@/components/site/cms-sections";

type LegalSlug = "privacy-policy" | "terms-conditions" | "disclaimer";
const metadata = {
  "privacy-policy": publicPageMetadata.privacy,
  "terms-conditions": publicPageMetadata.terms,
  disclaimer: publicPageMetadata.disclaimer
};

export function legalMetadata(slug: LegalSlug) {
  return managedMetadata(slug, metadata[slug]);
}

export async function ManagedLegalPage({ slug }: { slug: LegalSlug }) {
  const fallback = legalPages[slug];
  const page = await publishedPage(slug).catch(() => null);
  const body = (page?.content as { body?: string } | null)?.body;
  return <>
    <PageHero icon={fallback.icon} eyebrow="Legal" title={page?.title || fallback.title} description={page?.subtitle || fallback.description} />
    <SectionShell title={page?.title || fallback.title}>
      <article className="max-w-3xl whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-5 leading-8 text-slate-700">
        {body || (slug === "disclaimer" ? fallback.description : "This page is being prepared. Please contact Insurance Kendra for further information.")}
      </article>
    </SectionShell>
    <CmsSections content={page?.content} />
  </>;
}
