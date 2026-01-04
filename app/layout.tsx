import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BestSkills - Curated Agent Skills with Tutorials for Claude, Cursor & Codex",
  description: "Quality over quantity. Hand-picked agent skills with detailed usage guides. Skip the noise - find battle-tested SKILL.md files for Claude, Cursor, Codex and AI agents.",
  keywords: "best agent skills, curated skills, claude skills tutorial, cursor skills guide, codex skills, SKILL.md, AI agent skills",
  openGraph: {
    title: "BestSkills - Curated Agent Skills with Tutorials",
    description: "Quality over quantity. Hand-picked agent skills with detailed usage guides for Claude, Cursor & Codex.",
    url: "https://bestskills.app",
    siteName: "BestSkills",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BestSkills - Curated Agent Skills with Tutorials",
    description: "Quality over quantity. Hand-picked agent skills with detailed usage guides for Claude, Cursor & Codex.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
