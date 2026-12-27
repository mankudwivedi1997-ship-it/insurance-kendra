import { ComparisonAdmin } from "@/components/admin/comparison-admin";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin Plans", "Manage insurance plans and comparison data.");

export default function AdminPlansPage() {
  return <ComparisonAdmin mode="plans" />;
}
