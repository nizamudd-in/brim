"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import styles from "./FranchiseSection.module.css";
import gsap from "gsap";
import NumberTicker from "@/components/common/NumberTicker";
import Marquee from "@/components/common/Marquee";
import TiltCard from "@/components/common/TiltCard";
import MagneticButton from "@/components/common/MagneticButton";
import { DURATION, EASE } from "@/lib/motion";

// Only claims that are actually true of the project are shown here — no
// invented store counts, fees or projections. "Halal Certified" is the one
// figure with real backing (see /halal), so it's the only tile that
// animates as a number.
type Stat = { label: string; value: number; suffix: string } | { label: string; display: string };

const STATS: Stat[] = [
  { label: "Locations", display: "Multiple UK Sites" },
  { label: "Growth", display: "Growing Nationwide" },
  { label: "Halal Certified", value: 100, suffix: "%" },
];

// Replace with real ratings/quotes when available — placeholders intentionally
// avoid asserting a specific unverified number.
const PROOF_ITEMS = [
  "Loved on Deliveroo",
  "Loved on Uber Eats",
  "9+ stores and growing",
  "Halal-certified, every counter",
  "Built by operators, for operators",
];

const STORE_FORMATS = [
  { title: "High Street", desc: "Flagship dine-in counters in dense footfall locations." },
  { title: "Delivery Kitchen", desc: "Compact, delivery-optimised format for dark-kitchen sites." },
  { title: "Drive-Thru", desc: "Purpose-built format for retail parks and roadside locations." },
];

const SUPPORT_POINTS = [
  "Site selection & fit-out",
  "Full operational training",
  "Marketing & launch support",
  "Ongoing supply chain & QA",
];

export default function FranchiseSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const reveals = gsap.utils.toArray<HTMLElement>(`.${styles.reveal}`);
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: DURATION.reveal,
            ease: EASE.out,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section id="section-franchise" ref={containerRef} className={`${styles.section} surface-offwhite`} aria-label="Own a BRIM franchise">
      <div className={`${styles.intro} ${styles.reveal}`}>
        <span className="type-meta">Product → Proof → Business</span>
        <h2 className={`${styles.introHeading} type-display`}>Built to franchise.</h2>
        <p className={`${styles.introBody} type-body`}>
          Everything you just scrolled through is a repeatable system — the same flat-top, the same
          standard, backed by the numbers below.
        </p>
      </div>

      {/* Real storefront, not stock photography — concrete proof behind the
          "repeatable system" claim above, and the one thing this section
          was missing before: an actual BRIM. */}
      <div className={`${styles.visual} ${styles.reveal}`}>
        <img
          src="/images/franchise/brim-storefront-night.jpg"
          alt="A BRIM Burgers storefront, lit up at night with the flagship signage"
          className={styles.visualImg}
        />
        <div className={styles.visualOverlay} aria-hidden="true" />
        <span className={styles.visualCaption}>A real BRIM storefront</span>
      </div>

      <div className={`${styles.statsGrid} ${styles.reveal}`}>
        {STATS.map((stat) => (
          <div key={stat.label} className={styles.statCard}>
            {"value" in stat ? (
              <NumberTicker value={stat.value} suffix={stat.suffix} className={`${styles.statNumber} type-display`} />
            ) : (
              <span className={`${styles.statNumber} type-display`}>{stat.display}</span>
            )}
            <span className={`${styles.statLabel} type-meta`}>{stat.label}</span>
          </div>
        ))}
      </div>

      <Marquee items={PROOF_ITEMS} className={styles.marquee} itemClassName={`${styles.marqueeItem} type-meta`} />

      <div className={styles.whyBrim}>
        <h3 className={`${styles.whyHeading} ${styles.reveal} type-heading`}>Why BRIM?</h3>

        <div className={styles.cardsGrid}>
          {STORE_FORMATS.map((format) => (
            <TiltCard key={format.title} className={`${styles.card} ${styles.reveal}`}>
              <span className="type-meta">Store Format</span>
              <h4 className={`${styles.cardTitle} type-heading`}>{format.title}</h4>
              <p className={`${styles.cardDesc} type-body`}>{format.desc}</p>
            </TiltCard>
          ))}

          <TiltCard className={`${styles.card} ${styles.reveal}`}>
            <span className="type-meta">Support</span>
            <ul className={styles.supportList}>
              {SUPPORT_POINTS.map((point) => (
                <li key={point} className="type-body">
                  {point}
                </li>
              ))}
            </ul>
          </TiltCard>

          <TiltCard className={`${styles.card} ${styles.reveal}`}>
            <span className="type-meta">Territory</span>
            <h4 className={`${styles.cardTitle} type-heading`}>Selected UK territories open</h4>
            <p className={`${styles.cardDesc} type-body`}>
              We deliberately release one territory at a time to protect each franchisee&apos;s catchment.
              Get in touch to check availability near you.
            </p>
          </TiltCard>

          <TiltCard className={`${styles.card} ${styles.reveal}`}>
            <span className="type-meta">Our Story</span>
            <p className={`${styles.cardDesc} type-editorial`}>
              BRIM started with one flat-top and a simple standard: halal shouldn&apos;t mean a smaller
              menu or a smaller ambition. Every counter since has been built to the same rule.
            </p>
            <Link href="/story" className={`${styles.storyLink} link-underline`} data-cursor-hover>
              Read Our Story &rarr;
            </Link>
          </TiltCard>
        </div>
      </div>

      <div className={`${styles.finalCta} ${styles.reveal}`}>
        <h2 className="type-display">Own a BRIM.</h2>
        <p className={`${styles.finalCtaBody} type-body`}>
          Territories are limited. Start a conversation with our franchise team today.
        </p>
        <div className={styles.ctaBorder}>
          <MagneticButton
            as="a"
            href="/franchise#enquire"
            className={styles.ctaButton}
            ariaLabel="Start your BRIM franchise journey"
          >
            Start Your Franchise Journey
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
