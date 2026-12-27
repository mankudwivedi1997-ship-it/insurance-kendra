import { StandardPage } from "@/components/site/standard-page";
import { pageContent } from "@/content/site";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata.motor;

export default function MotorInsurancePage() {
  return <StandardPage {...pageContent.motor} />;
}
