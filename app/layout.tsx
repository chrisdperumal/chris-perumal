import type { Metadata } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const display = Newsreader({
  subsets: ["latin"],
  variable: "--font-display-family",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body-family",
});

export const metadata: Metadata = {
  title: "Chris Perumal | Software Engineer",
  description:
    "Portfolio of Chris Davis Perumal — software engineer building AI-powered platforms and research software for computational neuroscience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full text-[var(--ink)]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
