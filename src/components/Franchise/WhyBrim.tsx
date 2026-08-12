"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { WHY_BRIM_PANELS } from "@/lib/franchise/content";
import shared from "./shared.module.css";
import styles from "./WhyBrim.module.css";

/**
 * Horizontal editorial scroll: vertical page scroll drives horizontal
 * panel movement, pinned only for the duration of this section (never the
 * whole page). Desktop + motion-enabled only — mobile and reduced-motion
 * get the panels as a plain vertical stack, matching the mobile/simple-mode
 * fallback pattern already established by SplitSlider.tsx in this codebase,
 * rather than trying to force horizontal scroll-hijacking on a touch
 * viewport.
 */
export default function WhyBrim() {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<"pending" | "horizontal" | "vertical">("pending");

  useEffect(() => {
    const desktopMq = window.matchMedia("(min-width: 900px)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const evaluate = () => setMode(desktopMq.matches && !reducedMq.matches ? "horizontal" : "vertical");
    evaluate();
    desktopMq.addEventListener("change", evaluate);
    reducedMq.addEventListener("change", evaluate);
    return () => {
      desktopMq.removeEventListener("change", evaluate);
      reducedMq.removeEventListener("change", evaluate);
    };
  }, []);

  // Intro heading entrance — mode-independent (same in both layouts), so
  // it's kept in its own effect rather than the mode-dependent one below.
  // Without this, ".intro"'s eyebrow/title never get animated in: they
  // carry shared.reveal, which bakes in `opacity: 0` as static CSS, so with
  // nothing to ever tween them to visible they'd stay permanently invisible
  // — reserving their layout space but rendering as a blank gap between the
  // navbar and the image panel below.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(`.${shared.reveal}`, { opacity: 1, y: 0 });
        return;
      }
      gsap.utils.toArray<HTMLElement>(`.${shared.reveal}`, container).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track || mode === "pending") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (mode === "vertical") {
        const panels = gsap.utils.toArray<HTMLElement>(`.${styles.panel}`, container);
        if (prefersReduced) {
          gsap.set(panels, { opacity: 1, y: 0 });
          return;
        }
        panels.forEach((panel) => {
          gsap.fromTo(
            panel,
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: panel, start: "top 85%" } }
          );
        });
        return;
      }

      const panels = gsap.utils.toArray<HTMLElement>(`.${styles.panel}`, track);
      // xPercent is relative to the TRACK's own width (400%), not a single
      // panel's width — so shifting by (panels.length - 1) whole panel
      // widths means (panels.length - 1) / panels.length of the track's
      // own width, not "-100 per panel". Getting this wrong (as a flat
      // -100 * (n-1)) overshoots by a factor of `panels.length`: the real
      // panels finish scrolling past in the first fraction of the pinned
      // distance, then the track keeps sliding into empty space beyond its
      // own last panel for the rest of the pin — which is exactly the
      // "blank scroll" bug this fixes.
      const xPercentTarget = (-100 * (panels.length - 1)) / panels.length;
      gsap.to(track, {
        xPercent: xPercentTarget,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, container);

    return () => ctx.revert();
  }, [mode]);

  return (
    <section ref={containerRef} className={styles.section}>
      <div className={styles.intro}>
        <span className={`${shared.eyebrow} trust-tag type-meta ${shared.reveal}`}>Why BRIM</span>
        <h2 className={`${shared.sectionTitle} ${shared.reveal}`}>The case for BRIM.</h2>
      </div>

      <div ref={trackRef} className={mode === "horizontal" ? styles.trackHorizontal : styles.trackVertical}>
        {WHY_BRIM_PANELS.map((panel) => (
          <article key={panel.number} className={styles.panel}>
            <div className={styles.panelImageWrap}>
              <img src={panel.image} alt={panel.imageAlt} className={styles.panelImage} />
            </div>
            <div className={styles.panelBody}>
              <span className={styles.panelNumber}>{panel.number}</span>
              <span className={styles.panelTag}>{panel.tag}</span>
              <h3 className={styles.panelTitle}>{panel.title}</h3>
              <p className={styles.panelCopy}>{panel.copy}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
