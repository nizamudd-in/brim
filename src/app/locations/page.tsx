import type { Metadata } from "next";
import WorldJourney from "@/components/Locations/WorldJourney";
import LocationsFranchiseCta from "@/components/Locations/LocationsFranchiseCta";

export const metadata: Metadata = {
  title: "Restaurant Locator | BRIM Burgers",
  description: "BRIM Burgers around the world — from our flat-top grill to cities across the globe.",
};

export default function Page() {
  return (
    <>
      <WorldJourney />
      <LocationsFranchiseCta />
    </>
  );
}
