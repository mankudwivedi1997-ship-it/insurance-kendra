import { ComparisonAdmin } from "@/components/admin/comparison-admin";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin Insurance Companies", "Manage insurer profiles in the Insurance Kendra CMS.");

export default function AdminInsuranceCompaniesPage() {
  return <ComparisonAdmin mode="companies" />;
}
