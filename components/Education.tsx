import { education, learningFocus } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-t border-[var(--border)] bg-[var(--surface-soft)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Learning</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[var(--ink)] sm:text-5xl">
            Education Journey
          </h2>
          <p className="mt-4 text-[var(--muted)]">
            Formal foundations in computer engineering and graduate study in computer science, paired with continuous applied learning.
          </p>
        </div>

        <div className="relative space-y-6 border-l border-[var(--border-strong)] pl-8">
          {education.map((item) => (
            <article key={item.school} className="relative">
              <span className="absolute -left-[2.4rem] top-7 h-3.5 w-3.5 rounded-full border-[3px] border-[var(--accent)] bg-white" />
              <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_10px_40px_rgba(15,23,42,0.04)] sm:p-7">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  {item.period}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-[var(--ink)]">{item.degree}</h3>
                <p className="mt-1 text-lg text-[var(--accent-dark)]">
                  {item.field}, {item.school}
                </p>
                <p className="mt-4 leading-relaxed text-[var(--muted)]">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-[var(--border)] bg-white p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            Currently expanding knowledge in
          </p>
          <h3 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-[var(--ink)]">
            Applied ML, Cloud Architecture & Product Engineering
          </h3>
          <div className="mt-5 flex flex-wrap gap-2">
            {learningFocus.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-1.5 text-sm text-[var(--ink)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
