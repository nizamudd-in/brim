import type { Metadata } from "next";
import FranchisePage from "@/components/Franchise/FranchisePage";

export const metadata: Metadata = {
  title: "Franchising | BRIM Burgers",
  description: "Own the UK's fastest-growing halal smash burger brand — franchises from £165,000.",
};

export default function Page() {
  return <FranchisePage />;
}
