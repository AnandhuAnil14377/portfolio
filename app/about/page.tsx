import Navbar from "@/components/Navbar";
import ScrollScrubShowcase from "@/components/ScrollScrubShowcase";
import ContactSection from "@/sections/ContactSection";
import FooterSection from "@/sections/FooterSection";
import AboutHero from "./sections/AboutHero";
import AboutStory from "./sections/AboutStory";
import AboutEditingStudio from "./sections/AboutEditingStudio";
import AboutTimeline from "./sections/AboutTimeline";
import AboutTools from "./sections/AboutTools";
import AboutAchievements from "./sections/AboutAchievements";

export const metadata = {
  title: "About — Anandhu Anil | AI Growth Engineer",
  description:
    "Learn about Anandhu Anil — AI Growth Engineer, AI Automation & MarTech specialist based in Ahmedabad, Gujarat. Experience at Vanshi Wealth, Krishna Constructions, and GLS University.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutHero />
        <AboutStory />
        <AboutEditingStudio />
        <AboutTimeline />
        <ScrollScrubShowcase
          sectionId="motion-reel-scrub"
          initialSequence="seq02"
          nextSectionId="tools"
        />
        <AboutTools />
        <AboutAchievements />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
