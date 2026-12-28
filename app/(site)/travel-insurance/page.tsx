import { ManagedStandardPage } from "@/components/site/managed-standard-page";
import { publicPageMetadata } from "@/lib/seo/metadata";
import { managedMetadata } from "@/lib/cms/pages";
export const dynamic = "force-dynamic";

export async function generateMetadata() { return managedMetadata("travel-insurance", publicPageMetadata.travel); }

export default function TravelInsurancePage() {
  return <ManagedStandardPage slug="travel-insurance" contentKey="travel" />;
}
