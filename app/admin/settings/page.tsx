import { SettingsManager } from "@/components/admin/settings-manager";
import { adminMetadata } from "@/lib/seo/metadata";
export const metadata = adminMetadata("Website Settings", "Manage website settings.");
export default function Page() { return <SettingsManager />; }
