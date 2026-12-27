import { DashboardOverview } from "@/components/admin/dashboard-overview";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin Dashboard", "Manage Insurance Kendra leads, CMS content, SEO, media and settings.");

export default function AdminDashboardPage() {
  return <DashboardOverview />;
}
