"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./SplitSlider.module.css";
import gsap from "gsap";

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
      tag: "01",
      title: "100% Halal Beef",
      description: "Hand-selected cuts, certified from farm to flat-top, ground fresh every single morning.",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1000",
    },
    right: {
      tag: "01",
      title: "Certified & Traceable",
      description: "Every batch carries full halal certification — scan the code, see the source.",
      image: "https://images.unsplash.com/photo-1615297928064-24977384d0da?q=80&w=1000",
    },
  },
  {
    left: {
      tag: "02",
      title: "Fresh Baked Buns",
      description: "Pillow-soft brioche, baked in-house at dawn and lightly toasted on the flat-top.",
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=1000",
    },
    right: {
      tag: "02",
      title: "Baked Daily, No Shortcuts",
      description: "No frozen delivery trucks — our baker clocks in before sunrise, every day of the week.",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1000",
    },
  },
  {
    left: {
      tag: "03",
      title: "Smash-Melted Cheddar",
      description: "Aged cheddar draped over the patty at peak sizzle, melting into every ridge.",
      image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=1000",
    },
    right: {
      tag: "03",
      title: "Slow, Smoky, Deliberate",
      description: "Low heat, patient hands — the crust builds flavor no fast-food fryer can fake.",
      image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=1000",
    },
  },
  {
    left: {
      tag: "04",
      title: "One Secret Sauce",
      description: "A house recipe folded into every build — the one thing on the menu we won't write down.",
      image: "https://images.unsplash.com/photo-1606131731446-5568d87113aa?q=80&w=1000",
    },
    right: {
      tag: "04",
      title: "Consistent, Every Store",
      description: "Same sauce, same standard, whichever BRIM you walk into.",
      image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=1000",
    },
  },
];

const STEPS = PAIRS.length - 1; // number of swap transitions (3)

interface PanelProps {
  data: PanelData;
  setRef: (el: HTMLDivElement | null) => void;
  initialYPercent: number;
}

function Panel({ data, setRef, initialYPercent }: PanelProps) {
  return (
    <div
      ref={setRef}
      className={styles.card}
      style={initialYPercent !== 0 ? { transform: `translateY(${initialYPercent}%)` } : undefined}
    >
      <img src={data.image} alt="" className={styles.imageBackground} loading="lazy" />
      <div className={styles.overlay} />
      <div className={styles.cardContent}>
        <span className={`${styles.cardNumber} type-meta`}>{data.tag}</span>
        <h2 className={`${styles.cardTitle} type-heading`}>{data.title}</h2>
        <p className={`${styles.cardDescription} type-body`}>{data.description}</p>
      </div>
    </div>
  );
}

/**
 * Pinned, snap-stepped swap timeline driven entirely by native scroll
 * position via ScrollTrigger's own pin/scrub/snap — no preventDefault, no
 * Observer, no Lenis.stop(). Each pair transition owns exactly one unit of
 * timeline time, so label-snap always settles on a fully swapped (or fully
 * reverted) pair, and the pin releases the instant real scroll crosses its
 * bounds. This cannot desync from native scrolling the way an
 * event-hijacking approach can.
 */
export const createTimeline = (
  container: HTMLElement,
  leftCards: HTMLElement[],
  rightCards: HTMLElement[]
) => {
  gsap.set(leftCards[0], { yPercent: 0, scale: 1 });
  gsap.set(rightCards[0], { yPercent: 0, scale: 1 });
  for (let i = 1; i < leftCards.length; i++) {
    gsap.set(leftCards[i], { yPercent: 100, scale: 1.06 });
    gsap.set(rightCards[i], { yPercent: -100, scale: 1.06 });
  }

  const tl = gsap.timeline({
    defaults: { ease: "none", duration: 1 },
    scrollTrigger: {
      trigger: container,
      start: "top top",
      end: `+=${STEPS * 100}%`,
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      snap: {
        snapTo: "labels",
        duration: { min: 0.2, max: 0.5 },
        ease: "power3.inOut",
      },
    },
  });

  tl.addLabel("pair0", 0);
  for (let i = 0; i < STEPS; i++) {
    tl.to(leftCards[i], { yPercent: -100, scale: 0.94 }, i)
      .to(leftCards[i + 1], { yPercent: 0, scale: 1 }, i)
      .to(rightCards[i], { yPercent: 100, scale: 0.94 }, i)
      .to(rightCards[i + 1], { yPercent: 0, scale: 1 }, i)
      .addLabel(`pair${i + 1}`, i + 1);
  }

  return tl;
};

export default function SplitSlider() {
  const containerRef = useRef<HTMLDivElement>(null);

  const leftCardsRef = useRef<HTMLDivElement[]>([]);
  const rightCardsRef = useRef<HTMLDivElement[]>([]);

  // Below the desktop-pin breakpoint (matches the .staticMode column-stack
  // rule in the CSS) the two-up pinned swap doesn't have room to read — it
  // falls back to a plain stacked list, same as the reduced-motion case.
  const [staticMode, setStaticMode] = useState(false);
  const [mediaReady, setMediaReady] = useState(false);

  useEffect(() => {
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia("(max-width: 768px)");
    const evaluate = () => setStaticMode(reducedMq.matches || mobileMq.matches);
    evaluate();
    setMediaReady(true);
    reducedMq.addEventListener("change", evaluate);
    mobileMq.addEventListener("change", evaluate);
    return () => {
      reducedMq.removeEventListener("change", evaluate);
      mobileMq.removeEventListener("change", evaluate);
    };
  }, []);

  useEffect(() => {
    if (!mediaReady || staticMode) return;

    const container = containerRef.current;
    const leftCards = leftCardsRef.current;
    const rightCards = rightCardsRef.current;
    if (!container || leftCards.length !== PAIRS.length || rightCards.length !== PAIRS.length) return;

    const ctx = gsap.context(() => {
      createTimeline(container, leftCards, rightCards);
    }, container);

    return () => ctx.revert();
  }, [mediaReady, staticMode]);

  return (
    <section
      id="section-story"
      ref={containerRef}
      className={`${styles.pinContainer} ${staticMode ? styles.staticMode : ""}`}
      aria-label="Why BRIM is built different"
    >
      <div className={styles.splitWrapper}>
        <div className={`${styles.column} ${styles.leftColumn}`}>
          {PAIRS.map((pair, idx) => (
            <Panel
              key={`left-${idx}`}
              data={pair.left}
              initialYPercent={idx === 0 ? 0 : 100}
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
              initialYPercent={idx === 0 ? 0 : -100}
              setRef={(el) => {
                if (el) rightCardsRef.current[idx] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
