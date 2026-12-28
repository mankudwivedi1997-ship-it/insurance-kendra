import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { insuranceServices, navLinks } from "@/content/site";
import { BrandLogo } from "@/components/layout/brand-logo";
import { publicContactSettings } from "@/lib/cms/public-settings";

export async function SiteFooter() {
  const contact = await publicContactSettings();
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr] lg:px-8">
        <div>
          <Link href="/" className="mb-4 inline-flex" aria-label="Insurance Kendra home">
            <BrandLogo size="lg" />
          </Link>
          <p className="max-w-sm text-sm leading-6 text-slate-300">
            Insurance guidance, comparison assistance and claim support for Indian customers.
          </p>
          <p className="mt-4 max-w-sm text-xs leading-5 text-slate-500">
            Final premiums, benefits, exclusions and policy issuance are subject to insurer terms and applicable regulations.
          </p>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-200">Pages</h2>
          <div className="grid gap-2 text-sm text-slate-300 sm:grid-cols-2 md:grid-cols-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-200">Insurance</h2>
          <div className="grid gap-2 text-sm text-slate-300">
            {insuranceServices.map((service) => (
              <Link key={service.href} href={service.href} className="hover:text-white">
                {service.title}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-200">Contact</h2>
          <div className="grid gap-3 text-sm text-slate-300">
            {contact.phone && <a href={"tel:" + contact.phone.replace(/[^+\d]/g, "")} className="flex items-center gap-2">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {contact.phone}
            </a>}
            {contact.email && <a href={"mailto:" + contact.email} className="flex items-center gap-2">
              <Mail className="h-4 w-4" aria-hidden="true" />
              {contact.email}
            </a>}
            {!contact.email && !contact.phone && <Link href="/contact" className="text-blue-200">Request a callback</Link>}
            <span className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4" aria-hidden="true" />
              {contact.location}
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-slate-400 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>Copyright 2026 Insurance Kendra. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-white">
              Terms & Conditions
            </Link>
            <Link href="/disclaimer" className="hover:text-white">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
