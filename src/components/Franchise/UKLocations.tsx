"use client";

import React from "react";
import { UK_LOCATIONS } from "@/lib/franchise/content";
import LocationsMap from "./LocationsMap";

// Supplied campaign artwork, used exactly as provided — pins, labels and
// leader lines are already baked into the PNG, not recreated here.
const UK_MAP_IMAGE = "/images/franchise/uk-locations-map.png";
const UK_MAP_RATIO = "916 / 972";

export default function UKLocations() {
  return (
    <LocationsMap
      eyebrow="Our Presence"
      heading={
        <>
          Stores across
          <br />
          United Kingdom.
        </>
      }
      lead="From bustling cities to local neighbourhoods, BRIM is bringing the smash to more communities across the UK."
      locations={UK_LOCATIONS}
      mapImage={UK_MAP_IMAGE}
      mapRatio={UK_MAP_RATIO}
      mapAlt="Map of BRIM store locations across the United Kingdom"
    />
  );
}
