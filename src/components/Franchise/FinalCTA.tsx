"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import MagneticButton from "@/components/common/MagneticButton";
import shared from "./shared.module.css";
import styles from "./FinalCTA.module.css";

export default function FinalCTA() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set([`.${styles.image}`, `.${shared.reveal}`], { opacity: 1, scale: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        `.${styles.image}`,
        { opacity: 0, scale: 1.08 },
        { opacity: 1, scale: 1, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%" } }
      );

      gsap.utils.toArray<HTMLElement>(`.${shared.reveal}`, root).forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: i * 0.08, scrollTrigger: { trigger: root, start: "top 70%" } }
        );
      });

      gsap.to(`.${styles.stripes}`, {
        xPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1.5 },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.section}>
      <img src="/images/franchise/brim-packaging.jpg" alt="" className={styles.image} aria-hidden="true" />
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.stripes} aria-hidden="true" />

      <div className={styles.inner}>
        <h2 className={`${styles.title} ${shared.reveal}`}>Ready to build BRIM?</h2>
        <div className={shared.reveal}>
          <MagneticButton as="a" href="#enquire" className={styles.cta} strength={0.35}>
            Start Your Franchise Journey →
          </MagneticButton>
        </div>
        <p className={`${styles.small} ${shared.reveal}`}>Your next step starts here.</p>
      </div>
    </section>
  );
}
