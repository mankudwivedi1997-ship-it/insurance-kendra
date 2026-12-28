import { SectionShell } from "@/components/site/section-shell";

export function replacesTemplate(content: unknown) {
  return Boolean(content && typeof content === "object" && "replaceTemplate" in content && content.replaceTemplate === true);
}

export function CmsSections({ content }: { content: unknown }) {
  const sections = (content as { sections?: unknown } | null)?.sections;
  if (!Array.isArray(sections)) return null;
  return <>{sections.map((section, index) => {
    if (!section || typeof section.title !== "string" || typeof section.body !== "string") return null;
    return <SectionShell key={index} title={section.title}>
      <article className="whitespace-pre-wrap leading-8 text-slate-700">{section.body}</article>
    </SectionShell>;
  })}</>;
}
