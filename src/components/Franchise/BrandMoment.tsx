"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./BrandMoment.module.css";

// Supplied campaign visual, used exactly as provided — not recreated,
// regenerated, or redesigned. Ratio pinned to its true 3104:1344 so the
// full "BIG. JUICY. BUSINESS." composition is always shown, never cropped.
const HERO_IMAGE = "/images/franchise/big-juicy-business.png";
const HERO_RATIO = "3104 / 1344";

/**
 * A short emotional reset before the conversion sections. Copy is the
 * site's own existing, already-published tagline and hero line, set below
 * the image (the image already carries its own baked-in "Bring BRIM to
 * your city." line, so this reads as a second, distinct beat rather than
 * a duplicate overlay).
 */
export default function BrandMoment() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set([`.${styles.frame}`, `.${styles.title}`, `.${styles.sub}`], { opacity: 1, scale: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 75%" },
        defaults: { ease: "power3.out" },
      });
      tl.fromTo(`.${styles.frame}`, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 1.1 })
        .fromTo(`.${styles.title}`, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.6")
        .fromTo(`.${styles.sub}`, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4");
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.section}>
      <div className={styles.frame}>
        <img
          src={HERO_IMAGE}
          alt="BIG. JUICY. BUSINESS. — Bring BRIM to your city"
          className={styles.image}
          style={{ aspectRatio: HERO_RATIO }}
        />
      </div>
      <h2 className={styles.title}>Smashed Different.</h2>
      <p className={styles.sub}>Bring BRIM Burgers to your city.</p>
    </section>
  );
}
