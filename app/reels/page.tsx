import Navbar from "@/components/Navbar";
import FooterSection from "@/sections/FooterSection";
import ReelsHero from "./sections/ReelsHero";
import ReelsGrid from "./sections/ReelsGrid";

export const metadata = {
  title: "Reels — Anandhu Anil",
  description:
    "Watch video reels by Anandhu Anil — Instagram Reels, travel films, commercial edits, and motion content.",
};

export default function ReelsPage() {
  return (
    <>
      <Navbar />
      <main>
        <ReelsHero />
        <ReelsGrid />
      </main>
      <FooterSection />
    </>
  );
}
