"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function LeadEditor({ id, status, followUpAt, notes }: { id: string; status: string; followUpAt: string; notes: string }) {
  const router = useRouter();
  const [state, setState] = useState(status);
  const [date, setDate] = useState(followUpAt);
  const [memo, setMemo] = useState(notes);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function save(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/leads/" + id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: state, followUpAt: date ? new Date(date).toISOString() : null, staffNotes: memo || null })
      });
      if (!res.ok) throw new Error();
      setMessage("Saved");
      router.refresh();
    } catch { setMessage("Could not save. Please try again."); }
    finally { setBusy(false); }
  }
  const field = "rounded-md border border-slate-300 px-2 py-2 text-sm";
  return <form onSubmit={save} className="grid min-w-48 gap-2">
    <label className="grid gap-1 text-xs">Status
      <select className={field} value={state} onChange={e => setState(e.target.value)}>
        {["NEW", "CONTACTED", "FOLLOW_UP", "CONVERTED", "CLOSED"].map(s => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
      </select>
    </label>
    <label className="grid gap-1 text-xs">Follow-up
      <input type="datetime-local" className={field} value={date} onChange={e => setDate(e.target.value)} />
    </label>
    <label className="grid gap-1 text-xs">Staff notes
      <textarea className={field} maxLength={5000} value={memo} onChange={e => setMemo(e.target.value)} />
    </label>
    <button disabled={busy} className="rounded-md bg-brand-blue px-3 py-2 text-sm font-semibold text-white">{busy ? "Saving..." : "Save lead"}</button>
    <span role="status" className="text-xs">{message}</span>
  </form>;
}
