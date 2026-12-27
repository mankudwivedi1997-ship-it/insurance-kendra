import { StandardPage } from "@/components/site/standard-page";
import { pageContent } from "@/content/site";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata.claims;

export default function ClaimAssistancePage() {
  return <StandardPage {...pageContent.claims} />;
}
