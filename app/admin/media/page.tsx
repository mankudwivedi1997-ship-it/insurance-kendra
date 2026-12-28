import { MediaManager } from "@/components/admin/media-manager";
import { adminMetadata } from "@/lib/seo/metadata";
export const metadata = adminMetadata("Media", "Upload website images.");
export default function Page() { return <MediaManager />; }
