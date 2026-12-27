import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { insuranceServices } from "@/content/site";

export function ServiceGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {insuranceServices.map((service) => {
        const Icon = service.icon;

        return (
          <Link
            href={service.href}
            key={service.title}
            className="group rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/10"
          >
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-blue-50 text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-semibold text-slate-950">{service.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{service.description}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue">
              Learn more
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
