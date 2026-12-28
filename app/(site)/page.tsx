import { ShieldCheck } from "lucide-react";
import { BlogGrid } from "@/components/site/blog-grid";
import { FeatureGrid } from "@/components/site/feature-grid";
import { PageHero } from "@/components/site/page-hero";
import { SectionShell } from "@/components/site/section-shell";
import { ServiceGrid } from "@/components/site/service-grid";
import { ConversionBand } from "@/components/site/conversion-band";
import { TrustStrip } from "@/components/site/trust-strip";
import { ButtonLink } from "@/components/ui/button-link";
import { publicPageMetadata } from "@/lib/seo/metadata";
import { PublishedTestimonials } from "@/components/site/published-testimonials";
import { publishedPage } from "@/lib/cms/pages";
import { managedMetadata } from "@/lib/cms/pages";
import { CmsSections, replacesTemplate } from "@/components/site/cms-sections";

export async function generateMetadata() { return managedMetadata("home", publicPageMetadata.home); }
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const managed = await publishedPage("home").catch(() => null);
  const body = (managed?.content as { body?: string } | null)?.body;
  return (
    <>
      <PageHero
        icon={ShieldCheck}
        eyebrow="Insurance Kendra"
        title={managed?.title || "Protect What Matters Most With Insurance Kendra"}
        description={managed?.subtitle || "Compare insurance plans, understand benefits, explore coverage options and get expert assistance for your insurance decisions."}
      />
      {body && <SectionShell title="Insurance Kendra"><article className="whitespace-pre-wrap leading-8">{body}</article></SectionShell>}
      <CmsSections content={managed?.content} />
      {!replacesTemplate(managed?.content) && <>
      <TrustStrip />
      <SectionShell
        eyebrow="Why customers trust us"
        title="Insurance guidance that feels simple, transparent and useful"
        description="A practical way to understand insurance before you decide, with clear comparison points and claim guidance."
      >
        <FeatureGrid />
      </SectionShell>
      <SectionShell tone="gray" eyebrow="Explore categories" title="Choose the right starting point" description="Find guidance across major insurance categories and compare the details that matter.">
        <ServiceGrid />
      </SectionShell>
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-[1fr_360px] md:items-center lg:px-8">
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-blue">Claim Assistance</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">Need Help With Insurance Claims?</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Our team helps customers understand claim processes, document checklists, timelines and common reasons claims get delayed.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/claim-assistance">Get Claim Help</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">Request Call Back</ButtonLink>
            </div>
          </div>
          <div className="rounded-lg bg-slate-950 p-6 text-white shadow-lg">
            <p className="text-sm font-semibold text-blue-200">Claim readiness checklist</p>
            <ul className="mt-4 grid gap-3 text-sm text-slate-200">
              <li>Policy copy and claim form</li>
              <li>Hospital bills or repair estimate</li>
              <li>Reports, photos and supporting proof</li>
              <li>Timeline and insurer communication</li>
            </ul>
          </div>
        </div>
      </section>
      <PublishedTestimonials />
      <SectionShell tone="gray" title="Latest Insurance Guides" description="Read practical explainers before comparing plans.">
        <BlogGrid limit={3} />
      </SectionShell>
      <ConversionBand />
      </>}
    </>
  );
}
