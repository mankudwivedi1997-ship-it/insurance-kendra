"use client";
import { useCallback, useEffect, useState } from "react";

type Row = { id: string; [key: string]: unknown };
export function RecordManager({ kind }: { kind: "faqs" | "testimonials" }) {
  const fields = kind === "faqs" ? ["question", "answer", "order"] : ["name", "message", "designation", "rating", "status"];
  const initial = () => Object.fromEntries(fields.map(f => [f, f === "status" ? "DRAFT" : f === "order" ? "0" : ""]));
  const [form, setForm] = useState<Record<string, string>>(initial);
  const [rows, setRows] = useState<Row[]>([]);
  const [id, setId] = useState("");
  const [notice, setNotice] = useState("");
  const url = "/api/admin/" + kind;
  const load = useCallback(async () => {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error();
      setRows((await res.json()).data);
    } catch { setNotice("Could not load records."); }
  }, [url]);
  useEffect(() => { void load(); }, [load]);
  async function save(e: React.FormEvent) {
    e.preventDefault();
    const data: Record<string, unknown> = { ...form };
    if ("order" in data) data.order = Number(data.order);
    if ("rating" in data) data.rating = data.rating ? Number(data.rating) : null;
    try {
      const res = await fetch(id ? url + "/" + id : url, { method: id ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error();
      setId(""); setForm(initial()); setNotice("Saved."); await load();
    } catch { setNotice("Could not save record."); }
  }
  return <div className="grid gap-4">
    <h1 className="text-2xl font-bold">{kind === "faqs" ? "FAQs" : "Testimonials"}</h1>
    {notice && <p role="status">{notice}</p>}
    <form onSubmit={save} className="grid gap-3 rounded-lg bg-white p-5">
      {fields.map(f => <label key={f} className="grid gap-1 text-sm font-medium">{f}
        {f === "status" ? <select value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} className="border p-2">
          {["DRAFT","PUBLISHED","ARCHIVED"].map(s => <option key={s}>{s}</option>)}
        </select> : <textarea required={["question","answer","name","message","order"].includes(f)} rows={f === "answer" || f === "message" ? 4 : 1} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} className="rounded-md border p-2" />}
      </label>)}
      <button className="rounded-md bg-brand-blue p-2 text-white">Save</button>
      {id && <button type="button" onClick={() => { setId(""); setForm(initial()); }}>Cancel</button>}
    </form>
    <section className="grid gap-3 rounded-lg bg-white p-5">
      {!rows.length && <p>No records loaded.</p>}
      {rows.map(row => <div key={row.id} className="flex gap-3 border-b py-2">
        <span className="flex-1">{String(row.question || row.name)}</span>
        <button onClick={() => { setId(row.id); setForm(Object.fromEntries(fields.map(f => [f, String(row[f] ?? "")]))); window.scrollTo(0,0); }}>Edit</button>
        <button onClick={async () => {
          if (!confirm("Delete this record?")) return;
          try { const res = await fetch(url + "/" + row.id, { method: "DELETE" }); if (!res.ok) throw new Error(); await load(); setNotice("Deleted."); }
          catch { setNotice("Delete failed."); }
        }}>Delete</button>
      </div>)}
    </section>
  </div>;
}
