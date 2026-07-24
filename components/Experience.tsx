import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section-band section-band--raised">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="section-title">Work Experience</h2>
          <p className="section-copy mt-4">
            From enterprise SAP platforms to AI-powered product systems and research software for computational
            neuroscience.
          </p>
        </div>

        <div className="space-y-6">
          {experience.map((job) => (
            <article
              key={`${job.company}-${job.title}-${job.period}`}
              className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_10px_40px_rgba(26,26,27,0.04)] sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-[var(--ink)]">{job.title}</h3>
                  <p className="mt-1 text-lg font-medium text-[var(--accent-dark)]">{job.company}</p>
                </div>
                <div className="text-sm text-[var(--muted)] sm:text-right">
                  <p>{job.location}</p>
                  <p className="mt-1 font-semibold text-[var(--ink)]">{job.period}</p>
                  <p className="mt-1">{job.type}</p>
                </div>
              </div>

              <p className="section-copy mt-5 max-w-3xl">{job.description}</p>

              <div className="mt-6">
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                  Key Achievements
                </h4>
                <ul className="mt-3 space-y-2.5 text-[1.05rem] leading-[1.7] text-[var(--muted)]">
                  {job.achievements.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
