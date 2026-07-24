import { publications, researchProjects } from "@/lib/data";

const statusStyles: Record<(typeof publications)[number]["status"], string> = {
  Published: "text-[var(--accent-dark)]",
  Conference: "text-[var(--muted)]",
  "In review": "text-[var(--accent)]",
};

export default function Research() {
  return (
    <section id="research" className="section-band section-band--soft">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <h2 className="section-title">Research</h2>
          <p className="section-copy mt-4">
            Computational neuroscience software for agent-based pain modeling—bridging simulation, visualization, and
            collaborative research.
          </p>
        </div>

        <div className="space-y-6">
          {researchProjects.map((project) => (
            <article
              key={project.name}
              className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_10px_40px_rgba(26,26,27,0.04)] sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
                <div>
                  <h3 className="text-2xl font-semibold text-[var(--ink)]">{project.name}</h3>
                  <p className="section-copy mt-4">{project.description}</p>

                  <div className="mt-6">
                    <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                      Highlights
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-[1.05rem] leading-[1.7] text-[var(--muted)]">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {project.image ? (
                  <div>
                    <a
                      href={project.links?.site}
                      target="_blank"
                      rel="noreferrer"
                      className="group relative block overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] shadow-[0_10px_30px_rgba(26,26,27,0.06)]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.image}
                        alt={`${project.name} 3D amygdala visualization`}
                        className="aspect-[4/3] w-full object-cover object-center transition duration-500 group-hover:scale-[1.02]"
                      />
                      {project.imageZoom ? (
                        <span className="absolute bottom-3 left-3 w-[30%] overflow-hidden rounded-xl border-2 border-white shadow-[0_12px_28px_rgba(0,0,0,0.45)] ring-1 ring-black/10">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={project.imageZoom}
                            alt={`${project.name} network detail`}
                            className="aspect-square w-full object-cover"
                          />
                          <span className="absolute left-2 top-2 rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                            Zoomed-In
                          </span>
                        </span>
                      ) : null}
                    </a>
                    <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
                      {project.links?.paper ? (
                        <a
                          href={project.links.paper}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center rounded-full border border-[var(--border-strong)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          View Publication
                        </a>
                      ) : null}
                      {project.links?.site ? (
                        <a
                          href={project.links.site}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-dark)]"
                        >
                          Visit Site
                        </a>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 border-t border-[var(--border)] pt-14">
          <div className="mb-8 max-w-2xl">
            <h3 className="section-title">Publications</h3>
            <p className="section-copy mt-4">
              Peer-reviewed work, conference contributions, and manuscripts in progress related to NeuroPainModel and
              central amygdala pain modeling.
            </p>
          </div>

          <div className="space-y-5">
            {publications.map((pub) => (
              <article
                key={pub.title}
                className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_10px_40px_rgba(26,26,27,0.04)] sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h4 className="max-w-3xl text-xl font-semibold leading-snug text-[var(--ink)]">{pub.title}</h4>
                  <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${statusStyles[pub.status]}`}>
                    {pub.status}
                  </p>
                </div>
                <p className="section-copy mt-3 text-[1rem]">{pub.authors}</p>
                <p className="mt-2 text-sm font-medium text-[var(--ink)]">
                  {pub.venue ? `${pub.venue} · ` : ""}
                  {pub.year}
                </p>
                {pub.url ? (
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex text-sm font-semibold text-[var(--accent-dark)] transition hover:text-[var(--accent)]"
                  >
                    View publication →
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
