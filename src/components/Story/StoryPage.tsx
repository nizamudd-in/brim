"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "@/components/common/MagneticButton";
import styles from "./StoryPage.module.css";

gsap.registerPlugin(ScrollTrigger);

const VALUES = [
  {
    title: "No Compromise",
    copy: "Halal shouldn't mean a smaller menu or a smaller ambition. Every BRIM counter is built to the same rule.",
  },
  {
    title: "100% Halal, Properly",
    copy: "Hand-slaughtered, fully certified, no shortcuts — the same standard behind every BRIM location.",
  },
  {
    title: "Built by Operators",
    copy: "BRIM is run by people who work the flat-top, not just people who talk about it.",
  },
  {
    title: "Flame-Charred, Always Fresh",
    copy: "Made to order on a screaming-hot flat-top — never a frozen shortcut.",
  },
];

export default function StoryPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .fromTo(`.${styles.eyebrow}`, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 })
        .fromTo(
          `.${styles.heroTitle} span`,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.07 },
          "-=0.35"
        )
        .fromTo(`.${styles.heroLead}`, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.5");

      gsap.utils.toArray<HTMLElement>(`.${styles.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });

      const valueCards = gsap.utils.toArray<HTMLElement>(`.${styles.valueCard}`, root);
      ScrollTrigger.batch(valueCards, {
        start: "top 88%",
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.08 }),
        once: true,
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={rootRef} className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <span className={`${styles.eyebrow} trust-tag type-meta`}>Our Story</span>
        <h1 className={styles.heroTitle}>
          <span>One flat-top.</span>
          <span>No compromise.</span>
        </h1>
        <p className={styles.heroLead}>
          BRIM started with one flat-top and a simple standard: halal shouldn&rsquo;t mean a smaller menu or a
          smaller ambition. Every counter since has been built to the same rule.
        </p>
      </section>

      {/* Founder video placeholder */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>From the Founder</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Hear it straight from BRIM.</h2>
        <div className={`${styles.videoPlaceholder} ${styles.reveal}`}>
          <span className={styles.videoPlayButton} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
            </svg>
          </span>
          <span className={styles.videoLabel}>Founder video — coming soon</span>
        </div>
      </section>

      {/* Brand values */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>What We Stand For</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>The standard behind every BRIM.</h2>
        <div className={styles.valueGrid}>
          {VALUES.map((v) => (
            <div key={v.title} className={styles.valueCard}>
              <h3 className={styles.valueTitle}>{v.title}</h3>
              <p className={styles.valueCopy}>{v.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Halal certification */}
      <section className={styles.section}>
        <div className={styles.halalGrid}>
          <div className={`${styles.halalBadge} ${styles.reveal}`}>
            <img
              src="/images/halal-badge.png"
              alt="BRIM Burgers — premium halal certification seal"
              className={styles.halalBadgeImg}
            />
          </div>
          <div className={`${styles.halalCopy} ${styles.reveal}`}>
            <span className={`${styles.eyebrow} trust-tag type-meta`}>Certified &amp; Traceable</span>
            <h2 className={styles.sectionTitle}>100% halal. Proven, not promised.</h2>
            <p className={styles.halalLead}>
              Every BRIM burger is hand-slaughtered and fully certified, with cold-chain traceability from farm
              to flat-top — the same standard at every location.
            </p>
            <a href="/halal" className={styles.halalLink} data-cursor-hover>
              See our full halal standards &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className={styles.closing}>
        <span className={`${styles.eyebrow} ${styles.reveal}`}>Bring BRIM to Your City</span>
        <h2 className={`${styles.closingTitle} ${styles.reveal}`}>Like what you&rsquo;ve read?</h2>
        <div className={styles.reveal}>
          <MagneticButton as="a" href="/franchise" className={styles.closingCta} strength={0.35}>
            See the Franchise Opportunity
          </MagneticButton>
        </div>
      </section>
    </main>
  );
}
