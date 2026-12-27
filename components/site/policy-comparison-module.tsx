"use client";

import { useEffect, useMemo, useState } from "react";
import { BadgeCheck, Calculator, FileText, Filter, Loader2, ShieldCheck, Star } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";

type ComparisonPlan = {
  id: string;
  name: string;
  summary: string;
  insuranceType?: string | null;
  sumInsured?: number | null;
  minPremium?: number | null;
  maxPremium?: number | null;
  waitingPeriod?: string | null;
  copay?: string | null;
  roomRent?: string | null;
  bonus?: string | null;
  networkHospitalNote?: string | null;
  recommended?: boolean;
  benefits?: unknown;
  exclusions?: unknown;
  company?: { name: string; slug: string } | null;
};

type CustomerForm = {
  name: string;
  mobile: string;
  email: string;
  city: string;
  age: string;
  gender: string;
  familyMembers: string;
  sumInsured: string;
  existingDisease: string;
  budget: string;
  insuranceType: string;
};

const samplePlans: ComparisonPlan[] = [
  {
    id: "sample-health-family",
    name: "Family Health Secure",
    summary: "Balanced health cover for families needing cashless hospitalization and practical room-rent terms.",
    insuranceType: "Health",
    sumInsured: 1000000,
    minPremium: 14500,
    maxPremium: 22000,
    waitingPeriod: "2-4 years for listed diseases",
    copay: "No copay for customers below 60",
    roomRent: "Single private room",
    bonus: "Up to 100% no-claim bonus",
    networkHospitalNote: "Wide cashless hospital network subject to insurer list",
    recommended: true,
    benefits: ["Cashless hospitalization", "Pre and post hospitalization", "Day care procedures"],
    exclusions: ["Waiting periods apply", "Non-medical expenses as per policy wording"],
    company: { name: "Insurance Kendra Partner", slug: "insurance-kendra-partner" }
  },
  {
    id: "sample-term-life",
    name: "Pure Term Protection",
    summary: "High life cover for salaried and self-employed customers who want family financial protection.",
    insuranceType: "Term",
    sumInsured: 10000000,
    minPremium: 9500,
    maxPremium: 18000,
    waitingPeriod: "As per underwriting and policy terms",
    copay: "Not applicable",
    roomRent: "Not applicable",
    bonus: "Rider options may be available",
    networkHospitalNote: "Medical tests may be required",
    recommended: false,
    benefits: ["Large life cover", "Optional riders", "Long policy tenure"],
    exclusions: ["Non-disclosure risk", "Standard suicide exclusion period"],
    company: { name: "Insurance Kendra Partner", slug: "insurance-kendra-partner" }
  },
  {
    id: "sample-motor",
    name: "Comprehensive Motor Assist",
    summary: "Own damage and third-party protection with useful add-on guidance for private cars.",
    insuranceType: "Motor",
    sumInsured: 700000,
    minPremium: 8200,
    maxPremium: 16000,
    waitingPeriod: "Inspection may apply for break-in policies",
    copay: "Deductibles as per policy",
    roomRent: "Not applicable",
    bonus: "NCB benefit subject to claim history",
    networkHospitalNote: "Cashless garage network varies by insurer",
    recommended: false,
    benefits: ["Own damage cover", "Third-party liability", "Add-on guidance"],
    exclusions: ["Driving without valid licence", "Wear and tear"],
    company: { name: "Insurance Kendra Partner", slug: "insurance-kendra-partner" }
  }
];

const initialForm: CustomerForm = {
  name: "",
  mobile: "",
  email: "",
  city: "",
  age: "",
  gender: "",
  familyMembers: "1",
  sumInsured: "1000000",
  existingDisease: "",
  budget: "",
  insuranceType: "Health"
};

function asList(value: unknown) {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value === "string" && value.trim()) return [value];
  return [];
}

function formatCurrency(value?: number | null) {
  if (!value) return "Indicative";
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0, style: "currency", currency: "INR" }).format(value);
}

