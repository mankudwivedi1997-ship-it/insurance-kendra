import { ModulePage } from "@/components/admin/module-page";
import { adminModules } from "@/content/admin";
import { adminMetadata } from "@/lib/seo/metadata";

export const metadata = adminMetadata("Admin Testimonials", "Manage testimonial content in the CMS.");

export default function AdminTestimonialsPage() {
  return <ModulePage {...adminModules.testimonials} />;
}
