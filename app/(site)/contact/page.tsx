import { MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/site/contact-form";
import { PageHero } from "@/components/site/page-hero";
import { SectionShell } from "@/components/site/section-shell";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata.contact;

export default function ContactPage() {
  return (
    <>
      <PageHero
        icon={MessageCircle}
        eyebrow="Contact Us"
        title="Get In Touch"
        description="Have questions? Contact Insurance Kendra for assistance and guidance."
        primaryHref="/contact"
        primaryLabel="Submit Inquiry"
      />
      <SectionShell title="Contact Form" description="Every inquiry will be stored as a lead once the API is connected.">
        <ContactForm />
      </SectionShell>
    </>
  );
}
