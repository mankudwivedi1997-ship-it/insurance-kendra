import Link from "next/link";
import { publishedBlogs } from "@/lib/cms/blogs";

export async function BlogGrid({ limit }: { limit?: number }) {
  const posts = await publishedBlogs(limit || 100).catch(() => null);
  if (!posts) return <p>Articles are temporarily unavailable.</p>;
  if (!posts.length) return <p>No articles have been published yet.</p>;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <Link
          href={`/blog/${post.slug}`}
          key={post.slug}
          className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-brand-blue">{post.category.name}</p>
          <h3 className="text-lg font-semibold text-slate-950">{post.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
        </Link>
      ))}
    </div>
  );
}
