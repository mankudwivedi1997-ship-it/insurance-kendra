import { StandardPage } from "@/components/site/standard-page";
import { pageContent } from "@/content/site";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata.term;

export default function TermLifeInsurancePage() {
  return <StandardPage {...pageContent.term} />;
}
