import { RecordManager } from "@/components/admin/record-manager";
import { adminMetadata } from "@/lib/seo/metadata";
export const metadata = adminMetadata("testimonials", "Manage testimonials.");
export default function Page() { return <RecordManager kind="testimonials" />; }
