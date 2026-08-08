import type { Metadata } from "next";
import StoryPage from "@/components/Story";

export const metadata: Metadata = {
  title: "Our Story | BRIM Burgers",
  description: "From one flat-top to a growing halal smash burger brand — the story behind BRIM Burgers.",
};

export default function Page() {
  return <StoryPage />;
}
