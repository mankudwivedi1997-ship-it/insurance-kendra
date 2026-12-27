import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
  size?: "sm" | "md" | "lg";
};

const logoSizes = {
  sm: "h-10 w-36",
  md: "h-12 w-44",
  lg: "h-14 w-52",
};

const imageSizes = {
  sm: "144px",
  md: "176px",
  lg: "208px",
};

export function BrandLogo({ className, priority = false, size = "md" }: BrandLogoProps) {
  return (
    <span className={cn("relative block overflow-hidden rounded-md bg-white", logoSizes[size], className)}>
      <Image
        src="/images/insurance-kendra-logo.webp"
        alt="Insurance Kendra"
        fill
        priority={priority}
        sizes={imageSizes[size]}
        className="object-cover object-center"
      />
    </span>
  );
}
