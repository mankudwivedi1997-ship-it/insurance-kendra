import { ManagedLegalPage, legalMetadata } from "@/components/site/managed-legal-page";
export const dynamic = "force-dynamic";
export async function generateMetadata() { return legalMetadata("privacy-policy"); }
export default function Page() { return <ManagedLegalPage slug="privacy-policy" />; }
