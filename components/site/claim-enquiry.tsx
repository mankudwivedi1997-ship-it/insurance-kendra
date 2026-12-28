"use client";
import { useState } from "react";

export function ClaimEnquiry() {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const field = "min-h-11 rounded-md border border-slate-300 px-3";
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setBusy(true); setNotice("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.name, mobile: data.mobile, email: data.email,
          insuranceType: data.insuranceType, source: "claim_assistance",
          message: "Claim reference: " + (data.reference || "Not provided") + "\nHelp needed: " + (data.details || "") })
      });
      if (!res.ok) throw new Error();
      form.reset(); setNotice("Claim assistance request saved.");
    } catch { setNotice("Could not save your request. Please try again."); }
    finally { setBusy(false); }
  }
  return <form onSubmit={submit} className="grid gap-4 rounded-lg border bg-white p-5">
    <h2 className="text-xl font-bold">Request claim assistance</h2>
    <p className="text-sm text-slate-600">Share basic details for a callback. Do not upload medical records or identity documents here.</p>
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="grid gap-1 text-sm">Name<input className={field} name="name" required minLength={2} maxLength={120} autoComplete="name" /></label>
      <label className="grid gap-1 text-sm">Mobile<input className={field} name="mobile" type="tel" required minLength={7} maxLength={20} autoComplete="tel" /></label>
      <label className="grid gap-1 text-sm">Email (optional)<input className={field} name="email" type="email" /></label>
      <label className="grid gap-1 text-sm">Policy type<select className={field} name="insuranceType" required>
        {["Health", "Term", "Motor", "Travel", "Other"].map(t => <option key={t}>{t}</option>)}
      </select></label>
      <label className="grid gap-1 text-sm">Claim reference (optional)<input className={field} name="reference" maxLength={100} /></label>
    </div>
    <label className="grid gap-1 text-sm">How can we help?<textarea className="rounded-md border p-3" name="details" maxLength={1500} required rows={4} /></label>
    <p className="text-sm text-slate-600">Keep your policy details, insurer correspondence and relevant bills ready for discussion. Document requirements depend on the insurer.</p>
    <button disabled={busy} className="rounded-md bg-brand-blue px-4 py-3 font-semibold text-white">{busy ? "Submitting..." : "Request callback"}</button>
    {notice && <p role="status">{notice}</p>}
  </form>;
}
