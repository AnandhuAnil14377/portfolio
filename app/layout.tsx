import type { Metadata, Viewport } from "next";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import Cursor from "@/components/Cursor";
import CommandPalette from "@/components/CommandPalette";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Anandhu Anil — AI Growth Engineer & Creative Developer",
  description:
    "Interactive 3D portfolio of Anandhu Anil — AI Growth Engineer shipping full-stack SaaS, n8n & LLM automations, A/B-tested MarTech funnels, and explainable ML.",
  keywords: [
    "Anandhu Anil",
    "AI Growth Engineer",
    "Creative Developer",
    "AI Automation",
    "MarTech",
    "Three.js",
    "Portfolio",
  ],
  authors: [{ name: "Anandhu Anil" }],
  openGraph: {
    title: "Anandhu Anil — AI Growth Engineer & Creative Developer",
    description:
      "AI growth engineer who ships code that brings in leads — 3D systems, AI workflows, MarTech funnels, and explainable ML.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased" data-scroll-behavior="smooth">
      <body
        className="min-h-screen"
        style={{ background: "#03080a", color: "#f0f9ff" }}
      >
        <Cursor />
        <CommandPalette />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
