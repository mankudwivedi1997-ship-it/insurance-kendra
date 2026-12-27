import { ModulePage } from "@/components/admin/module-page";
import { adminModules } from "@/content/admin";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin FAQs", "Manage reusable and page-specific FAQs.");

export default function AdminFaqsPage() {
  return <ModulePage {...adminModules.faqs} />;
}
