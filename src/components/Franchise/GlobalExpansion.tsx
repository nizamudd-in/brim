"use client";

import React from "react";
import { GLOBAL_LOCATIONS } from "@/lib/franchise/content";
import LocationsMap from "./LocationsMap";

// Supplied campaign artwork, used exactly as provided — pins are already
// baked into the PNG, not recreated here.
const PAKISTAN_MAP_IMAGE = "/images/franchise/pakistan-locations-map.png";
const PAKISTAN_MAP_RATIO = "1620 / 971";

export default function GlobalExpansion() {
  return (
    <LocationsMap
      eyebrow="Our Presence"
      heading={
        <>
          Our global
          <br />
          expansion.
        </>
      }
      lead="From local communities to global cities, BRIM is expanding beyond the UK bringing our smash to more people across the world."
      locations={GLOBAL_LOCATIONS}
      mapImage={PAKISTAN_MAP_IMAGE}
      mapRatio={PAKISTAN_MAP_RATIO}
      mapAlt="Map of BRIM store locations across Pakistan"
    />
  );
}
