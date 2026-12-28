"use client";
import { useEffect, useState } from "react";
export function MediaManager() {
  const [rows, setRows] = useState<{ id: string; fileName: string; secureUrl: string }[]>([]);
  const [notice, setNotice] = useState("");
  async function load() {
    try { const r = await fetch("/api/admin/media"); if (!r.ok) throw new Error(); setRows((await r.json()).data); }
    catch { setNotice("Media library unavailable."); }
  }
  useEffect(() => { void load(); }, []);
  return <div className="grid gap-4"><h1 className="text-2xl font-bold">Media Library</h1>
    {notice && <p role="status">{notice}</p>}
    <form className="grid gap-3 rounded-lg bg-white p-5" onSubmit={async e => {
      e.preventDefault(); const form = e.currentTarget;
      try { const r = await fetch("/api/admin/media", { method: "POST", body: new FormData(form) }); if (!r.ok) throw new Error(); form.reset(); setNotice("Image uploaded."); await load(); }
      catch { setNotice("Upload failed. Check Cloudinary settings and image size."); }
    }}>
      <input type="file" name="file" required accept="image/jpeg,image/png,image/webp" />
      <button className="rounded-md bg-brand-blue p-2 text-white">Upload image</button>
    </form>
    {rows.map(r => <div key={r.id} className="flex items-center gap-3 rounded bg-white p-3">
      <a className="flex-1" href={r.secureUrl} target="_blank" rel="noreferrer">{r.fileName}</a>
      <form onSubmit={async e => {
        e.preventDefault(); const form = e.currentTarget;
        try { const res = await fetch("/api/admin/media/" + r.id, { method: "PATCH", body: new FormData(form) }); if (!res.ok) throw new Error(); form.reset(); setNotice("Image replaced. CMS references retained."); await load(); }
        catch { setNotice("Replacement failed. Check image size and media settings."); }
      }} className="flex flex-wrap items-center gap-2">
        <input aria-label="Replacement image" type="file" name="file" required accept="image/jpeg,image/png,image/webp" className="max-w-48 text-xs" />
        <button type="submit">Replace</button>
      </form>
      <button onClick={async () => {
        if (!confirm("Delete this image?")) return;
        try { const res = await fetch("/api/admin/media/" + r.id, { method: "DELETE" }); if (!res.ok) throw new Error(); setNotice("Deleted."); await load(); }
        catch { setNotice("Unable to delete image. Check whether it is in use."); }
      }}>Delete</button>
    </div>)}
  </div>;
}
