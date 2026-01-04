import type { Metadata } from "next";
import { Roboto_Slab, Roboto_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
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
        className={`${robotoSlab.variable} ${robotoMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
