import type { Metadata } from "next";
import HalalPage from "@/components/Halal/HalalPage";

export const metadata: Metadata = {
  title: "Halal. Without Compromise. | BRIM Burgers",
  description: "How BRIM Burgers certifies, traces, and audits every batch of halal meat — farm to flat-top.",
};

export default function Page() {
  return <HalalPage />;
}
