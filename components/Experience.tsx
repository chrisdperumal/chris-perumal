import { experience, profile } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-[var(--border)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Career</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[var(--ink)] sm:text-5xl">
            Work Experience
          </h2>
          <p className="mt-4 text-[var(--muted)]">
            A path from enterprise SAP applications to product engineering, cloud tooling, and applied machine learning.
          </p>
        </div>

        <div className="space-y-6">
          {experience.map((job) => (
            <article
              key={`${job.company}-${job.title}-${job.period}`}
              className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_10px_40px_rgba(15,23,42,0.04)] sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-[var(--ink)]">{job.title}</h3>
                  <p className="mt-1 text-lg text-[var(--accent-dark)]">{job.company}</p>
                </div>
                <div className="text-sm text-[var(--muted)] sm:text-right">
                  <p>{job.location}</p>
                  <p className="mt-1 font-medium text-[var(--ink)]">{job.period}</p>
                  <p className="mt-1">{job.type}</p>
                </div>
              </div>

              <p className="mt-5 max-w-3xl leading-relaxed text-[var(--muted)]">{job.description}</p>

              <div className="mt-6">
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                  Key Achievements
                </h4>
                <ul className="mt-3 space-y-2 text-[var(--muted)]">
                  {job.achievements.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-1 text-xs font-medium text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border border-dashed border-[var(--accent)]/40 bg-[var(--accent-soft)] p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-[var(--ink)]">Currently Available</h3>
          <p className="mt-3 max-w-3xl text-[var(--muted)]">
            I&apos;m interested in opportunities where thoughtful software, research-minded iteration, and product
            quality matter. Open to full-time roles, consulting, and collaborative product work.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {profile.availability.map((item) => (
              <span
                key={item}
                className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[var(--accent-dark)] shadow-sm"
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
