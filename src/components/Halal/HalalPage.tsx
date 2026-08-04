"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./HalalPage.module.css";

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Certified Farms",
    copy: "Every animal is raised and slaughtered under strict halal method, verified by an accredited independent certifying body — no exceptions, no shortcuts.",
  },
  {
    number: "02",
    title: "Cold-Chain Traceability",
    copy: "Every batch carries a lot number from abattoir to restaurant, so any cut on any plate can be traced back to its exact source.",
  },
  {
    number: "03",
    title: "Segregated Kitchens",
    copy: "Halal product never shares a prep surface, fryer, or fridge with anything that isn't. Contamination isn't a risk we manage — it's one we remove.",
  },
  {
    number: "04",
    title: "Independent Audits",
    copy: "Unannounced audits, every quarter, at every site. Certification isn't a plaque on the wall — it's a standard we're re-checked against constantly.",
  },
];

export default function HalalPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .fromTo(`.${styles.heroBadge}`, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1.1 })
        .fromTo(
          `.${styles.heroTitle} span`,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.08 },
          "-=0.7"
        )
        .fromTo(`.${styles.heroCopy}`, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=0.5");

      gsap.utils.toArray<HTMLElement>(`.${styles.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          }
        );
      });

      const steps = gsap.utils.toArray<HTMLElement>(`.${styles.step}`, root);
      ScrollTrigger.batch(steps, {
        start: "top 88%",
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.12 }),
        once: true,
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={rootRef} className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroGrid}>
          <div>
            <span className={`${styles.eyebrow} trust-tag type-meta`}>Certified &amp; Traceable</span>
            <h1 className={styles.heroTitle}>
              <span>Halal.</span>
              <span>Without</span>
              <span>Compromise.</span>
            </h1>
            <p className={styles.heroCopy}>
              Every BRIM burger is 100% halal, from the farm it started on to the flat-top it hit. This is how we
              prove it — not just promise it.
            </p>
          </div>

          <div className={styles.heroBadge}>
            <img src="/images/halal-badge.png" alt="BRIM Burgers — premium halal certification seal" className={styles.heroBadgeImg} />
          </div>
        </div>
      </section>

      {/* Farm to grill process */}
      <section className={styles.process}>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Farm to Flat-Top</h2>
        <div className={styles.stepGrid}>
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className={styles.step}>
              <span className={styles.stepNumber}>{step.number}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepCopy}>{step.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Traceability editorial */}
      <section className={styles.editorial}>
        <div className={`${styles.editorialImage} ${styles.reveal}`}>
          <img
            src="https://images.unsplash.com/photo-1615297928064-24977384d0da?q=80&w=1200"
            alt=""
            className={styles.editorialImg}
          />
        </div>
        <div className={`${styles.editorialCopy} ${styles.reveal}`}>
          <span className={`${styles.eyebrow} trust-tag type-meta`}>Traceability</span>
          <h2 className={`${styles.editorialTitle} type-heading`}>Ask where it came from. We&rsquo;ll show you.</h2>
          <p className={styles.editorialBody}>
            Every batch that arrives at a BRIM kitchen carries a certificate number tied to its abattoir, its date
            of slaughter, and its halal-certifying body. Nothing is taken on trust — every link in the chain is on
            paper, and every link is checkable.
          </p>
        </div>
      </section>

      {/* Certification details */}
      <section className={styles.cert}>
        <span className={`${styles.eyebrow} trust-tag type-meta`}>Certification</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Independently certified.<br />Constantly re-checked.</h2>
        <div className={styles.certGrid}>
          <div className={`${styles.certCard} ${styles.reveal}`}>
            <h3 className={styles.certCardTitle}>Certifying Body</h3>
            <p className={styles.certCardBody}>
              All BRIM sites are certified by an accredited UK halal authority, with certification renewed and
              re-audited annually.
            </p>
          </div>
          <div className={`${styles.certCard} ${styles.reveal}`}>
            <h3 className={styles.certCardTitle}>Slaughter Method</h3>
            <p className={styles.certCardBody}>
              Hand-slaughtered by a trained Muslim slaughterman, with the tasmiyah recited over every animal, no
              stunning-only shortcuts.
            </p>
          </div>
          <div className={`${styles.certCard} ${styles.reveal}`}>
            <h3 className={styles.certCardTitle}>On-Site Standard</h3>
            <p className={styles.certCardBody}>
              No pork, no alcohol-based extracts, no cross-contact — enforced through segregated storage, prep and
              cook surfaces at every restaurant.
            </p>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className={styles.closing}>
        <h2 className={`${styles.closingTitle} ${styles.reveal}`}>Taste the standard.</h2>
        <a href="/menu" className={styles.closingLink} data-cursor-hover>
          View the Menu
        </a>
      </section>
    </main>
  );
}
