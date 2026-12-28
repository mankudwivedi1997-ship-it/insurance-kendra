import { CmsPage } from "@/components/site/cms-page";
import { publishedPage } from "@/lib/cms/pages";
import { buildMetadata } from "@/lib/seo/metadata";
export const dynamic = "force-dynamic";
type Context = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Context) {
  const { slug } = await params;
  const page = await publishedPage(slug).catch(() => null);
  return buildMetadata({ title: page?.seo?.title || page?.title || "Page not found", description: page?.seo?.description || page?.subtitle || "", path: "/pages/" + slug, noIndex: !page });
}
export default async function Page({ params }: Context) { return <CmsPage slug={(await params).slug} />; }
