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

export const metadata = publicPageMetadata.home;

export default function HomePage() {
  return (
    <>
      <PageHero
        icon={ShieldCheck}
        eyebrow="Insurance Kendra"
        title="Protect What Matters Most With Insurance Kendra"
        description="Compare insurance plans, understand benefits, explore coverage options and get expert assistance for your insurance decisions."
      />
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
      <SectionShell
        tone="gray"
        eyebrow="Customer confidence"
        title="Built for people who want clarity before buying"
        description="These sample testimonials show the kind of support Insurance Kendra is designed to provide."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Amit Sharma", "Raipur", "Insurance Kendra helped me understand health coverage beyond just premium."],
            ["Priya Nair", "Bhilai", "The term insurance guidance made cover amount and riders much easier to understand."],
            ["Rohit Verma", "Durg", "The claim document checklist saved time and reduced confusion."]
          ].map(([name, location, quote]) => (
            <article key={name} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm leading-6 text-slate-700">"{quote}"</p>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="font-semibold text-slate-950">{name}</p>
                <p className="text-sm text-slate-500">{location}</p>
              </div>
            </article>
          ))}
        </div>
      </SectionShell>
      <SectionShell tone="gray" title="Latest Insurance Guides" description="Read practical explainers before comparing plans.">
        <BlogGrid limit={3} />
      </SectionShell>
      <ConversionBand />
    </>
  );
}
