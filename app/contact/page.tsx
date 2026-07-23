export default function ContactPage() {
  const mailtoHref =
    "mailto:contact@chrisperumal.com?subject=Portfolio%20Inquiry&body=Hi%20Chris%2C%0A%0AI%20would%20like%20to%20connect%20about...";

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold sm:text-4xl">Contact</h1>
      <p className="max-w-2xl text-slate-300">
        Interested in collaborating or discussing an opportunity? Reach out and I will get back to you.
      </p>
      <a
        href={mailtoHref}
        className="inline-flex items-center rounded-full bg-cyan-400 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-cyan-300"
      >
        Send an Email
      </a>
      <p className="text-sm text-slate-400">Email: contact@chrisperumal.com</p>
    </section>
  );
}
