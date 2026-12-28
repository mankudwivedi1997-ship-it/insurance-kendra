import { notFound } from "next/navigation";
import { BookOpen } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { SectionShell } from "@/components/site/section-shell";
import { articleParagraphs, publishedBlog } from "@/lib/cms/blogs";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";
type Context = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Context) {
  const { slug } = await params;
  const post = await publishedBlog(slug);
  return buildMetadata({ title: post?.seo?.title || post?.title || "Article not found", description: post?.seo?.description || post?.excerpt || "", path: "/blog/" + slug, noIndex: !post });
}
export default async function BlogDetail({ params }: Context) {
  const post = await publishedBlog((await params).slug);
  if (!post) notFound();
  return <>
    <PageHero icon={BookOpen} eyebrow={post.category.name} title={post.title} description={post.excerpt} />
    <SectionShell title="Article">
      <article className="grid gap-4 rounded-lg bg-white p-5 text-base leading-8 text-slate-700">
        {articleParagraphs(post.content).map((paragraph, i) => <p key={i} className="whitespace-pre-wrap">{paragraph}</p>)}
      </article>
    </SectionShell>
  </>;
}
