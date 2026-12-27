import { StandardPage } from "@/components/site/standard-page";
import { pageContent } from "@/content/site";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata.travel;

export default function TravelInsurancePage() {
  return <StandardPage {...pageContent.travel} />;
}
