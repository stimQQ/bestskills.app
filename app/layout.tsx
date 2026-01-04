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
  title: "BestSkills - Curated Agent Skills for Claude, Cursor & Codex",
  description: "Hand-picked collection of high-quality agent skills for AI agents and assistants. Find the best SKILL.md files for Claude Desktop, Claude Code, Cursor, and more.",
  keywords: "agent skills, claude skills, claude desktop, codex skills, cursor skills, SKILL.md, AI agent, AI assistant",
  openGraph: {
    title: "BestSkills - Curated Agent Skills for Claude, Cursor & Codex",
    description: "Hand-picked collection of high-quality agent skills for AI agents and assistants.",
    url: "https://bestskills.app",
    siteName: "BestSkills",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BestSkills - Curated Agent Skills",
    description: "Hand-picked collection of high-quality agent skills for AI agents and assistants.",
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
