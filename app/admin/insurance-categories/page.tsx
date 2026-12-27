import { ComparisonAdmin } from "@/components/admin/comparison-admin";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin Insurance Categories", "Manage insurance category content in the CMS.");

export default function AdminInsuranceCategoriesPage() {
  return <ComparisonAdmin mode="categories" />;
}
