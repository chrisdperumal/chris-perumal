const projects = [
  {
    name: "Customer Insights Dashboard",
    description:
      "Responsive analytics platform that unified product and support metrics to improve decision making.",
    stack: "Next.js, TypeScript, PostgreSQL",
  },
  {
    name: "Workflow Automation Service",
    description:
      "Event-driven backend service that reduced manual operations and improved delivery reliability.",
    stack: "Node.js, AWS, Serverless",
  },
  {
    name: "Developer Experience Toolkit",
    description:
      "Shared tooling for CI/CD, observability, and quality gates across multiple engineering teams.",
    stack: "GitHub Actions, Terraform, OpenTelemetry",
  },
];

export default function ProjectsPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold sm:text-4xl">Projects</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.name} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="text-xl font-semibold">{project.name}</h2>
            <p className="mt-3 text-sm text-slate-300">{project.description}</p>
            <p className="mt-4 text-xs uppercase tracking-wide text-cyan-300">{project.stack}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
