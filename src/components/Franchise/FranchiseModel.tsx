"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RESPONSIBILITY_MATRIX } from "@/lib/franchise/content";
import shared from "./shared.module.css";
import styles from "./FranchiseModel.module.css";

/**
 * Every description stays visible at all times (not hidden behind hover) —
 * only the numbered/highlighted "active" emphasis is scroll-driven, exactly
 * as requested: information must never be gated behind a hover state.
 */
export default function FranchiseModel() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(`.${styles.item}`, root);

      if (prefersReduced) {
        gsap.set([`.${shared.reveal}`, ...items], { opacity: 1, y: 0 });
        items.forEach((it) => it.classList.add(styles.itemActive));
        return;
      }

      gsap.utils.toArray<HTMLElement>(`.${shared.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });

      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", scrollTrigger: { trigger: item, start: "top 90%" } }
        );

        // Marks the item "active" (subtle accent) while its midpoint sits
        // near the viewport center — a lightweight per-item ScrollTrigger
        // rather than one shared scrub tween, since items are natural-height.
        ScrollTrigger.create({
          trigger: item,
          start: "top 60%",
          end: "bottom 40%",
          onEnter: () => item.classList.add(styles.itemActive),
          onLeave: () => item.classList.remove(styles.itemActive),
          onEnterBack: () => item.classList.add(styles.itemActive),
          onLeaveBack: () => item.classList.remove(styles.itemActive),
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={shared.section}>
      <span className={`${shared.eyebrow} trust-tag type-meta ${shared.reveal}`}>Franchise Model</span>
      <h2 className={`${shared.sectionTitle} ${shared.reveal}`}>BRIM Burgers&rsquo; responsibility matrix.</h2>

      <div className={styles.list}>
        {RESPONSIBILITY_MATRIX.map((item) => (
          <div key={item.number} className={styles.item}>
            <span className={styles.number}>{item.number}</span>
            <div className={styles.itemBody}>
              <h3 className={styles.itemTitle}>{item.title}</h3>
              <p className={styles.itemCopy}>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
