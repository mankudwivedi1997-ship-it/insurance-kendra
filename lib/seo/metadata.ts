import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
};

export function buildMetadata({ title, description, path = "/", noIndex = false }: SeoInput): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  const fullTitle = title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_IN"
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false
          }
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1
          }
        }
  };
}

export const publicPageMetadata = {
  home: buildMetadata({
    title: "Insurance Kendra | Compare Health, Life, Motor & Travel Insurance Online",
    description:
      "Compare insurance plans with Insurance Kendra. Get expert guidance, claim assistance and help choosing health, life, motor and travel insurance plans in India.",
    path: "/"
  }),
  about: buildMetadata({
    title: "About Insurance Kendra",
    description: "Learn about Insurance Kendra and our mission to simplify insurance awareness and comparison.",
    path: "/about"
  }),
  health: buildMetadata({
    title: "Health Insurance Guide",
    description: "Learn about health insurance, coverage options, benefits, exclusions and important considerations.",
    path: "/health-insurance"
  }),
  term: buildMetadata({
    title: "Term Life Insurance Guide",
    description: "Understand term life insurance and how it helps provide financial protection for loved ones.",
    path: "/term-life-insurance"
  }),
  motor: buildMetadata({
    title: "Motor Insurance Guide",
    description: "Learn about vehicle insurance coverage, policy types and claims.",
    path: "/motor-insurance"
  }),
  travel: buildMetadata({
    title: "Travel Insurance Guide",
    description: "Understand travel insurance benefits, coverage and common travel-related risks.",
    path: "/travel-insurance"
  }),
  compare: buildMetadata({
    title: "Compare Insurance Policies Online",
    description: "Compare indicative health, term and motor insurance plans, benefits, exclusions and premiums. Request final quote guidance from Insurance Kendra.",
    path: "/compare-plans"
  }),
  claims: buildMetadata({
    title: "Claim Assistance",
    description: "Get insurance claim assistance and understand documentation, process steps and claim support options.",
    path: "/claim-assistance"
  }),
  blog: buildMetadata({
    title: "Insurance Blog",
    description: "Read insurance guides, claim explainers, comparison tips and educational articles from Insurance Kendra.",
    path: "/blog"
  }),
  contact: buildMetadata({
    title: "Contact Insurance Kendra",
    description: "Contact Insurance Kendra for insurance guidance, comparison support and claim assistance.",
    path: "/contact"
  }),
  privacy: buildMetadata({
    title: "Privacy Policy",
    description: "Read the Insurance Kendra privacy policy and how inquiry information is handled.",
    path: "/privacy-policy"
  }),
  terms: buildMetadata({
    title: "Terms & Conditions",
    description: "Read the terms and conditions for using Insurance Kendra.",
    path: "/terms-conditions"
  }),
  disclaimer: buildMetadata({
    title: "Disclaimer",
    description:
      "Insurance Kendra provides insurance information, comparison assistance and educational content subject to insurer terms and applicable regulations.",
    path: "/disclaimer"
  })
};

export function adminMetadata(title: string, description: string): Metadata {
  return buildMetadata({
    title,
    description,
    path: "/admin",
    noIndex: true
  });
}
