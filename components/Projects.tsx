"use client";

import { useMemo, useState } from "react";
import { projectFilters, projects } from "@/lib/data";

type Filter = (typeof projectFilters)[number];

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const list = filter === "All" ? projects : projects.filter((project) => project.category === filter);
    return showAll ? list : list.slice(0, 4);
  }, [filter, showAll]);

  const totalForFilter =
    filter === "All" ? projects.length : projects.filter((project) => project.category === filter).length;

  return (
    <section id="projects" className="scroll-mt-24 border-t border-[var(--border)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Portfolio</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[var(--ink)] sm:text-5xl">
            Featured Projects
          </h2>
          <p className="mt-4 text-[var(--muted)]">
            Selected work across product engineering, research interfaces, web platforms, and developer tooling.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {projectFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setFilter(item);
                setShowAll(false);
              }}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === item
                  ? "bg-[var(--accent)] text-white"
                  : "border border-[var(--border)] bg-white text-[var(--muted)] hover:text-[var(--accent)]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.name}
              className="flex flex-col rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_10px_40px_rgba(15,23,42,0.04)] sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-2xl font-semibold text-[var(--ink)]">{project.name}</h3>
                <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-dark)]">
                  {project.category}
                </span>
              </div>
              <p className="mt-4 leading-relaxed text-[var(--muted)]">{project.description}</p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink)]">Tech Stack</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink)]">Key Features</h4>
                <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.links?.paper ? (
                <div className="mt-auto pt-6">
                  <a
                    href={project.links.paper}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex text-sm font-semibold text-[var(--accent-dark)] transition hover:text-[var(--accent)]"
                  >
                    View Publication →
                  </a>
                </div>
              ) : null}
            </article>
          ))}
        </div>

        {totalForFilter > 4 ? (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              className="rounded-full border border-[var(--border-strong)] bg-white px-6 py-3 text-sm font-semibold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {showAll ? "Show Fewer Projects" : "Show More Projects"}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
