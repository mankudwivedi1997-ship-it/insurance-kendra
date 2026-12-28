import { ManagedStandardPage } from "@/components/site/managed-standard-page";
import { publicPageMetadata } from "@/lib/seo/metadata";
import { managedMetadata } from "@/lib/cms/pages";
export const dynamic = "force-dynamic";

export async function generateMetadata() { return managedMetadata("health-insurance", publicPageMetadata.health); }

export default function HealthInsurancePage() {
  return <ManagedStandardPage slug="health-insurance" contentKey="health" />;
}
