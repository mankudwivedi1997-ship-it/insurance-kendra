"use client";
import { useEffect, useState } from "react";
export function SettingsManager() {
  const [rows, setRows] = useState<{ key: string; value: unknown }[]>([]);
  const [key, setKey] = useState("contact.email");
  const [value, setValue] = useState("");
  const [notice, setNotice] = useState("");
  async function load() {
    try { const r = await fetch("/api/admin/settings"); if (!r.ok) throw new Error(); setRows((await r.json()).data); }
    catch { setNotice("Settings unavailable."); }
  }
  useEffect(() => { void load(); }, []);
  return <div className="grid gap-4"><h1 className="text-2xl font-bold">Website Settings</h1>
    {notice && <p role="status">{notice}</p>}
    <form className="grid gap-3 rounded-lg bg-white p-5" onSubmit={async e => {
      e.preventDefault();
      try { const r = await fetch("/api/admin/settings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, value }) }); if (!r.ok) throw new Error(); setNotice("Saved."); await load(); }
      catch { setNotice("Save failed."); }
    }}>
      <label>Key<input required className="block w-full border p-2" value={key} onChange={e => setKey(e.target.value)} /></label>
      <label>Value<input required className="block w-full border p-2" value={value} onChange={e => setValue(e.target.value)} /></label>
      <button className="rounded-md bg-brand-blue p-2 text-white">Save setting</button>
    </form>
    {rows.map(r => <button key={r.key} className="rounded bg-white p-3 text-left" onClick={() => { setKey(r.key); setValue(String(r.value)); }}>{r.key}: {String(r.value)}</button>)}
  </div>;
}
