"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import type { LocationEntry } from "@/lib/franchise/content";
import shared from "./shared.module.css";
import styles from "./LocationsMap.module.css";

interface LocationsMapProps {
  eyebrow: string;
  heading: React.ReactNode;
  lead: string;
  locations: LocationEntry[];
  mapImage: string;
  mapRatio: string;
  mapAlt: string;
  sectionId?: string;
}

/**
 * Shared presentational shell for the UK and Global Expansion sections —
 * same layout and interaction, different data and map artwork. The map is
 * the supplied campaign PNG (pins/labels already baked in), used as-is —
 * not a generated/stylized silhouette, so there's nothing here to
 * highlight or cross-reference against a hovered location; the location
 * list's own hover state is purely local, cosmetic feedback.
 */
export default function LocationsMap({
  eyebrow,
  heading,
  lead,
  locations,
  mapImage,
  mapRatio,
  mapAlt,
  sectionId,
}: LocationsMapProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set([`.${shared.reveal}`, `.${styles.mapImage}`], { opacity: 1, y: 0, scale: 1 });
        return;
      }
      gsap.utils.toArray<HTMLElement>(`.${shared.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }
        );
      });
      gsap.fromTo(
        `.${styles.mapImage}`,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: `.${styles.mapPanel}`, start: "top 85%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  const half = Math.ceil(locations.length / 2);
  const left = locations.slice(0, half);
  const right = locations.slice(half);

  return (
    <section ref={rootRef} id={sectionId} className={styles.section}>
      <div className={styles.layout}>
        <div className={styles.content}>
          <span className={`${shared.eyebrow} trust-tag type-meta ${shared.reveal}`}>{eyebrow}</span>
          <h2 className={`${shared.sectionTitle} ${shared.reveal}`}>{heading}</h2>
          <p className={`${styles.lead} ${shared.reveal}`}>{lead}</p>

          <div className={`${styles.listGrid} ${shared.reveal}`}>
            <div className={styles.column}>
              {left.map((loc) => (
                <LocationRow key={loc.name} loc={loc} />
              ))}
            </div>
            <div className={styles.column}>
              {right.map((loc) => (
                <LocationRow key={loc.name} loc={loc} />
              ))}
            </div>
          </div>
        </div>

        <div className={styles.mapPanel}>
          <img src={mapImage} alt={mapAlt} className={styles.mapImage} style={{ aspectRatio: mapRatio }} />
        </div>
      </div>
    </section>
  );
}

function LocationRow({ loc }: { loc: LocationEntry }) {
  return (
    <span className={styles.locationRow}>
      {loc.name}
      {loc.status === "coming-soon" && <span className={styles.comingSoonTag}>Coming Soon</span>}
    </span>
  );
}
