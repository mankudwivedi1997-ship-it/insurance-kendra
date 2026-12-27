import { PolicyComparisonModule } from "@/components/site/policy-comparison-module";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata.compare;

export default function ComparePlansPage() {
  return <PolicyComparisonModule />;
}
