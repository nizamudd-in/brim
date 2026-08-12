"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OPPORTUNITY_METRICS, UNCONFIRMED } from "@/lib/franchise/content";
import shared from "./shared.module.css";
import styles from "./OpportunityDashboard.module.css";

/**
 * A serious business-presentation dashboard. Every value is the literal
 * "Data to be confirmed" placeholder — no franchise fee, investment total,
 * format, space, territory count or timeline has been supplied, so none is
 * invented here. Swap individual values only once BRIM provides them.
 */
export default function OpportunityDashboard() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set([`.${shared.reveal}`, `.${styles.card}`], { opacity: 1, y: 0 });
        return;
      }

      gsap.utils.toArray<HTMLElement>(`.${shared.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });

      const cards = gsap.utils.toArray<HTMLElement>(`.${styles.card}`, root);
      ScrollTrigger.batch(cards, {
        start: "top 88%",
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power3.out", stagger: 0.08 }),
        once: true,
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={`${shared.section} ${styles.section}`}>
      <span className={`${shared.eyebrow} trust-tag type-meta ${shared.reveal}`}>The Opportunity</span>
      <h2 className={`${shared.sectionTitle} ${shared.reveal}`}>
        The opportunity
        <br />
        at a glance.
      </h2>
      <p className={`${shared.sectionLead} ${shared.reveal}`}>
        Every territory and format is different, so we confirm exact figures on a discovery call rather than
        publish a one-size-fits-all number.
      </p>

      <div className={styles.grid}>
        {OPPORTUNITY_METRICS.map((metric) => (
          <div key={metric.label} className={styles.card}>
            <span className={styles.cardLabel}>{metric.label}</span>
            <span className={metric.value === UNCONFIRMED ? `${styles.cardValue} ${shared.unconfirmed}` : styles.cardValue}>
              {metric.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
