import { ManagedStandardPage } from "@/components/site/managed-standard-page";
import { publicPageMetadata } from "@/lib/seo/metadata";
import { managedMetadata } from "@/lib/cms/pages";
export const dynamic = "force-dynamic";

export async function generateMetadata() { return managedMetadata("term-life-insurance", publicPageMetadata.term); }

export default function TermLifeInsurancePage() {
  return <ManagedStandardPage slug="term-life-insurance" contentKey="term" />;
}
