import { CategoryManager } from "@/components/admin/category-manager";
import { adminMetadata } from "@/lib/seo/metadata";
export const metadata = adminMetadata("Blog Categories", "Manage article categories.");
export default function Page() { return <CategoryManager />; }
