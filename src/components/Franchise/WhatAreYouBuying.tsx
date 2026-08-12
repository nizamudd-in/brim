"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BUSINESS_PILLARS, type BusinessPillar } from "@/lib/franchise/content";
import shared from "./shared.module.css";
import styles from "./WhatAreYouBuying.module.css";

// Real BRIM storefront photo (also used in Why-BRIM's "100% Halal" panel).
// Frame's aspect-ratio is pinned to this image's true ratio (3508:2481) so
// object-fit: cover never has anything to crop — it just fills edge to edge.
const RESTAURANT_IMAGE = "/images/franchise/brim-storefront-night.jpg";
const RESTAURANT_RATIO = "3508 / 2481";

// Real BRIM packaging photo. The source file supplied for this section
// (Social Media Posts/.../…-Picsart-BackgroundRemover.jpg) is actually PNG
// data with a genuine alpha channel — Picsart's remover already cut the
// background out, it was just saved with a misleading .jpg extension. It's
// copied here as .png so it serves with the correct content type.
const PRODUCT_IMAGE = "/images/franchise/brim-packaging-cutout.png";
const PRODUCT_RATIO = "1024 / 724";

const LEFT_PILLARS = BUSINESS_PILLARS.filter((p) => p.side === "left");
const RIGHT_PILLARS = BUSINESS_PILLARS.filter((p) => p.side === "right");

function PillarIcon({ icon }: { icon: BusinessPillar["icon"] }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (icon) {
    case "brand":
      return (
        <svg {...common}>
          <path d="M12 3.5l2.47 5.13 5.53.62-4.1 3.84 1.1 5.51L12 15.9l-4.99 2.7 1.1-5.51-4.1-3.84 5.53-.62L12 3.5z" />
        </svg>
      );
    case "location":
      return (
        <svg {...common}>
          <path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z" />
          <circle cx="12" cy="9.5" r="2.4" />
        </svg>
      );
    case "store-design":
      return (
        <svg {...common}>
          <path d="M4 10l1-5h14l1 5" />
          <path d="M4 10a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0" />
          <path d="M5 10v9h14v-9" />
          <path d="M10 19v-5h4v5" />
        </svg>
      );
    case "operations":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v2.2M12 18.8V21M21 12h-2.2M5.2 12H3M18.4 5.6l-1.55 1.55M7.15 16.85l-1.55 1.55M18.4 18.4l-1.55-1.55M7.15 7.15 5.6 5.6" />
        </svg>
      );
    case "training":
      return (
        <svg {...common}>
          <path d="M2.5 8.5 12 4l9.5 4.5L12 13 2.5 8.5z" />
          <path d="M6 10.6v4.2c0 1.4 2.7 2.7 6 2.7s6-1.3 6-2.7v-4.2" />
          <path d="M21.5 8.5v5" />
        </svg>
      );
    case "sales":
      return (
        <svg {...common}>
          <path d="M4 20V10M10 20V4M16 20v-7M4 20h16" />
        </svg>
      );
    default:
      return null;
  }
}

