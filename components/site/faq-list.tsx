export function FaqList({ questions }: { questions: string[] }) {
  return (
    <div className="grid gap-3">
      {questions.map((question) => (
        <details key={question} className="rounded-lg border border-slate-200 bg-white p-4">
          <summary className="cursor-pointer text-sm font-semibold text-slate-950">{question}</summary>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            This answer will be editable from the CMS. Insurance Kendra will provide practical, policy-aware guidance for this topic.
          </p>
        </details>
      ))}
    </div>
  );
}
