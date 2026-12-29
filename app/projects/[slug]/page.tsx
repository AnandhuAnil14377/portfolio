import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import FooterSection from "@/sections/FooterSection";
import ProjectDetailClient from "./ProjectDetailClient";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const titleSlug = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    title: `${titleSlug} — Anandhu Anil`,
    description: `Case study for ${titleSlug} by Anandhu Anil — Creative Technologist & Visual Storyteller.`,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  return (
    <>
      <Navbar />
      <main>
        <ProjectDetailClient slug={slug} />
      </main>
      <FooterSection />
    </>
  );
}
