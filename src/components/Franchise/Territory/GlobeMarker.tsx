"use client";

import React from "react";
import type { TerritoryLocation } from "@/lib/franchise/territoryLocations";
import styles from "./GlobeMarker.module.css";

interface GlobeMarkerProps {
  location: TerritoryLocation;
  active: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

/**
 * The reliable, always-visible, keyboard-accessible way to pick a
 * location — the globe's own marker highlighting reacts to whichever of
 * these is active/hovered, but this list works completely independently
 * of the globe rendering correctly (per the brief: globe interaction must
 * never be the only way to reach this information).
 */
export default function GlobeMarker({ location, active, onSelect, onHover }: GlobeMarkerProps) {
  return (
    <button
      type="button"
      className={`${styles.marker} ${active ? styles.markerActive : ""}`}
      onClick={() => onSelect(location.id)}
      onMouseEnter={() => onHover(location.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(location.id)}
      onBlur={() => onHover(null)}
      aria-pressed={active}
      aria-label={`BRIM ${location.name}`}
    >
      <span className={styles.dot} aria-hidden="true" />
      {location.name}
    </button>
  );
}
