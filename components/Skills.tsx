import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="section-band section-band--alt">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="section-title">Skills</h2>
          <p className="section-copy mt-4">
            Technical strengths drawn from product engineering, applied AI, and research software delivery.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-3xl border border-[var(--border)] bg-white p-6 sm:p-8"
            >
              <h3 className="text-xl font-semibold text-[var(--ink)]">{group.category}</h3>
              <ul className="mt-5 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[1.05rem] leading-[1.7] text-[var(--muted)]">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
