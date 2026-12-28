"use client";

import { useState } from "react";
import { insuranceServices } from "@/content/site";

const fieldClass = "min-h-11 rounded-md border border-slate-300 px-3 outline-none focus:border-brand-blue focus:ring-2 focus:ring-blue-100";

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState("");
  const [success, setSuccess] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    setPending(true);
    setNotice("");
    setSuccess(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source: "contact_form" })
      });
      if (!response.ok) {
        setNotice(response.status === 400 ? "Please check your details and try again." : "Your inquiry could not be saved. Please try again later.");
        return;
      }
      setSuccess(true);
      setNotice("Your inquiry has been saved. Our team can now follow up with you.");
      form.reset();
    } catch {
      setNotice("Unable to connect. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-lg shadow-blue-950/5">
      <div className="rounded-md bg-blue-50 p-4">
        <h2 className="text-lg font-semibold text-slate-950">Tell us what you need help with</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">We will use your details to respond to your insurance guidance request.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Name
          <input name="name" autoComplete="name" required minLength={2} maxLength={120} placeholder="Your full name" className={fieldClass} />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Mobile
          <input name="mobile" type="tel" autoComplete="tel" required minLength={7} maxLength={20} placeholder="+91 mobile number" className={fieldClass} />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Email (optional)
          <input name="email" type="email" autoComplete="email" placeholder="name@example.com" className={fieldClass} />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Insurance Type
          <select name="insuranceType" className={fieldClass}>
            <option>General enquiry</option>
            {insuranceServices.map(service => <option key={service.title}>{service.title}</option>)}
            <option>Claim assistance</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium text-slate-700">
        Message (optional)
        <textarea name="message" maxLength={2000} placeholder="Tell us how we can help. Avoid sharing medical records or identity documents." className="min-h-32 rounded-md border border-slate-300 px-3 py-3" />
      </label>
      <button type="submit" disabled={pending} className="min-h-11 rounded-md bg-brand-blue px-5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60">
        {pending ? "Submitting..." : "Request Free Call Back"}
      </button>
      {notice && <p role="status" className={success ? "text-sm text-green-700" : "text-sm text-red-700"}>{notice}</p>}
      <p className="text-center text-xs leading-5 text-slate-500">By submitting, you agree to be contacted for insurance guidance and comparison assistance.</p>
    </form>
  );
}
