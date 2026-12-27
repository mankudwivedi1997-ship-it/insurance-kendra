import type { LucideIcon } from "lucide-react";
import { CheckCircle2, FileText, Headphones, IndianRupee, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { AssuranceList } from "@/components/site/trust-strip";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  icon: Icon,
  primaryHref = "/compare-plans",
  primaryLabel = "Compare Plans",
  secondaryHref = "/contact",
  secondaryLabel = "Talk To Expert"
}: PageHeroProps) {
  return (
    <section className="overflow-hidden bg-[linear-gradient(135deg,#eff6ff_0%,#ffffff_50%,#f8fafc_100%)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[minmax(0,1fr)_420px] lg:px-8 lg:py-20">
        <div className="flex flex-col justify-center">
          <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-md border border-blue-100 bg-white px-3 py-2 text-sm font-semibold text-brand-blue shadow-sm">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            {eyebrow}
          </div>
          <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-normal text-slate-950 sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">{description}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={primaryHref}>{primaryLabel}</ButtonLink>
            <ButtonLink href={secondaryHref} variant="secondary">
              {secondaryLabel}
            </ButtonLink>
          </div>
          <div className="mt-8 grid gap-4 rounded-lg border border-slate-200 bg-white/85 p-4 shadow-sm sm:grid-cols-[1fr_auto]">
            <AssuranceList />
            <div className="grid grid-cols-3 gap-2 text-center sm:w-72">
              {[
                ["4", "Categories"],
                ["50+", "FAQs"],
                ["100", "Blog Ideas"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-md bg-blue-50 px-2 py-3">
                  <p className="text-lg font-bold text-brand-blue">{value}</p>
                  <p className="mt-1 text-xs font-medium text-slate-600">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -right-12 -top-10 h-40 w-40 rounded-full bg-blue-100/70 blur-3xl" />
          <div className="relative rounded-lg border border-blue-100 bg-white p-6 shadow-xl shadow-blue-950/10">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-md bg-brand-blue text-white shadow-sm">
                <Icon className="h-7 w-7" aria-hidden="true" />
              </div>
              <span className="rounded-md bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                Advisor assisted
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-950">Compare the things that matter</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Review policy value with a simple decision checklist.
            </p>
            <div className="mt-5 grid gap-3">
              {[
                { title: "Coverage", detail: "Sum insured and limits", icon: IndianRupee },
                { title: "Benefits", detail: "Useful inclusions", icon: CheckCircle2 },
                { title: "Exclusions", detail: "What is not covered", icon: FileText },
                { title: "Claim Support", detail: "Process and documents", icon: Headphones }
              ].map((item) => {
                const ListIcon = item.icon;

                return (
                  <div key={item.title} className="flex items-center gap-3 rounded-md bg-brand-gray px-4 py-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white text-brand-blue">
                      <ListIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-slate-800">{item.title}</span>
                      <span className="block text-xs text-slate-500">{item.detail}</span>
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 rounded-md border border-blue-100 bg-blue-50 p-4">
              <p className="text-sm font-semibold text-brand-blue">Free guidance call</p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                No pressure. Understand your options before you choose.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
