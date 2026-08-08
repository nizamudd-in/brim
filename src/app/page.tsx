import HeroVideo from "@/components/HeroVideo";
import HomeSecondaryCta from "@/components/HomeSecondaryCta";
import SplitSlider from "@/components/SplitSlider";
import StackCards from "@/components/StackCards";
import DiagonalGallery from "@/components/DiagonalGallery";
import PlaneReveal from "@/components/PlaneReveal";
import FranchiseSection from "@/components/FranchiseSection";

export default function Home() {
  return (
    <main>
      <HeroVideo />
      <HomeSecondaryCta />
      <SplitSlider />
      <StackCards />
      <DiagonalGallery />
      <PlaneReveal />
      <FranchiseSection />
    </main>
  );
}
