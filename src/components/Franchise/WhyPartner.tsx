"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { PARTNER_STATS, UNCONFIRMED } from "@/lib/franchise/content";
import shared from "./shared.module.css";
import styles from "./WhyPartner.module.css";

export default function WhyPartner() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set([`.${shared.reveal}`, `.${styles.image}`], { opacity: 1, scale: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        `.${styles.image}`,
        { opacity: 0, scale: 1.1 },
        { opacity: 1, scale: 1, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%" } }
      );

      gsap.utils.toArray<HTMLElement>(`.${shared.reveal}`, root).forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, ease: "power3.out", delay: i * 0.05, scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.section}>
      <img src="/images/franchise/brim-storefront-night.jpg" alt="" className={styles.image} aria-hidden="true" />
      <div className={styles.scrim} aria-hidden="true" />

      <div className={styles.inner}>
        <span className={`${shared.eyebrow} trust-tag type-meta ${shared.reveal}`}>Credibility</span>
        <h2 className={`${shared.sectionTitle} ${shared.reveal}`}>Why partner with BRIM?</h2>
        <p className={`${styles.copy} ${shared.reveal}`}>
          BRIM values each business partner and is committed to assisting franchise partners throughout their
          journey.
        </p>

        <div className={styles.stats}>
          {PARTNER_STATS.map((stat) => (
            <div key={stat.label} className={`${styles.stat} ${shared.reveal}`}>
              <span className={stat.value === UNCONFIRMED ? `${styles.statValue} ${shared.unconfirmed}` : styles.statValue}>
                {stat.value}
              </span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
