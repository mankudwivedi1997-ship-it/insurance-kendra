import type { LucideIcon } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { SectionShell } from "@/components/site/section-shell";
import { CheckList } from "@/components/site/check-list";
import { FaqList } from "@/components/site/faq-list";
import { ServiceGrid } from "@/components/site/service-grid";

type StandardPageProps = {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  description: string;
  checks?: string[];
  faqs?: string[];
};

export function StandardPage({ icon, eyebrow, title, description, checks = [], faqs = [] }: StandardPageProps) {
  return (
    <>
      <PageHero icon={icon} eyebrow={eyebrow} title={title} description={description} />
      {checks.length > 0 ? (
        <SectionShell title="What To Review" description="Compare policy details carefully before making a decision.">
          <CheckList items={checks} />
        </SectionShell>
      ) : null}
      {faqs.length > 0 ? (
        <SectionShell tone="gray" title="Frequently Asked Questions">
          <FaqList questions={faqs} />
        </SectionShell>
      ) : null}
      <SectionShell title="Explore Insurance Categories" description="Find guidance by insurance type." tone={faqs.length ? "white" : "gray"}>
        <ServiceGrid />
      </SectionShell>
    </>
  );
}
