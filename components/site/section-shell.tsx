type SectionShellProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  tone?: "white" | "gray";
};

export function SectionShell({ eyebrow, title, description, children, tone = "white" }: SectionShellProps) {
  return (
    <section className={tone === "gray" ? "bg-brand-gray" : "bg-white"}>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-8 max-w-3xl">
          {eyebrow ? <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand-blue">{eyebrow}</p> : null}
          <h2 className="text-2xl font-bold tracking-normal text-slate-950 sm:text-4xl">{title}</h2>
          {description ? <p className="mt-3 text-base leading-7 text-slate-600">{description}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
