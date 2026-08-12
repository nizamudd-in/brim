"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { TERRITORY_LOCATIONS, getTerritoryLocationById } from "@/lib/franchise/territoryLocations";
import Globe from "./Territory/Globe";
import GlobeMarker from "./Territory/GlobeMarker";
import TerritoryForm from "./Territory/TerritoryForm";
import shared from "./shared.module.css";
import styles from "./TerritorySection.module.css";

/** sessionStorage key the FranchiseApplication form reads on mount to pre-fill territory/units, so a visitor never has to type the same thing twice. */
export const TERRITORY_PREFILL_KEY = "brim-territory-prefill";

/**
 * No real territory-availability data has been supplied, so this section
 * never claims a specific region is open — it only invites the visitor to
 * tell BRIM where they'd like to open. A real, lightweight lead is
 * captured here (see TerritoryForm -> POST /api/franchise/territory), and
 * on success the entered territory/units are handed off (via
 * sessionStorage) to the full application below (#enquire), which is
 * where full contact details are captured.
 */
export default function TerritorySection() {
  const rootRef = useRef<HTMLElement>(null);

  const [territory, setTerritory] = useState("");
  const [units, setUnits] = useState("");
  const [activeLocationId, setActiveLocationId] = useState<string | null>(null);
  const [hoveredLocationId, setHoveredLocationId] = useState<string | null>(null);

  const displayLocationId = hoveredLocationId ?? activeLocationId;
  const displayLocation = getTerritoryLocationById(displayLocationId);

  const handleSelectLocation = (id: string) => {
    setActiveLocationId((prev) => {
      const next = prev === id ? null : id;
      if (next) {
        const loc = getTerritoryLocationById(next);
        if (loc) setTerritory(loc.name);
      }
      return next;
    });
  };

  const handleTerritoryChange = (value: string) => {
    setTerritory(value);
    // If they've typed something that no longer matches the selected
    // marker, the location link is stale — drop it rather than submit a
    // locationId that doesn't match what they typed.
    if (activeLocationId) {
      const loc = getTerritoryLocationById(activeLocationId);
      if (loc && loc.name !== value) setActiveLocationId(null);
    }
  };

  const handleSuccess = () => {
    try {
      sessionStorage.setItem(TERRITORY_PREFILL_KEY, JSON.stringify({ territory, units }));
    } catch {
      // Some privacy modes block sessionStorage — losing the prefill
      // convenience isn't worth failing the (already-successful) submission over.
    }
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set([`.${shared.reveal}`, `.${styles.globeCol}`, `.${styles.formCol}`, `.${styles.markerItem}`], {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
        });
        return;
      }

      gsap.utils.toArray<HTMLElement>(`.${shared.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });

      gsap.fromTo(
        `.${styles.globeCol}`,
        { opacity: 0, scale: 0.96 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: `.${styles.layout}`, start: "top 78%" },
        }
      );

      gsap.fromTo(
        `.${styles.formCol}`,
        { opacity: 0, x: 24 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: `.${styles.layout}`, start: "top 78%" },
        }
      );

      gsap.fromTo(
        `.${styles.markerItem}`,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power2.out",
          stagger: 0.05,
          scrollTrigger: { trigger: `.${styles.markerList}`, start: "top 88%" },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={shared.section}>
      <span className={`${shared.eyebrow} trust-tag type-meta ${shared.reveal}`}>Territory</span>
      <h2 className={`${shared.sectionTitle} ${shared.reveal}`}>Where will your BRIM go?</h2>
      <p className={`${shared.sectionLead} ${shared.reveal}`}>
        Great locations build great brands. Tell us where you&rsquo;d like to bring BRIM, and let&rsquo;s explore the
        opportunity together.
      </p>

      <div className={styles.layout}>
        <div className={styles.globeCol}>
          <div className={styles.globeStage}>
            <Globe locations={TERRITORY_LOCATIONS} activeId={displayLocationId} />

            {displayLocation && (
              <div className={styles.tooltip} role="status">
                <span className={styles.tooltipBrand}>BRIM</span>
                <span className={styles.tooltipName}>{displayLocation.name}</span>
              </div>
            )}
          </div>

          <ul className={styles.markerList} aria-label="BRIM UK locations">
            {TERRITORY_LOCATIONS.map((loc) => (
              <li key={loc.id} className={styles.markerItem}>
                <GlobeMarker
                  location={loc}
                  active={displayLocationId === loc.id}
                  onSelect={handleSelectLocation}
                  onHover={setHoveredLocationId}
                />
              </li>
            ))}
          </ul>

          <p className={styles.pointingAt} aria-live="polite">
            {displayLocation ? (
              <>
                Pointing at
                <br />
                <strong>
                  BRIM {displayLocation.name} · {displayLocation.name}
                </strong>
              </>
            ) : (
              "Select a location to explore"
            )}
          </p>
        </div>

        <div className={styles.formCol}>
          <TerritoryForm
            territory={territory}
            onTerritoryChange={handleTerritoryChange}
            units={units}
            onUnitsChange={setUnits}
            locationId={activeLocationId}
            onSuccess={handleSuccess}
          />
        </div>
      </div>
    </section>
  );
}
