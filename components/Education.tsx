import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="section-band section-band--raised">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="section-title">Education</h2>
          <p className="section-copy mt-4">
            Formal foundations in computer science, from undergraduate engineering to graduate research.
          </p>
        </div>

        <div className="relative space-y-6 border-l border-[var(--border-strong)] pl-8">
          {education.map((item) => (
            <article key={item.school} className="relative">
              <span className="absolute -left-[2.4rem] top-7 h-3.5 w-3.5 rounded-full border-[3px] border-[var(--accent)] bg-white" />
              <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_10px_40px_rgba(26,26,27,0.04)] sm:p-7">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  {item.period}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-[var(--ink)]">{item.degree}</h3>
                <p className="mt-1 text-lg font-medium text-[var(--accent-dark)]">
                  {item.field}, {item.school}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">{item.location}</p>
                {item.gpa ? (
                  <p className="mt-2 text-sm font-semibold text-[var(--ink)]">GPA: {item.gpa}</p>
                ) : null}
                <p className="section-copy mt-4">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
