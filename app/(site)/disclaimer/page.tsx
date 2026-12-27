import { PageHero } from "@/components/site/page-hero";
import { SectionShell } from "@/components/site/section-shell";
import { legalPages } from "@/content/site";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata.disclaimer;

export default function DisclaimerPage() {
  const page = legalPages.disclaimer;

  return (
    <>
      <PageHero icon={page.icon} eyebrow="Disclaimer" title={page.title} description={page.description} />
      <SectionShell title="Important Notice">
        <p className="max-w-3xl rounded-lg border border-slate-200 bg-white p-5 leading-8 text-slate-700">
          {page.description}
        </p>
      </SectionShell>
    </>
  );
}
