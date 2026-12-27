import { ModulePage } from "@/components/admin/module-page";
import { adminModules } from "@/content/admin";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin Website Settings", "Manage website-wide Insurance Kendra settings.");

export default function AdminSettingsPage() {
  return <ModulePage {...adminModules.settings} />;
}
