"use client";

import { FormEvent, useState } from "react";
import { profile } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(formEl);

    // Honeypot — bots fill this; humans leave it empty
    if (String(form.get("_gotcha") || "").trim()) {
      setStatus("sent");
      return;
    }

    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();

    setStatus("sending");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio inquiry from ${name || "a visitor"}`,
          _template: "table",
          _replyto: email,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send");
      }

      formEl.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section-band section-band--soft">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-copy mt-4">
            Interested in collaborating or discussing an opportunity? Send a note and I&apos;ll get back to you.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-3xl border border-[var(--accent)]/25 bg-[var(--accent)] p-6 text-white shadow-[0_16px_48px_rgba(42,68,102,0.22)] sm:p-8">
            <h3 className="text-2xl font-semibold tracking-tight">Contact Information</h3>
            <p className="mt-2 text-sm text-white/80">
              Prefer email or LinkedIn for opportunities and research collaborations.
            </p>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">Email</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-lg font-semibold text-white underline-offset-4 transition hover:underline"
                  >
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">Location</dt>
                <dd className="mt-2 text-lg font-medium text-white">{profile.location}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">LinkedIn</dt>
                <dd className="mt-2">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-lg font-semibold text-white underline-offset-4 transition hover:underline"
                  >
                    linkedin.com/in/chris-perumal
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">GitHub</dt>
                <dd className="mt-2">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-lg font-semibold text-white underline-offset-4 transition hover:underline"
                  >
                    github.com/chrisdperumal
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[var(--border)] bg-white/90 p-6 shadow-[0_10px_40px_rgba(26,26,27,0.04)] sm:p-8"
          >
            <h3 className="text-xl font-semibold text-[var(--ink)]">Send Me a Message</h3>
            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[var(--ink)]">Your Name</span>
                <input
                  name="name"
                  required
                  disabled={status === "sending"}
                  className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-[var(--ink)] outline-none transition focus:border-[var(--accent)] disabled:opacity-60"
                  placeholder="Jane Doe"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[var(--ink)]">Your Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  disabled={status === "sending"}
                  className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-[var(--ink)] outline-none transition focus:border-[var(--accent)] disabled:opacity-60"
                  placeholder="jane@example.com"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[var(--ink)]">Your Message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  disabled={status === "sending"}
                  className="w-full resize-y rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-[var(--ink)] outline-none transition focus:border-[var(--accent)] disabled:opacity-60"
                  placeholder="Tell me a little about the project or role..."
                />
              </label>
              {/* Honeypot field — hidden from users */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 inline-flex rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-dark)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "sending" ? "Sending…" : "Send Message"}
            </button>
            {status === "sent" ? (
              <p className="mt-3 text-sm text-[var(--accent)]">
                Message sent — I&apos;ll get back to you soon.
              </p>
            ) : null}
            {status === "error" ? (
              <p className="mt-3 text-sm text-red-600">
                Something went wrong. Email me directly at{" "}
                <a href={`mailto:${profile.email}`} className="underline">
                  {profile.email}
                </a>
                .
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
