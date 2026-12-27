import { ModulePage } from "@/components/admin/module-page";
import { adminModules } from "@/content/admin";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin SEO Settings", "Manage metadata, schema, sitemap and robots settings.");

export default function AdminSeoPage() {
  return <ModulePage {...adminModules.seo} />;
}
