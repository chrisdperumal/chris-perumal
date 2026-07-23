"use client";

import { useEffect } from "react";

export default function AboutRedirect() {
  useEffect(() => {
    window.location.replace("/#experience");
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 text-[var(--muted)] sm:px-6">
      Redirecting to experience…
    </section>
  );
}
