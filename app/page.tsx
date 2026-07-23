import Link from "next/link";

export default function Home() {
  return (
    <section className="grid gap-10 md:grid-cols-[2fr_1fr] md:items-start">
      <div className="space-y-5">
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Software Engineer</p>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
          Building reliable, user-focused web products.
        </h1>
        <p className="max-w-2xl text-lg text-slate-300">
          I am Chris Perumal. I design and build scalable software solutions with a focus on product quality,
          maintainability, and responsive user experiences.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="rounded-full bg-cyan-400 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-white/20 px-5 py-2.5 font-semibold text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300"
          >
            Contact Me
          </Link>
        </div>
      </div>
      <aside className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-xl font-semibold">Core Skills</h2>
        <ul className="space-y-2 text-slate-300">
          <li>• Full-stack JavaScript / TypeScript</li>
          <li>• React, Next.js, and API design</li>
          <li>• Cloud deployment and system reliability</li>
        </ul>
      </aside>
    </section>
  );
}
