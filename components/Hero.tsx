import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:py-20">
        <div className="animate-rise space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            {profile.role}
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-5xl leading-[1.05] text-[var(--ink)] sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
            {profile.headline}
          </p>
          <p className="max-w-xl text-base leading-relaxed text-[var(--muted)]">{profile.summary}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-dark)]"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-[var(--border-strong)] bg-white/70 px-6 py-3 text-sm font-semibold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="animate-rise-delayed relative hidden min-h-[22rem] lg:block">
          <div className="absolute inset-0 overflow-hidden rounded-[2rem] border border-white/60 bg-[linear-gradient(160deg,#d9efe9_0%,#e8eef8_45%,#f7f4ea_100%)] shadow-[0_30px_80px_rgba(15,23,42,0.12)]">
            <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-[var(--accent)]/20 blur-2xl" />
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-[linear-gradient(180deg,transparent,rgba(15,23,42,0.08))]" />
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-dark)]">
                {profile.tagline}
              </p>
              <p className="mt-3 max-w-sm text-2xl font-semibold leading-snug text-[var(--ink)]">
                Full-stack craftsmanship with research-minded problem solving.
              </p>
              <p className="mt-4 text-sm text-[var(--muted)]">{profile.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
