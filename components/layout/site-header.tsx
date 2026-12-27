"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, PhoneCall, X } from "lucide-react";
import { useState } from "react";
import { navLinks } from "@/content/site";
import { ButtonLink } from "@/components/ui/button-link";
import { BrandLogo } from "@/components/layout/brand-logo";
import { cn } from "@/lib/utils";

const tabletQuickLinks = navLinks.filter((link) => ["/", "/compare-plans", "/claim-assistance", "/contact"].includes(link.href));

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="border-b border-slate-100 bg-slate-950 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <span className="truncate font-medium text-slate-200">Insurance guidance, comparison support and claim assistance in India</span>
          <Link href="/contact" className="hidden items-center gap-2 font-semibold text-blue-200 hover:text-white sm:flex">
            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
            Request callback
          </Link>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 lg:items-start">
          <Link href="/" className="inline-flex shrink-0 items-center" aria-label="Insurance Kendra home" onClick={closeMenu}>
            <BrandLogo size="md" priority className="w-40 sm:w-44" />
          </Link>
          <div className="hidden items-center gap-2 md:flex lg:hidden">
            {tabletQuickLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-brand-blue",
                    isActive && "bg-blue-50 text-brand-blue"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <button
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-700 transition hover:border-brand-blue hover:text-brand-blue md:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="site-navigation"
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
          <nav className="hidden flex-1 flex-wrap items-center justify-end gap-0.5 lg:flex" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "whitespace-nowrap rounded-md px-2 py-2 text-[13px] font-medium text-slate-700 transition hover:bg-brand-gray hover:text-brand-blue xl:px-2.5 xl:text-sm 2xl:px-3",
                    isActive && "bg-blue-50 text-brand-blue"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="hidden 2xl:block">
            <ButtonLink href="/contact">Talk To Expert</ButtonLink>
          </div>
        </div>
        <div className="mt-3 hidden rounded-md bg-slate-50 p-1 md:flex md:items-center md:justify-between lg:hidden">
          <span className="px-3 text-xs font-semibold uppercase tracking-wide text-slate-500">More insurance pages</span>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex min-h-9 items-center gap-2 rounded-md bg-white px-3 text-sm font-bold text-brand-blue shadow-sm"
            aria-expanded={isMenuOpen}
            aria-controls="site-navigation"
          >
            {isMenuOpen ? "Hide Menu" : "All Pages"}
            {isMenuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
        <nav
          id="site-navigation"
          className={cn(
            "grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 lg:hidden",
            isMenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
          aria-label="Primary navigation"
        >
          <div className="min-h-0">
            <div className="mt-3 grid gap-1 rounded-lg border border-slate-200 bg-white p-2 shadow-sm md:hidden">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={cn(
                      "rounded-md px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-brand-blue",
                      isActive && "bg-blue-50 text-brand-blue"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={closeMenu}
                className="mt-1 inline-flex min-h-11 items-center justify-center rounded-md bg-brand-blue px-4 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
              >
                Talk To Expert
              </Link>
            </div>
            <div className="mt-3 hidden rounded-lg border border-slate-200 bg-white p-3 shadow-sm md:grid md:grid-cols-3 md:gap-2 lg:hidden">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={cn(
                      "rounded-md px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-brand-blue",
                      isActive && "bg-blue-50 text-brand-blue"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={closeMenu}
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand-blue px-4 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 md:col-span-3"
              >
                Talk To Expert
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
