import { ManagedStandardPage } from "@/components/site/managed-standard-page";
import { publicPageMetadata } from "@/lib/seo/metadata";
import { managedMetadata } from "@/lib/cms/pages";
export const dynamic = "force-dynamic";

export async function generateMetadata() { return managedMetadata("motor-insurance", publicPageMetadata.motor); }

export default function MotorInsurancePage() {
  return <ManagedStandardPage slug="motor-insurance" contentKey="motor" />;
}
