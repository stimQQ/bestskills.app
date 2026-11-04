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
  title: "BestSkills - AI Agent Skills for Writers, Designers & Creators",
  description: "Hand-reviewed AI agent skills for writing, design, covers, short video, social media and office work, picked from popular GitHub repos. Plain-language guides and one-line install commands for Claude, Codex and Cursor.",
  keywords: "ai skills for creators, claude skills, agent skills, writing skills, design skills, short video ai, xiaohongshu ai, ppt ai skill, SKILL.md",
  openGraph: {
    title: "BestSkills - AI Agent Skills for Creators",
    description: "Hand-reviewed AI agent skills for writing, design, video, social media and office work, explained in plain language.",
    url: "https://bestskills.app",
    siteName: "BestSkills",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BestSkills - AI Agent Skills for Creators",
    description: "Hand-reviewed AI agent skills for writing, design, video, social media and office work, explained in plain language.",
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
