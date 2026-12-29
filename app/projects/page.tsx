import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/sections/FooterSection";
import ProjectsHero from "./sections/ProjectsHero";
import ProjectsGrid from "./sections/ProjectsGrid";

export const metadata = {
  title: "Projects — Anandhu Anil",
  description:
    "Explore the full project portfolio of Anandhu Anil — web development, video editing, motion graphics, graphic design, and more.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main>
        <ProjectsHero />
        <Suspense fallback={<div className="min-h-[40vh] bg-[#03080a]" />}>
          <ProjectsGrid />
        </Suspense>
      </main>
      <FooterSection />
    </>
  );
}
