import Navbar from "@/components/Navbar";
import FooterSection from "@/sections/FooterSection";
import MotionHero from "./sections/MotionHero";
import MotionGrid from "./sections/MotionGrid";

export const metadata = {
  title: "Motion Graphics — Anandhu Anil",
  description:
    "Motion graphics, logo animations, typography animation, UI motion design, and Lottie files by Anandhu Anil.",
};

export default function MotionPage() {
  return (
    <>
      <Navbar />
      <main>
        <MotionHero />
        <MotionGrid />
      </main>
      <FooterSection />
    </>
  );
}
