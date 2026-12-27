import { notFound } from "next/navigation";
import { BookOpen } from "lucide-react";
import { BlogGrid } from "@/components/site/blog-grid";
import { PageHero } from "@/components/site/page-hero";
import { SectionShell } from "@/components/site/section-shell";
import { blogPosts } from "@/content/site";
import { buildMetadata } from "@/lib/seo/metadata";

type BlogDetailContext = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogDetailContext) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return buildMetadata({
      title: "Insurance Blog",
      description: "Read insurance guides and educational articles from Insurance Kendra.",
      path: "/blog"
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`
  });
}

export default async function BlogDetailPage({ params }: BlogDetailContext) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <PageHero icon={BookOpen} eyebrow={post.category} title={post.title} description={post.excerpt} />
      <SectionShell title="Article Overview">
        <article className="max-w-none rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-base leading-8 text-slate-700">
            This blog article is ready for CMS-powered SEO content. The admin dashboard will control the article body,
            headings, images, metadata, Open Graph fields, category assignment, and publishing status.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-700">
            Insurance Kendra content should explain coverage, exclusions, claim process, waiting periods, documentation,
            and practical comparison points in clear language for Indian customers.
          </p>
        </article>
      </SectionShell>
      <SectionShell tone="gray" title="More Guides">
        <BlogGrid limit={3} />
      </SectionShell>
    </>
  );
}