export function PolicyComparisonModule() {
  const [plans, setPlans] = useState<ComparisonPlan[]>(samplePlans);
  const [form, setForm] = useState<CustomerForm>(initialForm);
  const [company, setCompany] = useState("All");
  const [waitingPeriod, setWaitingPeriod] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadPlans() {
      try {
        const response = await fetch("/api/plans?limit=100");
        if (!response.ok) return;
        const payload = await response.json();
        const items = payload?.data?.items;
        if (isMounted && Array.isArray(items) && items.length > 0) {
          setPlans(items);
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadPlans();

    return () => {
      isMounted = false;
    };
  }, []);

  const companies = useMemo(() => {
    const names = plans.map((plan) => plan.company?.name).filter(Boolean) as string[];
    return ["All", ...Array.from(new Set(names))];
  }, [plans]);

  const filteredPlans = useMemo(() => {
    const budget = Number(form.budget || 0);
    const sumInsured = Number(form.sumInsured || 0);

    return plans.filter((plan) => {
      const matchesType = !form.insuranceType || plan.insuranceType === form.insuranceType || !plan.insuranceType;
      const matchesCompany = company === "All" || plan.company?.name === company;
      const matchesSum = !sumInsured || !plan.sumInsured || plan.sumInsured >= sumInsured;
      const matchesBudget = !budget || !plan.minPremium || plan.minPremium <= budget;
      const matchesWaiting = !waitingPeriod || (plan.waitingPeriod || "").toLowerCase().includes(waitingPeriod.toLowerCase());

      return matchesType && matchesCompany && matchesSum && matchesBudget && matchesWaiting;
    });
  }, [company, form.budget, form.insuranceType, form.sumInsured, plans, waitingPeriod]);

  const updateField = (field: keyof CustomerForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submitLead = async (plan?: ComparisonPlan) => {
    setNotice("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          age: form.age ? Number(form.age) : undefined,
          familyMembers: form.familyMembers ? Number(form.familyMembers) : undefined,
          sumInsured: form.sumInsured ? Number(form.sumInsured) : undefined,
          budget: form.budget ? Number(form.budget) : undefined,
          selectedPlanId: plan?.id,
          source: "policy_comparison",
          message: plan
            ? `Request final quote for ${plan.name} by ${plan.company?.name || "selected insurer"}.`
            : "Customer requested policy comparison guidance."
        })
      });

      if (!response.ok) {
        setNotice("Please check required fields and try again.");
        return;
      }

      setNotice("Thank you. Your comparison request has been saved. Our team will contact you with final quote guidance.");
    } catch {
      setNotice("Unable to submit right now. Please try again in a moment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-white">
      <section className="border-b border-blue-100 bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-14">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-bold uppercase tracking-wide text-brand-blue">Policy Comparison</p>
            <h1 className="mt-3 max-w-3xl text-3xl font-bold text-slate-950 sm:text-4xl lg:text-5xl">
              Compare insurance policies with expert-backed guidance
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-700">
              Share your requirement once, compare indicative plans, review benefits and exclusions, then request a final quote from Insurance Kendra.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="#comparison-form">Start Comparison</ButtonLink>
              <ButtonLink href="#comparison-results" variant="secondary">View Plans</ButtonLink>
            </div>
          </div>
          <div className="rounded-lg border border-blue-100 bg-white p-5 shadow-sm">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["No third-party API", "Manual premium data controlled by admin"],
                ["Final quote request", "Lead saved for callback"],
                ["Clear disclaimer", "Indicative comparison only"]
              ].map(([title, text]) => (
                <div key={title} className="rounded-lg bg-blue-50 p-4">
                  <ShieldCheck className="h-5 w-5 text-brand-blue" aria-hidden="true" />
                  <h2 className="mt-3 text-sm font-bold text-slate-950">{title}</h2>
                  <p className="mt-2 text-xs leading-5 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="comparison-form" className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[380px_1fr] lg:px-8">
        <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-28">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-brand-blue" aria-hidden="true" />
            <h2 className="text-xl font-bold text-slate-950">Customer Details</h2>
          </div>
          <div className="mt-5 grid gap-3">
            {[
              ["name", "Name", "text"],
              ["mobile", "Mobile", "tel"],
              ["email", "Email", "email"],
              ["city", "City", "text"],
              ["age", "Age", "number"],
              ["familyMembers", "Family members", "number"],
              ["sumInsured", "Sum insured", "number"],
              ["existingDisease", "Existing disease", "text"],
              ["budget", "Budget", "number"]
            ].map(([field, label, type]) => (
              <label key={field} className="grid gap-1 text-sm font-semibold text-slate-700">
                {label}
                <input
                  className="min-h-11 rounded-md border border-slate-300 px-3 text-sm font-normal outline-none focus:border-brand-blue focus:ring-2 focus:ring-blue-100"
                  type={type}
                  value={form[field as keyof CustomerForm]}
                  onChange={(event) => updateField(field as keyof CustomerForm, event.target.value)}
                />
              </label>
            ))}
            <label className="grid gap-1 text-sm font-semibold text-slate-700">
              Gender
              <select
                className="min-h-11 rounded-md border border-slate-300 px-3 text-sm font-normal outline-none focus:border-brand-blue focus:ring-2 focus:ring-blue-100"
                value={form.gender}
                onChange={(event) => updateField("gender", event.target.value)}
              >
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </label>
            <label className="grid gap-1 text-sm font-semibold text-slate-700">
              Insurance type
              <select
                className="min-h-11 rounded-md border border-slate-300 px-3 text-sm font-normal outline-none focus:border-brand-blue focus:ring-2 focus:ring-blue-100"
                value={form.insuranceType}
                onChange={(event) => updateField("insuranceType", event.target.value)}
              >
                <option>Health</option>
                <option>Term</option>
                <option>Motor</option>
              </select>
            </label>
            <button
              type="button"
              onClick={() => submitLead()}
              disabled={isSubmitting}
              className="mt-2 inline-flex min-h-11 items-center justify-center rounded-md bg-brand-blue px-4 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" /> : null}
              Save Requirement
            </button>
            {notice ? <p className="rounded-md bg-blue-50 p-3 text-sm leading-6 text-brand-blue">{notice}</p> : null}
          </div>
        </aside>

        <div id="comparison-results" className="grid gap-6">
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-brand-blue" aria-hidden="true" />
              <h2 className="text-xl font-bold text-slate-950">Filter Plans</h2>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              <label className="grid gap-1 text-sm font-semibold text-slate-700">
                Company
                <select className="min-h-11 rounded-md border border-slate-300 px-3 text-sm font-normal" value={company} onChange={(event) => setCompany(event.target.value)}>
                  {companies.map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1 text-sm font-semibold text-slate-700">
                Disease waiting period
                <input className="min-h-11 rounded-md border border-slate-300 px-3 text-sm font-normal" value={waitingPeriod} onChange={(event) => setWaitingPeriod(event.target.value)} placeholder="2 years, 4 years" />
              </label>
              <div className="flex items-end text-sm text-slate-600">
                {isLoading ? "Loading database plans..." : `${filteredPlans.length} matching plan${filteredPlans.length === 1 ? "" : "s"}`}
              </div>
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredPlans.map((plan) => (
              <article key={plan.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-brand-blue">{plan.company?.name || "Insurance company"}</p>
                    <h3 className="mt-2 text-lg font-bold text-slate-950">{plan.name}</h3>
                  </div>
                  {plan.recommended ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-1 text-xs font-bold text-brand-blue">
                      <Star className="h-3.5 w-3.5" aria-hidden="true" />
                      Recommended
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{plan.summary}</p>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-md bg-slate-50 p-3">
                    <dt className="text-xs text-slate-500">Premium</dt>
                    <dd className="mt-1 font-bold text-slate-950">{formatCurrency(plan.minPremium)}</dd>
                  </div>
                  <div className="rounded-md bg-slate-50 p-3">
                    <dt className="text-xs text-slate-500">Sum insured</dt>
                    <dd className="mt-1 font-bold text-slate-950">{formatCurrency(plan.sumInsured)}</dd>
                  </div>
                </dl>
                <ul className="mt-4 grid gap-2 text-sm text-slate-700">
                  {asList(plan.benefits).slice(0, 3).map((benefit) => (
                    <li key={benefit} className="flex gap-2">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => submitLead(plan)}
                  disabled={isSubmitting}
                  className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-brand-blue px-4 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  Request Final Quote
                </button>
              </article>
            ))}
          </section>

          <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-200 p-5">
              <FileText className="h-5 w-5 text-brand-blue" aria-hidden="true" />
              <h2 className="text-xl font-bold text-slate-950">Comparison Table</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-[900px] w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    {["Plan", "Company", "Premium", "Sum Insured", "Waiting Period", "Copay", "Room Rent", "Bonus"].map((heading) => (
                      <th key={heading} className="px-4 py-3 font-bold">{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPlans.map((plan) => (
                    <tr key={plan.id}>
                      <td className="px-4 py-4 font-semibold text-slate-950">{plan.name}</td>
                      <td className="px-4 py-4 text-slate-700">{plan.company?.name || "Insurer"}</td>
                      <td className="px-4 py-4 text-slate-700">{formatCurrency(plan.minPremium)}</td>
                      <td className="px-4 py-4 text-slate-700">{formatCurrency(plan.sumInsured)}</td>
                      <td className="px-4 py-4 text-slate-700">{plan.waitingPeriod || "Check policy wording"}</td>
                      <td className="px-4 py-4 text-slate-700">{plan.copay || "Check plan"}</td>
                      <td className="px-4 py-4 text-slate-700">{plan.roomRent || "Check plan"}</td>
                      <td className="px-4 py-4 text-slate-700">{plan.bonus || "Check plan"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <p className="rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-slate-700">
            <strong className="text-slate-950">Disclaimer:</strong> Premiums and benefits are indicative. Final premium, eligibility, and policy issuance are subject to insurer rules and underwriting.
          </p>
        </div>
      </section>
    </main>
  );
}
