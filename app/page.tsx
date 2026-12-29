import Navbar from "@/components/Navbar";
import HeroSection from "@/sections/HeroSection";
import CommandCenterSection from "@/sections/CommandCenterSection";
import TechWorkstationSection from "@/sections/TechWorkstationSection";
import ProjectsSection from "@/sections/ProjectsSection";
import AboutSection from "@/sections/AboutSection";
import ContactSection from "@/sections/ContactSection";
import FooterSection from "@/sections/FooterSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="w-full">
        <HeroSection />
        <CommandCenterSection />
        <TechWorkstationSection />
        <ProjectsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
