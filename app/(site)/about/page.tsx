import { PageHero } from "@/components/site/page-hero";
import { SectionShell } from "@/components/site/section-shell";
import { pageContent } from "@/content/site";
import { publicPageMetadata } from "@/lib/seo/metadata";
import { publishedPage, managedMetadata } from "@/lib/cms/pages";
import { CmsSections, replacesTemplate } from "@/components/site/cms-sections";

export const dynamic = "force-dynamic";
export async function generateMetadata() { return managedMetadata("about", publicPageMetadata.about); }

export default async function AboutPage() {
  const page = pageContent.about;
  const managed = await publishedPage("about").catch(() => null);
  const body = (managed?.content as { body?: string } | null)?.body;

  return (
    <>
      <PageHero icon={page.icon} eyebrow={page.eyebrow} title={managed?.title || page.title} description={managed?.subtitle || page.description} />
      {body && <SectionShell title="About us"><article className="whitespace-pre-wrap leading-8">{body}</article></SectionShell>}
      <CmsSections content={managed?.content} />
      {!replacesTemplate(managed?.content) && <SectionShell title="Our Direction" description="Insurance Kendra is built around clarity, practical guidance, and customer support.">
        <div className="grid gap-4 md:grid-cols-2">
          {page.sections.map((section) => (
            <article key={section.title} className="rounded-lg border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-semibold text-slate-950">{section.title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{section.body}</p>
            </article>
          ))}
        </div>
      </SectionShell>}
    </>
  );
}
