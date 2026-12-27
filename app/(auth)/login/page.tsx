import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";
import { BrandLogo } from "@/components/layout/brand-logo";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin Login", "Sign in to manage the Insurance Kendra CMS.");

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-gray px-4 py-10">
      <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <Link href="/" className="mb-6 inline-flex" aria-label="Insurance Kendra home">
          <BrandLogo size="lg" priority />
        </Link>
        <h1 className="text-2xl font-bold text-slate-950">Admin Login</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">Sign in to manage CMS pages, leads, media, blogs, SEO, and website settings.</p>
        <Suspense fallback={<div className="mt-6 text-sm text-slate-600">Loading login form...</div>}>
          <LoginForm />
        </Suspense>
      </section>
    </main>
  );
}
