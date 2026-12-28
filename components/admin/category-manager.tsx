"use client";
import { useEffect, useState } from "react";
type Category = { id: string; name: string; slug: string };
export function CategoryManager() {
  const [rows, setRows] = useState<Category[]>([]);
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [notice, setNotice] = useState("");
  async function load() {
    try { const r = await fetch("/api/admin/categories"); if (!r.ok) throw new Error(); setRows((await r.json()).data); }
    catch { setNotice("Could not load categories."); }
  }
  useEffect(() => { void load(); }, []);
  return <div className="grid gap-4"><h1 className="text-2xl font-bold">Blog Categories</h1>
    {notice && <p role="status">{notice}</p>}
    <form className="grid gap-3 rounded-lg bg-white p-5" onSubmit={async e => {
      e.preventDefault();
      try {
        const r = await fetch("/api/admin/categories" + (id ? "/" + id : ""), { method: id ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, slug }) });
        if (!r.ok) throw new Error(); setId(""); setName(""); setSlug(""); setNotice("Saved."); await load();
      } catch { setNotice("Could not save category."); }
    }}>
      <label>Name<input required className="block w-full border p-2" value={name} onChange={e => { setName(e.target.value); if (!id) setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-")); }} /></label>
      <label>Slug<input required className="block w-full border p-2" value={slug} onChange={e => setSlug(e.target.value)} /></label>
      <button className="rounded bg-brand-blue p-2 text-white">Save category</button>
    </form>
    {rows.map(row => <div key={row.id} className="flex gap-3 rounded bg-white p-3"><span className="flex-1">{row.name}</span>
      <button onClick={() => { setId(row.id); setName(row.name); setSlug(row.slug); }}>Edit</button>
      <button onClick={async () => {
        if (!confirm("Delete category?")) return;
        try { const r = await fetch("/api/admin/categories/" + row.id, { method: "DELETE" }); if (!r.ok) throw new Error(); setNotice("Deleted."); await load(); }
        catch { setNotice("Cannot delete a category with articles."); }
      }}>Delete</button></div>)}
  </div>;
}
