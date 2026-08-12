"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DEVELOPMENT_TIMELINE, BOQ_NOTE } from "@/lib/franchise/content";
import shared from "./shared.module.css";
import styles from "./StoreDevelopmentTimeline.module.css";

gsap.registerPlugin(ScrollTrigger);

// Real BRIM storefront photo — also used in Why-BRIM and What-Are-You-Buying,
// established as this page's canonical "real restaurant" shot. Frame ratio
// is pinned to its true 3508:2481 aspect so nothing is ever cropped.
const RESTAURANT_IMAGE = "/images/franchise/brim-storefront-night.jpg";
const RESTAURANT_RATIO = "3508 / 2481";

/**
 * Distinct from the Franchise Journey section further down the page: this
 * answers "once I'm progressing, how is the physical store built and how
 * long does it take", not "how do I become a franchisee".
 *
 * Horizontal, alternating-above/below timeline on desktop/tablet; a plain
 * vertical stack on mobile (same pattern as WhyBrim/WhatAreYouBuying's
 * JS-driven mode switch, so ScrollTrigger never measures a display:none
 * element). The reveal is a single time-based stagger fired once the
 * timeline scrolls into view — not scroll-scrubbed and never pinned, so it
 * plays out quickly on its own clock and scrolling is never held up.
 */
export default function StoreDevelopmentTimeline() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"pending" | "horizontal" | "vertical">("pending");

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 641px)");
    const evaluate = () => setMode(mq.matches ? "horizontal" : "vertical");
    evaluate();
    mq.addEventListener("change", evaluate);
    return () => mq.removeEventListener("change", evaluate);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track || mode === "pending") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set([`.${shared.reveal}`, `.${styles.segment}`, `.${styles.dot}`, `.${styles.stageText}`, `.${styles.tick}`, `.${styles.imageFrame}`], {
          opacity: 1,
          scale: 1,
          scaleX: 1,
          y: 0,
        });
        gsap.utils.toArray<HTMLElement>(`.${styles.dot}`, track).forEach((d) => d.classList.add(styles.dotActive));
        return;
      }

      gsap.utils.toArray<HTMLElement>(`.${shared.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } }
        );
      });

      if (mode === "vertical") {
        // Items are stacked top-to-bottom here, so each one crossing into
        // view at its own scroll position IS the natural, meaningful
        // sequence — a shared one-shot stagger (right for the horizontal
        // layout, where every item sits at the same scroll position) would
        // instead reveal the whole list at once as soon as the top of it
        // appears.
        gsap.utils.toArray<HTMLElement>(`.${styles.stageVertical}`, track).forEach((stage) => {
          const dot = stage.querySelector(`.${styles.dot}`);
          gsap.fromTo(
            stage,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: "power2.out",
              scrollTrigger: { trigger: stage, start: "top 90%" },
              onStart: () => dot?.classList.add(styles.dotActive),
            }
          );
        });
      } else {
        const segments = gsap.utils.toArray<HTMLElement>(`.${styles.segment}`, track);
        const ticks = gsap.utils.toArray<HTMLElement>(`.${styles.tick}`, track);
        const dots = gsap.utils.toArray<HTMLElement>(`.${styles.dot}`, track);
        const texts = gsap.utils.toArray<HTMLElement>(`.${styles.stageText}`, track);

        const tl = gsap.timeline({ scrollTrigger: { trigger: track, start: "top 78%" } });

        tl.fromTo(segments, { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power2.out", stagger: 0.06 }, 0)
          .fromTo(ticks, { scaleY: 0 }, { scaleY: 1, duration: 0.25, ease: "power2.out", stagger: 0.06 }, 0)
          .fromTo(
            dots,
            { scale: 0.4, opacity: 0.5 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.3,
              ease: "back.out(2)",
              stagger: 0.06,
              onStart: function () {
                dots.forEach((d, i) => {
                  gsap.delayedCall(i * 0.06, () => d.classList.add(styles.dotActive));
                });
              },
            },
            0
          )
          .fromTo(texts, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", stagger: 0.06 }, 0.05);
      }

      gsap.fromTo(
        `.${styles.imageFrame}`,
        { opacity: 0, scale: 0.94 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: `.${styles.imageFrame}`, start: "top 88%" },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [mode]);

  return (
    <section ref={rootRef} className={styles.section}>
      <div className={styles.header}>
        <span className={`${shared.eyebrow} trust-tag type-meta ${shared.reveal}`}>Store Development</span>
        <h2 className={`${styles.heading} ${shared.reveal}`}>Store development timeline.</h2>
        <p className={`${styles.lead} ${shared.reveal}`}>{BOQ_NOTE}</p>
      </div>

      <div ref={trackRef} className={mode === "vertical" ? styles.trackVertical : styles.track}>
        {mode === "vertical" ? (
          <>
            <span className={styles.lineVertical} aria-hidden="true" />
            {DEVELOPMENT_TIMELINE.map((stage) => (
              <div key={stage.title} className={styles.stageVertical}>
                <span className={`${styles.dot} ${styles.dotVertical}`} aria-hidden="true" />
                <div className={styles.stageText}>
                  <h3 className={styles.stageTitle}>{stage.title}</h3>
                  <span className={styles.stageDuration}>
                    {stage.duration}
                    {stage.note && <span className={styles.stageNote}> — {stage.note}</span>}
                  </span>
                </div>
              </div>
            ))}
          </>
        ) : (
          DEVELOPMENT_TIMELINE.map((stage, i) => {
            const variant = i % 2 === 0 ? "top" : "bottom";
            return (
              <div key={stage.title} className={styles.stage} data-variant={variant}>
                <span className={styles.segment} aria-hidden="true" />
                <span className={styles.segmentBase} aria-hidden="true" />
                <span className={styles.tick} aria-hidden="true" />
                <span className={styles.dot} aria-hidden="true" />
                <div className={styles.stageText}>
                  <h3 className={styles.stageTitle}>{stage.title}</h3>
                  <span className={styles.stageDuration}>
                    {stage.duration}
                    {stage.note && <span className={styles.stageNote}> — {stage.note}</span>}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className={styles.imageFrame}>
        <img
          src={RESTAURANT_IMAGE}
          alt="A BRIM restaurant storefront"
          className={styles.image}
          style={{ aspectRatio: RESTAURANT_RATIO }}
        />
      </div>
    </section>
  );
}
