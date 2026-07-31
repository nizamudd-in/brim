"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./SplitSlider.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface PanelData {
  tag: string;
  title: string;
  description: string;
  image: string;
}

interface PairData {
  left: PanelData;
  right: PanelData;
}

const PAIRS: PairData[] = [
  {
    left: {
      tag: "STEP.01",
      title: "100% Halal Beef",
      description: "Hand-selected cuts, certified from farm to flat-top, ground fresh every single morning.",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1000",
    },
    right: {
      tag: "PROMISE.01",
      title: "Certified & Traceable",
      description: "Every batch carries full halal certification — scan the code, see the source.",
      image: "https://images.unsplash.com/photo-1615297928064-24977384d0da?q=80&w=1000",
    },
  },
  {
    left: {
      tag: "STEP.02",
      title: "Fresh Baked Buns",
      description: "Pillow-soft brioche, baked in-house at dawn and lightly toasted on the flat-top.",
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=1000",
    },
    right: {
      tag: "PROMISE.02",
      title: "Baked Daily, No Shortcuts",
      description: "No frozen delivery trucks — our baker clocks in before sunrise, every day of the week.",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1000",
    },
  },
  {
    left: {
      tag: "STEP.03",
      title: "Smash-Melted Cheddar",
      description: "Aged cheddar draped over the patty at peak sizzle, melting into every ridge.",
      image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=1000",
    },
    right: {
      tag: "PROMISE.03",
      title: "Slow, Smoky, Deliberate",
      description: "Low heat, patient hands — the crust builds flavor no fast-food fryer can fake.",
      image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=1000",
    },
  },
  {
    left: {
      tag: "STEP.04",
      title: "Secret Barakah Sauce",
      description: "A family recipe folded into every build — three generations, one closely-guarded jar.",
      image: "https://images.unsplash.com/photo-1606131731446-5568d87113aa?q=80&w=1000",
    },
    right: {
      tag: "PROMISE.04",
      title: "Three Generations Strong",
      description: "From a single cart to a full kitchen — the recipe never left the family.",
      image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=1000",
    },
  },
];

const TRANSITIONS = PAIRS.length - 1; // 3 swaps between 4 pairs
const STEP_EASE = "power3.inOut";

interface PanelProps {
  data: PanelData;
  setRef: (el: HTMLDivElement | null) => void;
}

function Panel({ data, setRef }: PanelProps) {
  return (
    <div ref={setRef} className={styles.card}>
      <img src={data.image} alt="" className={styles.imageBackground} loading="lazy" />
      <div className={styles.overlay} />
      <div className={styles.cardContent}>
        <span className={styles.cardNumber}>{data.tag}</span>
        <h2 className={styles.cardTitle}>{data.title}</h2>
        <p className={styles.cardDescription}>{data.description}</p>
      </div>
    </div>
  );
}

/**
 * Builds a single bounded (one-viewport-per-step) scrub timeline: pin lasts
 * exactly `TRANSITIONS * 100%` of scroll, snaps land on each fully-swapped
 * pair, and the pin releases itself the instant scroll passes the end —
 * plain ScrollTrigger scrub, no manual scroll interception, so it can never
 * get stuck holding the page.
 */
export const createTimeline = (
  container: HTMLElement,
  leftCards: HTMLElement[],
  rightCards: HTMLElement[],
  onStepChange?: (index: number) => void
) => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top top",
      end: `+=${TRANSITIONS * 100}%`,
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      snap: {
        snapTo: 1 / TRANSITIONS,
        duration: { min: 0.2, max: 0.5 },
        ease: "power1.inOut",
      },
      onUpdate: (self) => {
        if (onStepChange) onStepChange(Math.round(self.progress * TRANSITIONS));
      },
    },
  });

  for (let i = 0; i < TRANSITIONS; i++) {
    const leftOut = leftCards[i];
    const leftIn = leftCards[i + 1];
    const rightOut = rightCards[i];
    const rightIn = rightCards[i + 1];

    tl.fromTo(
      leftOut,
      { yPercent: 0, scale: 1 },
      { yPercent: -100, scale: 0.94, ease: STEP_EASE, duration: 1 },
      i
    )
      .fromTo(
        leftIn,
        { yPercent: 100, scale: 1.06 },
        { yPercent: 0, scale: 1, ease: STEP_EASE, duration: 1 },
        i
      )
      .fromTo(
        rightOut,
        { yPercent: 0, scale: 1 },
        { yPercent: 100, scale: 0.94, ease: STEP_EASE, duration: 1 },
        i
      )
      .fromTo(
        rightIn,
        { yPercent: -100, scale: 1.06 },
        { yPercent: 0, scale: 1, ease: STEP_EASE, duration: 1 },
        i
      );
  }

  return tl;
};

export default function SplitSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftCardsRef = useRef<HTMLDivElement[]>([]);
  const rightCardsRef = useRef<HTMLDivElement[]>([]);

  const [displayIndex, setDisplayIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mediaReady, setMediaReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    setMediaReady(true);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!mediaReady || reducedMotion) return;

    const container = containerRef.current;
    const leftCards = leftCardsRef.current;
    const rightCards = rightCardsRef.current;
    if (!container || leftCards.length !== PAIRS.length || rightCards.length !== PAIRS.length) return;

    const ctx = gsap.context(() => {
      createTimeline(container, leftCards, rightCards, setDisplayIndex);
    }, container);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === container) st.kill();
      });
    };
  }, [mediaReady, reducedMotion]);

  return (
    <section
      id="section-split-slider"
      ref={containerRef}
      className={`${styles.pinContainer} ${reducedMotion ? styles.staticMode : ""}`}
      aria-label="Why our smash burgers are built different"
    >
      <div className={styles.crosshair} />
      <div className={styles.splitWrapper}>
        <div className={`${styles.column} ${styles.leftColumn}`}>
          {PAIRS.map((pair, idx) => (
            <Panel
              key={`left-${idx}`}
              data={pair.left}
              setRef={(el) => {
                if (el) leftCardsRef.current[idx] = el;
              }}
            />
          ))}
        </div>
        <div className={`${styles.column} ${styles.rightColumn}`}>
          {PAIRS.map((pair, idx) => (
            <Panel
              key={`right-${idx}`}
              data={pair.right}
              setRef={(el) => {
                if (el) rightCardsRef.current[idx] = el;
              }}
            />
          ))}
        </div>
      </div>

      {!reducedMotion && (
        <div className={styles.progressDots} aria-hidden="true">
          {PAIRS.map((_, idx) => (
            <span key={idx} className={`${styles.dot} ${idx === displayIndex ? styles.dotActive : ""}`} />
          ))}
        </div>
      )}

      <span className="sr-only" aria-live="polite">
        {`Showing pairing ${displayIndex + 1} of ${PAIRS.length}: ${PAIRS[displayIndex].left.title} and ${PAIRS[displayIndex].right.title}`}
      </span>
    </section>
  );
}
