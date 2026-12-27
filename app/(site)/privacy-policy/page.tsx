import { PageHero } from "@/components/site/page-hero";
import { SectionShell } from "@/components/site/section-shell";
import { legalPages } from "@/content/site";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata.privacy;

export default function PrivacyPolicyPage() {
  const page = legalPages["privacy-policy"];

  return (
    <>
      <PageHero icon={page.icon} eyebrow="Legal" title={page.title} description={page.description} />
      <SectionShell title="Policy Summary">
        <p className="max-w-3xl rounded-lg border border-slate-200 bg-white p-5 leading-8 text-slate-700">
          Full legal content will be editable from the CMS, including page title, sections, SEO fields, and update date.
        </p>
      </SectionShell>
    </>
  );
}
