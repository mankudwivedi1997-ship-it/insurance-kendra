import { RecordManager } from "@/components/admin/record-manager";
import { adminMetadata } from "@/lib/seo/metadata";
export const metadata = adminMetadata("faqs", "Manage faqs.");
export default function Page() { return <RecordManager kind="faqs" />; }
