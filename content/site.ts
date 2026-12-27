import {
  BadgeCheck,
  Bike,
  BriefcaseMedical,
  Car,
  ClipboardCheck,
  FileText,
  Globe2,
  HeartPulse,
  HelpCircle,
  Home,
  LifeBuoy,
  Plane,
  Scale,
  ShieldCheck,
  Users
} from "lucide-react";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/health-insurance", label: "Health" },
  { href: "/term-life-insurance", label: "Term Life" },
  { href: "/motor-insurance", label: "Motor" },
  { href: "/travel-insurance", label: "Travel" },
  { href: "/compare-plans", label: "Compare Policies" },
  { href: "/claim-assistance", label: "Claims" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

export const insuranceServices = [
  {
    title: "Health Insurance",
    href: "/health-insurance",
    icon: HeartPulse,
    description:
      "Protect yourself and your family from rising medical expenses with suitable health insurance solutions."
  },
  {
    title: "Term Insurance",
    href: "/term-life-insurance",
    icon: ShieldCheck,
    description: "Provide financial protection for your loved ones with pure life coverage."
  },
  {
    title: "Motor Insurance",
    href: "/motor-insurance",
    icon: Car,
    description: "Protect your vehicle with comprehensive coverage options."
  },
  {
    title: "Travel Insurance",
    href: "/travel-insurance",
    icon: Plane,
    description: "Stay protected against unexpected travel-related risks."
  }
];

export const whyChoose = [
  { title: "Expert Insurance Guidance", icon: Users },
  { title: "Easy Plan Comparison", icon: Scale },
  { title: "Dedicated Claim Assistance", icon: LifeBuoy },
  { title: "Transparent Information", icon: BadgeCheck }
];

export const blogCategories = [
  "Health Insurance",
  "Life Insurance",
  "Motor Insurance",
  "Travel Insurance",
  "Claims",
  "Insurance Education"
];

export const blogPosts = [
  {
    title: "What Is Health Insurance?",
    slug: "what-is-health-insurance",
    category: "Health Insurance",
    excerpt:
      "A clear guide to how health insurance works, what it covers, and why families use it to manage medical costs."
  },
  {
    title: "Cashless Claims Explained",
    slug: "cashless-claims-explained",
    category: "Claims",
    excerpt:
      "Understand network hospitals, pre-authorization, claim documents, and what to check before hospitalization."
  },
  {
    title: "Top Reasons Health Claims Get Rejected",
    slug: "top-reasons-health-claims-get-rejected",
    category: "Claims",
    excerpt:
      "Common rejection reasons include exclusions, missing documents, waiting periods, and incorrect disclosures."
  },
  {
    title: "Term Insurance Vs Investment Plans",
    slug: "term-insurance-vs-investment-plans",
    category: "Life Insurance",
    excerpt:
      "Compare pure protection with bundled plans so you can understand coverage, cost, and long-term needs."
  },
  {
    title: "Family Floater Insurance Guide",
    slug: "family-floater-insurance-guide",
    category: "Health Insurance",
    excerpt:
      "Learn how family floater policies work and what families should review before selecting a sum insured."
  },
  {
    title: "What Is Waiting Period?",
    slug: "what-is-waiting-period",
    category: "Insurance Education",
    excerpt:
      "Waiting periods affect when specific illnesses, conditions, or benefits become eligible under a policy."
  },
  {
    title: "Health Insurance For Senior Citizens",
    slug: "health-insurance-for-senior-citizens",
    category: "Health Insurance",
    excerpt:
      "Key checks for senior citizen plans include co-pay, sub-limits, disease waiting periods, and renewability."
  },
  {
    title: "Why Young Professionals Need Insurance",
    slug: "why-young-professionals-need-insurance",
    category: "Insurance Education",
    excerpt:
      "Starting early can help with lower premiums, better continuity, and protection before emergencies arrive."
  },
  {
    title: "How To Compare Insurance Plans",
    slug: "how-to-compare-insurance-plans",
    category: "Insurance Education",
    excerpt:
      "Look beyond premium and compare coverage, exclusions, waiting periods, claim support, and insurer network."
  },
  {
    title: "Common Insurance Myths",
    slug: "common-insurance-myths",
    category: "Insurance Education",
    excerpt:
      "Separate common assumptions from practical policy details before choosing health, life, motor, or travel cover."
  }
];

export const pageContent = {
  about: {
    icon: Home,
    eyebrow: "About Us",
    title: "Simplifying Insurance Decisions For Indian Families",
    description:
      "Insurance Kendra was created with the objective of helping individuals and families better understand insurance products and make informed decisions.",
    sections: [
      {
        title: "Mission",
        body: "To simplify insurance understanding through education, transparency and customer support."
      },
      {
        title: "Vision",
        body: "To become a trusted destination for insurance awareness and comparison assistance."
      }
    ]
  },
  health: {
    icon: BriefcaseMedical,
    eyebrow: "Health Insurance",
    title: "Health Insurance Guide",
    description:
      "Health insurance helps individuals manage medical expenses arising from hospitalization, treatments and healthcare needs.",
    checks: ["Hospitalization cover", "Cashless network", "Waiting periods", "Room rent and sub-limits"],
    faqs: [
      "What is health insurance?",
      "Why is health insurance important?",
      "What should I check before buying a policy?"
    ]
  },
  term: {
    icon: ShieldCheck,
    eyebrow: "Term Life Insurance",
    title: "Term Life Insurance Guide",
    description:
      "Term insurance is designed to provide life coverage and financial security for beneficiaries in case of an unforeseen event.",
    checks: ["Adequate life cover", "Policy tenure", "Claim settlement process", "Riders and disclosures"],
    faqs: ["Who should buy term insurance?", "How much cover is enough?", "Can I add riders?"]
  },
  motor: {
    icon: Bike,
    eyebrow: "Motor Insurance",
    title: "Motor Insurance Guide",
    description:
      "Motor insurance helps protect vehicle owners against financial losses resulting from accidents and covered risks.",
    checks: ["Own damage cover", "Third-party liability", "Add-ons", "Garage network"],
    faqs: ["Is third-party insurance mandatory?", "What is zero depreciation?", "How do motor claims work?"]
  },
  travel: {
    icon: Globe2,
    eyebrow: "Travel Insurance",
    title: "Travel Insurance Guide",
    description: "Understand travel insurance benefits, coverage and common travel-related risks.",
    checks: ["Medical emergencies", "Trip delays", "Baggage loss", "Passport assistance"],
    faqs: ["When should I buy travel insurance?", "Does it cover medical emergencies?", "What documents are needed?"]
  },
  compare: {
    icon: Scale,
    eyebrow: "Policy Comparison",
    title: "Compare Policies And Request A Final Quote",
    description:
      "Insurance Kendra helps customers compare indicative premiums, coverage, benefits, exclusions, waiting periods and claim support before requesting a final quote.",
    checks: ["Indicative premiums", "Coverage limits", "Exclusions", "Claim support"]
  },
  claims: {
    icon: ClipboardCheck,
    eyebrow: "Claim Assistance",
    title: "Need Help With Insurance Claims?",
    description:
      "Our team helps customers understand claim processes and documentation requirements.",
    checks: ["Document checklist", "Claim process guidance", "Insurer coordination", "Status follow-up"]
  }
};

export const legalPages = {
  "privacy-policy": {
    icon: FileText,
    title: "Privacy Policy",
    description:
      "Insurance Kendra respects user privacy and handles inquiry information only for guidance, communication, and service support."
  },
  "terms-conditions": {
    icon: FileText,
    title: "Terms & Conditions",
    description:
      "Use of Insurance Kendra indicates acceptance of general website terms, informational limitations, and user responsibilities."
  },
  disclaimer: {
    icon: HelpCircle,
    title: "Disclaimer",
    description:
      "Insurance Kendra provides insurance information, comparison assistance and educational content. Final premiums, benefits, exclusions and policy issuance are subject to insurer terms, underwriting and applicable regulations."
  }
};
