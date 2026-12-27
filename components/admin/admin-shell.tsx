"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ExternalLink } from "lucide-react";
import { adminNavItems } from "@/content/admin";
import { BrandLogo } from "@/components/layout/brand-logo";
import { cn } from "@/lib/utils";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-brand-gray">
      <div className="mx-auto grid max-w-[1440px] gap-4 px-4 py-4 sm:px-6 lg:grid-cols-[300px_1fr] lg:px-8">
        <aside className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] lg:overflow-y-auto">
          <Link href="/admin/dashboard" className="mb-5 flex items-center gap-2" aria-label="Insurance Kendra CMS dashboard">
            <BrandLogo size="md" className="w-40" />
            <span className="rounded-md bg-blue-50 px-2 py-1 text-xs font-bold uppercase tracking-wide text-brand-blue">CMS</span>
          </Link>
          <nav className="grid gap-1" aria-label="Admin navigation">
            {adminNavItems.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  href={link.href}
                  key={link.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-brand-blue",
                    isActive && "bg-blue-50 text-brand-blue"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </aside>
        <section className="grid gap-4">
          <header className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Signed in as</p>
              <p className="text-sm font-semibold text-slate-950">admin@insurancekendra.in</p>
            </div>
            <div className="flex gap-2">
              <Link href="/" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                View Site
              </Link>
              <button className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-50" aria-label="Notifications">
                <Bell className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>
          {children}
        </section>
      </div>
    </div>
  );
}
