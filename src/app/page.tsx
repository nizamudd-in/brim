import Navbar from "@/components/Navbar";
import HeroVideo from "@/components/HeroVideo";
import SplitSlider from "@/components/SplitSlider";
import StackCards from "@/components/StackCards";
import HalalSection from "@/components/HalalSection";
import PlaneReveal from "@/components/PlaneReveal";
import FranchiseSection from "@/components/FranchiseSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroVideo />
      <SplitSlider />
      <StackCards />
      <HalalSection />
      <PlaneReveal />
      <FranchiseSection />
    </main>
  );
}