export default function WhatAreYouBuying() {
  const rootRef = useRef<HTMLElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string>("brand");
  const [mode, setMode] = useState<"pending" | "desktop" | "mobile">("pending");

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const evaluate = () => setMode(mq.matches ? "desktop" : "mobile");
    evaluate();
    mq.addEventListener("change", evaluate);
    return () => mq.removeEventListener("change", evaluate);
  }, []);

  // Hero (heading + restaurant image) entrance — same in both modes.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(`.${shared.reveal}`, { opacity: 1, y: 0 });
        gsap.set(`.${styles.restaurantImg}`, { scale: 1 });
        return;
      }

      gsap.utils.toArray<HTMLElement>(`.${shared.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });

      gsap.fromTo(
        `.${styles.restaurantImg}`,
        { scale: 1.03, opacity: 0.6 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: { trigger: `.${styles.restaurantFrame}`, start: "top 80%" },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  // Diagram / mobile-stack entrance — mode-dependent, so it's re-run (and
  // the previous mode's ScrollTriggers reverted) whenever the breakpoint
  // is crossed, matching the pattern already established in WhyBrim.tsx.
  useEffect(() => {
    const diagram = diagramRef.current;
    if (!diagram || mode === "pending") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(
          [
            `.${styles.tabRow}`,
            `.${styles.wire}`,
            `.${styles.spine}`,
            `.${styles.hub}`,
            `.${styles.pillar}`,
            `.${styles.pillarCard}`,
          ],
          { opacity: 1, scale: 1, y: 0, scaleX: 1, scaleY: 1 }
        );
        return;
      }

      if (mode === "desktop") {
        gsap.fromTo(
          `.${styles.tabRow}`,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", scrollTrigger: { trigger: diagram, start: "top 80%" } }
        );

        gsap.fromTo(
          `.${styles.hubImg}`,
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: `.${styles.hub}`, start: "top 78%" },
          }
        );

        gsap.fromTo(
          [`.${styles.pedestalGlow}`, `.${styles.pedestalBase}`],
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1,
            ease: "power2.inOut",
            scrollTrigger: { trigger: `.${styles.hub}`, start: "top 78%" },
          }
        );

        const leftWires = gsap.utils.toArray<HTMLElement>(`.${styles.colLeft} .${styles.wire}`, diagram);
        const rightWires = gsap.utils.toArray<HTMLElement>(`.${styles.colRight} .${styles.wire}`, diagram);
        gsap.fromTo(
          leftWires,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.12,
            scrollTrigger: { trigger: diagram, start: "top 75%" },
          }
        );
        gsap.fromTo(
          rightWires,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.12,
            scrollTrigger: { trigger: diagram, start: "top 75%" },
          }
        );

        const pillars = gsap.utils.toArray<HTMLElement>(`.${styles.pillar}`, diagram);
        ScrollTrigger.batch(pillars, {
          start: "top 82%",
          onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.1 }),
          once: true,
        });
      } else {
        const cards = gsap.utils.toArray<HTMLElement>(`.${styles.pillarCard}`, diagram);
        ScrollTrigger.batch(cards, {
          start: "top 88%",
          onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.1 }),
          once: true,
        });

        gsap.fromTo(
          `.${styles.hubImg}`,
          { opacity: 0, scale: 0.92 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: `.${styles.hub}`, start: "top 88%" },
          }
        );
      }
    }, diagram);

    return () => ctx.revert();
  }, [mode]);

  const renderPillar = (pillar: BusinessPillar) => {
    const isActive = active === pillar.id;
    return (
      <button
        key={pillar.id}
        type="button"
        className={`${styles.pillar} ${pillar.side === "right" ? styles.pillarRight : ""} ${isActive ? styles.pillarActive : ""}`}
        onClick={() => setActive(pillar.id)}
        onMouseEnter={() => setActive(pillar.id)}
      >
        <span className={styles.pillarText}>
          <span className={styles.pillarLabel}>{pillar.label}</span>
          <span className={styles.pillarDesc}>{pillar.description}</span>
        </span>
        <span className={styles.pillarIcon} aria-hidden="true">
          <PillarIcon icon={pillar.icon} />
        </span>
        <span className={styles.wire} aria-hidden="true">
          <span className={styles.wireDot} />
        </span>
      </button>
    );
  };

  return (
    <section ref={rootRef} className={shared.section}>
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <span className={`${shared.eyebrow} trust-tag type-meta ${shared.reveal}`}>The BRIM Business</span>
          <h2 className={`${shared.sectionTitle} ${shared.reveal}`}>
            What are
            <br />
            you buying?
          </h2>
          <p className={`${shared.sectionLead} ${shared.reveal}`}>
            More than a product — a complete business built around brand, location, design, operations, training and
            sales.
          </p>
        </div>
        <div className={styles.restaurantFrame}>
          <img src={RESTAURANT_IMAGE} alt="A BRIM restaurant storefront" className={styles.restaurantImg} style={{ aspectRatio: RESTAURANT_RATIO }} />
        </div>
      </div>

      <div ref={diagramRef} className={styles.framework}>
        <div className={styles.tabRow}>
          {BUSINESS_PILLARS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`${styles.tab} ${active === p.id ? styles.tabActive : ""}`}
              onClick={() => setActive(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>

        {mode === "mobile" ? (
          <div className={styles.mobileStack}>
            <div className={styles.hub}>
              <span className={styles.pedestalGlow} aria-hidden="true" />
              <span className={styles.pedestalBase} aria-hidden="true" />
              <img src={PRODUCT_IMAGE} alt="The complete BRIM packaging system" className={styles.hubImg} style={{ aspectRatio: PRODUCT_RATIO }} />
            </div>
            {BUSINESS_PILLARS.map((pillar) => (
              <div key={pillar.id} className={styles.pillarCard}>
                <span className={styles.pillarIcon} aria-hidden="true">
                  <PillarIcon icon={pillar.icon} />
                </span>
                <span className={styles.pillarText}>
                  <span className={styles.pillarLabel}>{pillar.label}</span>
                  <span className={styles.pillarDesc}>{pillar.description}</span>
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.diagram}>
            <div className={`${styles.col} ${styles.colLeft}`}>{LEFT_PILLARS.map(renderPillar)}</div>

            <div className={styles.hub}>
              <span className={styles.pedestalGlow} aria-hidden="true" />
              <span className={styles.pedestalBase} aria-hidden="true" />
              <img src={PRODUCT_IMAGE} alt="The complete BRIM packaging system" className={styles.hubImg} style={{ aspectRatio: PRODUCT_RATIO }} />
            </div>

            <div className={`${styles.col} ${styles.colRight}`}>{RIGHT_PILLARS.map(renderPillar)}</div>
          </div>
        )}
      </div>
    </section>
  );
}
