import { PageManager } from "@/components/admin/page-manager";
import { adminMetadata } from "@/lib/seo/metadata";
export const metadata = adminMetadata("Admin Pages", "Manage website page content.");
export default function AdminPagesPage() { return <PageManager />; }
