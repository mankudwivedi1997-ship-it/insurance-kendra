import { PageHero } from "@/components/site/page-hero";
import { SectionShell } from "@/components/site/section-shell";
import { pageContent } from "@/content/site";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata.about;

export default function AboutPage() {
  const page = pageContent.about;

  return (
    <>
      <PageHero icon={page.icon} eyebrow={page.eyebrow} title={page.title} description={page.description} />
      <SectionShell title="Our Direction" description="Insurance Kendra is built around clarity, practical guidance, and customer support.">
        <div className="grid gap-4 md:grid-cols-2">
          {page.sections.map((section) => (
            <article key={section.title} className="rounded-lg border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-semibold text-slate-950">{section.title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{section.body}</p>
            </article>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
