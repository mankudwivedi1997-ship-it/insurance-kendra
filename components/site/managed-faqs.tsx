import { SectionShell } from "@/components/site/section-shell";
export function ManagedFaqs({ items }: { items: { id: string; question: string; answer: string }[] }) {
  return <SectionShell title="Frequently Asked Questions">
    <div className="grid gap-3">{items.map(item => <details key={item.id} className="rounded-lg border bg-white p-4">
      <summary className="cursor-pointer font-semibold">{item.question}</summary>
      <p className="mt-3 text-sm leading-6 text-slate-700">{item.answer}</p>
    </details>)}</div>
  </SectionShell>;
}
