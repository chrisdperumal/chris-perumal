"use client";

import { FormEvent, useState } from "react";
import { profile } from "@/lib/data";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(
      `Hi Chris,\n\n${message}\n\n— ${name}${email ? `\n${email}` : ""}`,
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("ready");
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-[var(--border)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Connect</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[var(--ink)] sm:text-5xl">
            Get In Touch
          </h2>
          <p className="mt-4 text-[var(--muted)]">
            Interested in collaborating or discussing an opportunity? Send a note and I&apos;ll get back to you.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface-soft)] p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-[var(--ink)]">Contact Information</h3>
            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${profile.email}`} className="text-[var(--ink)] transition hover:text-[var(--accent)]">
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">Location</dt>
                <dd className="mt-2 text-[var(--ink)]">{profile.location}</dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">LinkedIn</dt>
                <dd className="mt-2">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--ink)] transition hover:text-[var(--accent)]"
                  >
                    linkedin.com/in/chris-perumal
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_10px_40px_rgba(15,23,42,0.04)] sm:p-8"
          >
            <h3 className="text-xl font-semibold text-[var(--ink)]">Send Me a Message</h3>
            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[var(--ink)]">Your Name</span>
                <input
                  name="name"
                  required
                  className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-[var(--ink)] outline-none transition focus:border-[var(--accent)]"
                  placeholder="Jane Doe"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[var(--ink)]">Your Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-[var(--ink)] outline-none transition focus:border-[var(--accent)]"
                  placeholder="jane@example.com"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[var(--ink)]">Your Message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="w-full resize-y rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-[var(--ink)] outline-none transition focus:border-[var(--accent)]"
                  placeholder="Tell me a little about the project or role..."
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-dark)]"
            >
              Send Message
            </button>
            {status === "ready" ? (
              <p className="mt-3 text-sm text-[var(--muted)]">Opening your email client…</p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
