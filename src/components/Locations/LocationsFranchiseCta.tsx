"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "@/components/common/MagneticButton";
import styles from "./LocationsFranchiseCta.module.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Deliberately its own standalone component, appended after WorldJourney
 * rather than folded into it — WorldJourney's pinned ScrollTrigger/GSAP
 * setup is delicate (see its own file comments), so this stays completely
 * separate to avoid touching that component at all.
 */
export default function LocationsFranchiseCta() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        `.${styles.reveal}`,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: root, start: "top 85%" },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.cta}>
      <span className={`${styles.eyebrow} ${styles.reveal}`}>Franchising</span>
      <h2 className={`${styles.title} ${styles.reveal}`}>Want to open the next BRIM location?</h2>
      <div className={styles.reveal}>
        <MagneticButton as="a" href="/franchise" className={styles.button} strength={0.35}>
          Become a Franchisee
        </MagneticButton>
      </div>
    </section>
  );
}
