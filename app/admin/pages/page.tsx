import { ModulePage } from "@/components/admin/module-page";
import { adminModules } from "@/content/admin";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin Pages", "Manage CMS-driven public pages for Insurance Kendra.");

export default function AdminPagesPage() {
  return <ModulePage {...adminModules.pages} />;
}
