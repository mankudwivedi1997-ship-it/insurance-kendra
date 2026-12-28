import { ManagedStandardPage } from "@/components/site/managed-standard-page";
import { ClaimEnquiry } from "@/components/site/claim-enquiry";
import { SectionShell } from "@/components/site/section-shell";
import { publicPageMetadata } from "@/lib/seo/metadata";
import { managedMetadata } from "@/lib/cms/pages";
export const dynamic = "force-dynamic";

export async function generateMetadata() { return managedMetadata("claim-assistance", publicPageMetadata.claims); }

export default function ClaimAssistancePage() {
  return <><ManagedStandardPage slug="claim-assistance" contentKey="claims" /><SectionShell title="Claim support"><ClaimEnquiry /></SectionShell></>;
}
