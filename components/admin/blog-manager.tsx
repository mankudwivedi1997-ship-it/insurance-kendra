"use client";

import { useEffect, useState } from "react";

type Category = { id: string; name: string };
type Post = { id: string; title: string; slug: string; excerpt: string; content: unknown; status: string; categoryId: string; seo?: { title: string; description: string } | null };
const empty = { title: "", slug: "", excerpt: "", content: "", categoryId: "", status: "DRAFT", seoTitle: "", seoDescription: "" };
const field = "w-full rounded-md border border-slate-300 px-3 py-2 text-sm";

export function BlogManager() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(empty);
  const [id, setId] = useState("");
  const [categoryName, setCategoryName] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  async function load() {
    try {
      const [p, c] = await Promise.all([fetch("/api/admin/blogs?limit=100"), fetch("/api/admin/categories")]);
      if (!p.ok || !c.ok) throw new Error();
      const [postsData, catsData] = await Promise.all([p.json(), c.json()]);
      setPosts(postsData.data.items);
      setCategories(catsData.data);
    } catch { setNotice("Unable to load blogs. Check the database connection."); }
  }
  useEffect(() => { void load(); }, []);
  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setNotice("");
    try {
      const { seoTitle, seoDescription, ...post } = form;
      const res = await fetch(id ? "/api/admin/blogs/" + id : "/api/admin/blogs", {
        method: id ? "PATCH" : "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...post, content: post.content.split(/\n\s*\n/).filter(Boolean), ...(seoTitle && seoDescription ? { seo: { title: seoTitle, description: seoDescription } } : {}) })
      });
      if (!res.ok) throw new Error();
      setId(""); setForm(empty); setNotice("Article saved."); await load();
    } catch { setNotice("Could not save. Check required fields and unique slug."); }
    finally { setBusy(false); }
  }
  async function addCategory() {
    try {
      const res = await fetch("/api/admin/categories", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: categoryName, slug: slugify(categoryName) }) });
      if (!res.ok) throw new Error();
      setCategoryName(""); setNotice("Category created."); await load();
    } catch { setNotice("Could not create category."); }
  }
  function edit(p: Post) {
    setId(p.id);
    setForm({ title: p.title, slug: p.slug, excerpt: p.excerpt, content: Array.isArray(p.content) ? p.content.join("\n\n") : typeof p.content === "string" ? p.content : "", categoryId: p.categoryId, status: p.status, seoTitle: p.seo?.title || "", seoDescription: p.seo?.description || "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function remove(p: Post) {
    if (!window.confirm("Delete this article?")) return;
    try {
      const res = await fetch("/api/admin/blogs/" + p.id, { method: "DELETE" });
      if (!res.ok) throw new Error();
      if (id === p.id) { setId(""); setForm(empty); }
      setNotice("Article deleted."); await load();
    } catch { setNotice("Could not delete article."); }
  }
  return <div className="grid gap-4">
    <h1 className="text-2xl font-bold">Blog Management</h1>
    {notice && <p role="status" className="rounded-md bg-blue-50 p-3 text-sm">{notice}</p>}
    <form onSubmit={save} className="grid gap-3 rounded-lg border bg-white p-5">
      <h2 className="font-bold">{id ? "Edit article" : "New article"}</h2>
      {(["title", "slug", "excerpt", "seoTitle", "seoDescription"] as const).map(key => <label key={key} className="grid gap-1 text-sm">{key}
        <input className={field} required={["title", "slug", "excerpt"].includes(key)} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value, ...(key === "title" && !f.slug ? { slug: slugify(e.target.value) } : {}) }))} />
      </label>)}
      <label className="grid gap-1 text-sm">Article body (separate paragraphs with a blank line)
        <textarea required rows={10} className={field} value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} />
      </label>
      <label className="grid gap-1 text-sm">Category
        <select required className={field} value={form.categoryId} onChange={e => setForm({ ...form, categoryId: e.target.value })}>
          <option value="">Select category</option>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label className="grid gap-1 text-sm">Status
        <select className={field} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
          {["DRAFT", "PUBLISHED", "ARCHIVED"].map(s => <option key={s}>{s}</option>)}
        </select>
      </label>
      <div className="flex gap-3"><button disabled={busy} className="rounded-md bg-brand-blue px-4 py-2 text-white">Save article</button>
        {id && <button type="button" onClick={() => { setId(""); setForm(empty); }}>Cancel</button>}</div>
    </form>
    <section className="grid gap-3 rounded-lg border bg-white p-5">
      <h2 className="font-bold">Add category</h2>
      <input className={field} value={categoryName} onChange={e => setCategoryName(e.target.value)} placeholder="Category name" />
      <button type="button" onClick={addCategory} className="rounded-md border px-3 py-2">Create category</button>
    </section>
    <section className="grid gap-3 rounded-lg border bg-white p-5">
      <h2 className="font-bold">Articles</h2>
      {!posts.length && <p>No articles loaded.</p>}
      {posts.map(p => <div key={p.id} className="flex flex-wrap items-center gap-3 border-b py-2">
        <span className="flex-1">{p.title} · {p.status}</span>
        <button onClick={() => edit(p)}>Edit</button><button onClick={() => remove(p)} className="text-red-700">Delete</button>
      </div>)}
    </section>
  </div>;
}
