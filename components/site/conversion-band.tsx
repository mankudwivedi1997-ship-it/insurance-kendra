import { PhoneCall, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";

export function ConversionBand() {
  return (
    <section className="bg-brand-blue">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 text-white sm:px-6 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-100">Need a quick recommendation?</p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Get a free insurance guidance call</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-50">
            Share your requirement and we will help you compare coverage, benefits, exclusions and claim-related checks before you decide.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" variant="secondary">
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            Request Call Back
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Ask A Question
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
