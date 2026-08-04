import type { Metadata } from "next";
import MenuPage from "@/components/Menu/MenuPage";

export const metadata: Metadata = {
  title: "The Menu | BRIM Burgers",
  description: "Smash burgers, sandos, hot dogs and more — 100% halal, made fresh daily.",
};

export default function Page() {
  return <MenuPage />;
}
