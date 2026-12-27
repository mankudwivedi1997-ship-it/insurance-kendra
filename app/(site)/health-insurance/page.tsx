import { StandardPage } from "@/components/site/standard-page";
import { pageContent } from "@/content/site";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata.health;

export default function HealthInsurancePage() {
  return <StandardPage {...pageContent.health} />;
}
