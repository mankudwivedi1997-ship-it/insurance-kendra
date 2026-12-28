"use client";
import { useEffect, useState } from "react";

type Section = { title: string; body: string };
type Page = { id: string; title: string; slug: string; subtitle: string | null; status: string; content: unknown; seo?: { title: string; description: string } | null };
const empty = { title: "", slug: "", subtitle: "", body: "", status: "DRAFT", seoTitle: "", seoDescription: "" };
const field = "rounded-md border border-slate-300 px-3 py-2 text-sm";
export function PageManager() {
  const [pages, setPages] = useState<Page[]>([]);
  const [form, setForm] = useState(empty);
  const [sections, setSections] = useState<Section[]>([]);
  const [replaceTemplate, setReplaceTemplate] = useState(false);
  const [id, setId] = useState("");
  const [notice, setNotice] = useState("");
  async function load() {
    try {
      const res = await fetch("/api/admin/pages");
      if (!res.ok) throw new Error();
      setPages((await res.json()).data);
    } catch { setNotice("Unable to load pages. Check the database connection."); }
  }
  useEffect(() => { void load(); }, []);
  async function save(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch(id ? "/api/admin/pages/" + id : "/api/admin/pages", {
        method: id ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, sections, replaceTemplate })
      });
      if (!res.ok) throw new Error();
      setForm(empty); setSections([]); setReplaceTemplate(false); setId(""); setNotice("Page saved."); await load();
    } catch { setNotice("Could not save page. Check the slug and required fields."); }
  }
  function edit(p: Page) {
    const content = p.content as { body?: string; sections?: Section[]; replaceTemplate?: boolean } | null;
    setReplaceTemplate(Boolean(content?.replaceTemplate));
    setSections(Array.isArray(content?.sections) ? content.sections : []);
    setId(p.id); setForm({ title: p.title, slug: p.slug, subtitle: p.subtitle || "", body: content?.body || "", status: p.status, seoTitle: p.seo?.title || "", seoDescription: p.seo?.description || "" });
    window.scrollTo(0, 0);
  }
  return <div className="grid gap-4">
    <h1 className="text-2xl font-bold">Page Management</h1>
    {notice && <p role="status" className="bg-blue-50 p-3">{notice}</p>}
    <form onSubmit={save} className="grid gap-3 rounded-lg border bg-white p-5">
      <h2 className="font-bold">{id ? "Edit page" : "New page"}</h2>
      {(["title", "slug", "subtitle", "seoTitle", "seoDescription"] as const).map(key => <label key={key} className="grid gap-1 text-sm">{key}
        <input required={key === "title" || key === "slug"} className={field} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} />
      </label>)}
      <label className="grid gap-1 text-sm">Body<textarea rows={8} className={field} value={form.body} onChange={e => setForm({ ...form, body: e.target.value })} /></label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={replaceTemplate} onChange={e => setReplaceTemplate(e.target.checked)} /> Replace default template content with these sections</label>
      <fieldset className="grid gap-3"><legend className="font-bold">Content sections</legend>
        {sections.map((section, i) => <div key={i} className="grid gap-2 border-b pb-3">
          <label className="grid gap-1 text-sm">Section title<input required className={field} value={section.title} onChange={e => setSections(sections.map((s, n) => n === i ? { ...s, title: e.target.value } : s))} /></label>
          <label className="grid gap-1 text-sm">Section body<textarea className={field} value={section.body} onChange={e => setSections(sections.map((s, n) => n === i ? { ...s, body: e.target.value } : s))} /></label>
          <button type="button" className="text-left text-red-700" onClick={() => setSections(sections.filter((_, n) => n !== i))}>Remove section</button>
        </div>)}
        <button type="button" className="text-left text-brand-blue" disabled={sections.length >= 30} onClick={() => setSections([...sections, { title: "", body: "" }])}>Add section</button>
      </fieldset>
      <label className="grid gap-1 text-sm">Status<select className={field} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
        {["DRAFT", "PUBLISHED", "ARCHIVED"].map(s => <option key={s}>{s}</option>)}
      </select></label>
      <button className="rounded-md bg-brand-blue px-4 py-2 text-white">Save page</button>
      {id && <button type="button" onClick={() => { setId(""); setForm(empty); setSections([]); setReplaceTemplate(false); }}>Cancel edit</button>}
    </form>
    <section className="grid gap-3 rounded-lg border bg-white p-5"><h2 className="font-bold">Pages</h2>
      {!pages.length && <p>No pages loaded.</p>}
      {pages.map(p => <div key={p.id} className="flex flex-wrap gap-3 border-b py-2">
        <span className="flex-1">{p.title} /{p.slug} · {p.status}</span>
        <button onClick={() => edit(p)}>Edit</button>
        <button className="text-red-700" onClick={async () => {
          if (!window.confirm("Delete page record?")) return;
          const res = await fetch("/api/admin/pages/" + p.id, { method: "DELETE" });
          setNotice(res.ok ? "Deleted." : "Delete failed."); if (res.ok) await load();
        }}>Delete</button>
      </div>)}
    </section>
  </div>;
}
