import Navbar from "@/components/Navbar";
import FooterSection from "@/sections/FooterSection";
import ContactHero from "./sections/ContactHero";
import ContactMain from "./sections/ContactMain";
import ContactFAQ from "./sections/ContactFAQ";

export const metadata = {
  title: "Contact — Anandhu Anil",
  description:
    "Get in touch with Anandhu Anil for freelance projects, collaborations, or any creative inquiry.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <ContactHero />
        <ContactMain />
        <ContactFAQ />
      </main>
      <FooterSection />
    </>
  );
}
