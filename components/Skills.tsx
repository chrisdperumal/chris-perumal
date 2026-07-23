import { expertise, methodologies, skillBars, tools } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-[var(--border)] bg-[var(--surface-soft)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Capabilities</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[var(--ink)] sm:text-5xl">
            Skills & Expertise
          </h2>
          <p className="mt-4 text-[var(--muted)]">
            Practical strengths shaped by enterprise delivery, product engineering, and research-driven experimentation.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-[var(--border)] bg-white p-6 sm:p-8">
            <h3 className="text-2xl font-semibold text-[var(--ink)]">Technical Proficiency</h3>
            <p className="mt-3 text-sm text-[var(--muted)]">
              Each percentage reflects confidence and depth from real-world project work.
            </p>
            <div className="mt-6 space-y-4">
              {skillBars.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-[var(--ink)]">{skill.name}</span>
                    <span className="text-[var(--muted)]">{skill.level}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-soft)]">
                    <div
                      className="skill-bar h-full rounded-full bg-[linear-gradient(90deg,var(--accent),#2dd4bf)]"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[var(--border)] bg-white p-6 sm:p-8">
            <h3 className="text-2xl font-semibold text-[var(--ink)]">Tools & Technologies</h3>
            <p className="mt-3 text-sm text-[var(--muted)]">
              Daily companions across frontend, backend, cloud, and applied ML work.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {tools.map((tool) => (
                <div
                  key={tool}
                  className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-3"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-bold text-[var(--accent-dark)]">
                    {tool.charAt(0)}
                  </span>
                  <span className="text-sm font-medium text-[var(--ink)]">{tool}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-[var(--border)] bg-white p-6 sm:p-8">
          <h3 className="text-2xl font-semibold text-[var(--ink)]">Methodologies & Approaches</h3>
          <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">
            Beyond languages and frameworks, these practices guide how I design, ship, and improve software.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {methodologies.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-2 text-sm text-[var(--ink)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-[var(--border)] bg-white p-6 sm:p-8">
          <h3 className="text-2xl font-semibold text-[var(--ink)]">Core Expertise</h3>
          <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">
            A practical mix of interface craft, cloud-backed systems, and applied AI experimentation.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {expertise.map((group) => (
              <div key={group.title}>
                <h4 className="text-lg font-semibold text-[var(--accent-dark)]">{group.title}</h4>
                <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                  {group.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
