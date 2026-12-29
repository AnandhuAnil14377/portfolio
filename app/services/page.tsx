import Navbar from "@/components/Navbar";
import FooterSection from "@/sections/FooterSection";
import ServicesHero from "./sections/ServicesHero";
import ServicesGrid from "./sections/ServicesGrid";
import ServicesProcess from "./sections/ServicesProcess";
import ServicesCTA from "./sections/ServicesCTA";

export const metadata = {
  title: "Services — Anandhu Anil",
  description:
    "Explore services offered by Anandhu Anil — Video Editing, Motion Graphics, Graphic Design, Web Development, Content Creation, and Branding.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServicesHero />
        <ServicesGrid />
        <ServicesProcess />
        <ServicesCTA />
      </main>
      <FooterSection />
    </>
  );
}
