import { PageHero } from "@/components/site/page-hero";
import { SectionShell } from "@/components/site/section-shell";
import { legalPages } from "@/content/site";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata.terms;

export default function TermsConditionsPage() {
  const page = legalPages["terms-conditions"];

  return (
    <>
      <PageHero icon={page.icon} eyebrow="Legal" title={page.title} description={page.description} />
      <SectionShell title="Terms Summary">
        <p className="max-w-3xl rounded-lg border border-slate-200 bg-white p-5 leading-8 text-slate-700">
          Full terms and conditions will be editable from the CMS with structured content sections.
        </p>
      </SectionShell>
    </>
  );
}
