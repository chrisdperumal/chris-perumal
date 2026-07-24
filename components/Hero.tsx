"use client";

import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:py-20">
        <div className="animate-rise-delayed relative order-2 mx-auto w-full max-w-md lg:order-1 lg:mx-0 lg:max-w-none">
          <div
            role="img"
            aria-label="Professional portrait of Chris Davis Perumal"
            onContextMenu={(event) => event.preventDefault()}
            className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/80 shadow-[0_28px_70px_rgba(26,26,27,0.12)]"
          >
            <div
              className="hero-photo absolute inset-0"
              style={{ backgroundImage: `url(${profile.photo})` }}
              aria-hidden="true"
            />
            <div className="absolute inset-0" aria-hidden="true" />
          </div>
        </div>

        <div className="animate-rise order-1 flex flex-col justify-center lg:order-2">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)] sm:text-sm">
            {profile.role}
          </p>

          <h1 className="mt-5 font-[family-name:var(--font-display)] text-[clamp(2.4rem,5.5vw,4.4rem)] uppercase leading-[1.05] tracking-[0.045em] text-[var(--ink)]">
            <span className="block">Chris Davis</span>
            <span className="block">Perumal</span>
          </h1>

          <p className="mt-4 text-sm font-medium tracking-[0.02em] text-[var(--muted)]">
            {profile.location}
          </p>

          <div className="mt-8 max-w-xl space-y-4 border-t border-[var(--border)] pt-8">
            <p className="text-lg font-medium leading-[1.65] text-[var(--ink)] sm:text-[1.2rem]">
              {profile.headline}
            </p>
            <p className="section-copy">{profile.summary}</p>
          </div>

          <p className="mt-6 text-sm font-medium tracking-[0.02em] text-[var(--accent-dark)]">
            {profile.availability.join(" · ")}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#research"
              className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-dark)]"
            >
              View Research
            </a>
            <a
              href="#contact"
              className="rounded-full border border-[var(--border-strong)] bg-white/85 px-6 py-3 text-sm font-semibold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
