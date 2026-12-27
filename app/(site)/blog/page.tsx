import { BookOpen } from "lucide-react";
import { BlogGrid } from "@/components/site/blog-grid";
import { PageHero } from "@/components/site/page-hero";
import { SectionShell } from "@/components/site/section-shell";
import { blogCategories } from "@/content/site";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata.blog;

export default function BlogIndexPage() {
  return (
    <>
      <PageHero
        icon={BookOpen}
        eyebrow="Insurance Blog"
        title="Insurance Education, Guides And Claim Support Articles"
        description="Browse practical insurance explainers across health, life, motor, travel, claims, and insurance education."
      />
      <SectionShell title="Categories" description="Use categories to organize CMS-driven blog content.">
        <div className="flex flex-wrap gap-2">
          {blogCategories.map((category) => (
            <span key={category} className="rounded-md border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-medium text-brand-blue">
              {category}
            </span>
          ))}
        </div>
      </SectionShell>
      <SectionShell tone="gray" title="Latest Articles">
        <BlogGrid />
      </SectionShell>
    </>
  );
}
