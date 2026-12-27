import { ModulePage } from "@/components/admin/module-page";
import { adminModules } from "@/content/admin";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin Media Library", "Manage images and media assets.");

export default function AdminMediaPage() {
  return <ModulePage {...adminModules.media} />;
}
