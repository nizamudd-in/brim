"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./SplitSlider.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Observer } from "gsap/Observer";
import { useGSAPScroll } from "@/components/common/GSAPProvider";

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

const STEP_DURATION = 0.7;
const FAILSAFE_MS = STEP_DURATION * 1000 + 500; // guarantees the lock can never persist forever
const RELEASE_NUDGE = 0.65; // fraction of viewport height used to escape the pin

interface PanelProps {
  data: PanelData;
  setRef: (el: HTMLDivElement | null) => void;
  isFirst: boolean;
}

function Panel({ data, setRef, isFirst }: PanelProps) {
  return (
    <div ref={setRef} className={styles.card} style={!isFirst ? { opacity: 0, pointerEvents: "none" } : undefined}>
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

export default function SplitSlider() {
  const { lenisRef } = useGSAPScroll();

  const containerRef = useRef<HTMLDivElement>(null);
  const leftCardsRef = useRef<HTMLDivElement[]>([]);
  const rightCardsRef = useRef<HTMLDivElement[]>([]);

  const currentIndexRef = useRef(0);
  const animatingRef = useRef(false);
  const engagedRef = useRef(false);
  const failsafeTimeoutRef = useRef<number | null>(null);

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
      const lastIndex = PAIRS.length - 1;

      const clearFailsafe = () => {
        if (failsafeTimeoutRef.current !== null) {
          window.clearTimeout(failsafeTimeoutRef.current);
          failsafeTimeoutRef.current = null;
        }
      };

      const engage = (startIndex: number) => {
        engagedRef.current = true;
        lenisRef.current?.stop();
        observer.enable();

        if (currentIndexRef.current !== startIndex) {
          const prev = currentIndexRef.current;
          gsap.set(leftCards[prev], { opacity: 0, pointerEvents: "none" });
          gsap.set(rightCards[prev], { opacity: 0, pointerEvents: "none" });
          gsap.set([leftCards[startIndex], rightCards[startIndex]], {
            opacity: 1,
            pointerEvents: "auto",
            yPercent: 0,
            scale: 1,
          });
          currentIndexRef.current = startIndex;
        }
      };

      const disengage = () => {
        engagedRef.current = false;
        observer.disable();
        clearFailsafe();
        animatingRef.current = false;
        lenisRef.current?.start();
      };

      const stepTo = (nextIndex: number, dir: 1 | -1) => {
        const cur = currentIndexRef.current;
        const leftOut = leftCards[cur];
        const rightOut = rightCards[cur];
        const leftIn = leftCards[nextIndex];
        const rightIn = rightCards[nextIndex];

        animatingRef.current = true;
        // Belt-and-braces: even if onComplete somehow never fires, the
        // interaction lock always releases on its own — the section can
        // never trap the user permanently.
        clearFailsafe();
        failsafeTimeoutRef.current = window.setTimeout(() => {
          animatingRef.current = false;
        }, FAILSAFE_MS);

        gsap.set(leftIn, { yPercent: dir === 1 ? 100 : -100, opacity: 1, scale: 1.06, pointerEvents: "auto" });
        gsap.set(rightIn, { yPercent: dir === 1 ? -100 : 100, opacity: 1, scale: 1.06, pointerEvents: "auto" });

        gsap
          .timeline({
            defaults: { duration: STEP_DURATION, ease: "power3.inOut" },
            onComplete: () => {
              clearFailsafe();
              gsap.set(leftOut, { opacity: 0, pointerEvents: "none" });
              gsap.set(rightOut, { opacity: 0, pointerEvents: "none" });
              currentIndexRef.current = nextIndex;
              animatingRef.current = false;
            },
          })
          .to(leftOut, { yPercent: dir === 1 ? -100 : 100, scale: 0.94 }, 0)
          .to(leftIn, { yPercent: 0, scale: 1 }, 0)
          .to(rightOut, { yPercent: dir === 1 ? 100 : -100, scale: 0.94 }, 0)
          .to(rightIn, { yPercent: 0, scale: 1 }, 0);
      };

      const releaseForward = () => {
        disengage();
        lenisRef.current?.scrollTo(window.scrollY + window.innerHeight * RELEASE_NUDGE, { duration: 0.9 });
      };

      const releaseBackward = () => {
        disengage();
        lenisRef.current?.scrollTo(window.scrollY - window.innerHeight * RELEASE_NUDGE, { duration: 0.9 });
      };

      const handleGesture = (dir: 1 | -1) => {
        if (!engagedRef.current || animatingRef.current) return;
        const cur = currentIndexRef.current;
        if (dir === 1) {
          if (cur < lastIndex) stepTo(cur + 1, 1);
          else releaseForward();
        } else {
          if (cur > 0) stepTo(cur - 1, -1);
          else releaseBackward();
        }
      };

      // Observer normalizes wheel/touch/pointer into single deterministic
      // gestures — starts disabled so it can never intercept scroll outside
      // this section's pinned window.
      const observer = Observer.create({
        target: window,
        type: "wheel,touch,pointer",
        wheelSpeed: 1,
        tolerance: 8,
        preventDefault: true,
        onDown: () => handleGesture(1),
        onUp: () => handleGesture(-1),
      });
      observer.disable();

      const onKeyDown = (e: KeyboardEvent) => {
        if (!engagedRef.current) return;
        if (e.key === "ArrowDown" || e.key === "PageDown") {
          e.preventDefault();
          handleGesture(1);
        } else if (e.key === "ArrowUp" || e.key === "PageUp") {
          e.preventDefault();
          handleGesture(-1);
        }
      };
      window.addEventListener("keydown", onKeyDown);

      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "+=1",
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
        onEnter: () => engage(0),
        onEnterBack: () => engage(lastIndex),
        onLeave: () => {
          engagedRef.current = false;
          observer.disable();
        },
        onLeaveBack: () => {
          engagedRef.current = false;
          observer.disable();
        },
      });

      return () => {
        window.removeEventListener("keydown", onKeyDown);
        clearFailsafe();
        observer.kill();
        lenisRef.current?.start();
      };
    }, container);

    return () => ctx.revert();
  }, [mediaReady, reducedMotion, lenisRef]);

  return (
    <section
      id="section-story"
      ref={containerRef}
      className={`${styles.pinContainer} ${reducedMotion ? styles.staticMode : ""}`}
      aria-label="Why BRIM is built different"
      tabIndex={-1}
    >
      <div className={styles.splitWrapper}>
        <div className={`${styles.column} ${styles.leftColumn}`}>
          {PAIRS.map((pair, idx) => (
            <Panel
              key={`left-${idx}`}
              data={pair.left}
              isFirst={idx === 0}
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
              isFirst={idx === 0}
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
