import { ModulePage } from "@/components/admin/module-page";
import { adminModules } from "@/content/admin";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin Blog Categories", "Manage blog categories in the CMS.");

export default function AdminBlogCategoriesPage() {
  return <ModulePage {...adminModules.blogCategories} />;
}
