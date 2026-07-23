import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export const metadata: Metadata = {
  title: "Chris Perumal | Software Engineer",
  description:
    "Professional portfolio of Chris Perumal featuring experience, projects, and contact details.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-slate-950 text-slate-100">
        <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 sm:px-6">
          <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/90 py-4 backdrop-blur">
            <nav className="flex flex-wrap items-center justify-between gap-2 text-sm sm:text-base">
              <span className="font-semibold tracking-wide">Chris Perumal</span>
              <div className="flex flex-wrap items-center gap-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-slate-300 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>
          </header>
          <main className="flex-1 py-10">{children}</main>
          <footer className="border-t border-white/10 py-6 text-sm text-slate-400">
            © {new Date().getFullYear()} Chris Perumal
          </footer>
        </div>
      </body>
    </html>
  );
}
