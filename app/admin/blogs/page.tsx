import { BlogManager } from "@/components/admin/blog-manager";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin Blogs", "Manage insurance articles and publishing.");

export default function AdminBlogsPage() {
  return <BlogManager />;
}
