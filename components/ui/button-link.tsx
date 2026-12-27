import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-semibold shadow-sm transition focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2",
        variant === "primary" && "bg-brand-blue text-white hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-md",
        variant === "secondary" && "border border-blue-200 bg-white text-brand-blue hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-md",
        variant === "ghost" && "text-brand-blue hover:bg-blue-50"
      )}
    >
      {children}
      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </Link>
  );
}
