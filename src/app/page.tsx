import Navbar from "@/components/Navbar";
import HeroVideo from "@/components/HeroVideo";
import SplitSlider from "@/components/SplitSlider";
import StackCards from "@/components/StackCards";
import DiagonalGallery from "@/components/DiagonalGallery";
import PlaneReveal from "@/components/PlaneReveal";
import FranchiseSection from "@/components/FranchiseSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroVideo />
      <SplitSlider />
      <StackCards />
      <DiagonalGallery />
      <PlaneReveal />
      <FranchiseSection />
    </main>
  );
}
