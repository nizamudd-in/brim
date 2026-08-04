"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import MagneticButton from "@/components/common/MagneticButton";
import { JOURNEY_STOPS } from "@/data/journey";
import styles from "./WorldJourney.module.css";

const N = JOURNEY_STOPS.length;
const SEGMENT = 600;
const VIEWBOX_W = N * SEGMENT;
const VIEWBOX_H = 1000;

// The path must stay flat across each city's photo (left ~7-34% of its
// panel) and card (right ~66-90%) so it never crosses that artwork — it
// only ever curves through the narrow gap that spans from one city's card
// to the next city's photo, which straddles the panel boundary and is
// otherwise empty. Within that gap, horizontal-tangent control points on
// both ends keep the flat-to-curve and curve-to-flat joins kink-free, so
// it still reads as one continuous, elegant S-curve rather than a series
// of straight diagonals — it's just that the "S" happens between cities
// instead of across them.
const FLAT_START = 30; // just past the photo's right edge
const FLAT_END = 570; // just before the next panel's photo starts
const TRANS_CTRL = 45;
const laneY = (i: number) => (i % 2 === 0 ? 620 : 380); // starts low, clear of the heading

const PATH_D = (() => {
  const parts: string[] = [`M ${FLAT_START},${laneY(0)}`];
  for (let i = 0; i < N; i++) {
    const base = i * SEGMENT;
    const y = laneY(i);
    parts.push(`L ${base + FLAT_END},${y}`);
    if (i < N - 1) {
      const yNext = laneY(i + 1);
      const c1x = base + FLAT_END + TRANS_CTRL;
      const c2x = (i + 1) * SEGMENT + FLAT_START - TRANS_CTRL;
      parts.push(`C ${c1x},${y} ${c2x},${yNext} ${(i + 1) * SEGMENT + FLAT_START},${yNext}`);
    }
  }
  return parts.join(" ");
})();

export default function WorldJourney() {
  const pinRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<HTMLDivElement[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [simpleMode, setSimpleMode] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const evaluate = () => setSimpleMode(mq.matches || reduced.matches);
    evaluate();
    mq.addEventListener("change", evaluate);
    reduced.addEventListener("change", evaluate);
    return () => {
      mq.removeEventListener("change", evaluate);
      reduced.removeEventListener("change", evaluate);
    };
  }, []);

  useEffect(() => {
    if (simpleMode !== false) return;

    gsap.registerPlugin(MotionPathPlugin);

    const pin = pinRef.current;
    const track = trackRef.current;
    const path = pathRef.current;
    const plane = planeRef.current;
    const panels = panelRefs.current;
    if (!pin || !track || !path || !plane || panels.length !== N) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => "+=" + window.innerHeight * (N - 1) * 1.15,
          pin: true,
          scrub: 1.35,
          snap: 1 / (N - 1),
          invalidateOnRefresh: true,
          onUpdate: (self) => setActiveIndex(Math.round(self.progress * (N - 1))),
        },
      });

      tl.to(track, { xPercent: (-100 * (N - 1)) / N, ease: "none", duration: N - 1 }, 0).to(
        plane,
        { motionPath: { path, autoRotate: 90, align: path, alignOrigin: [0.5, 0.5] }, ease: "none", duration: N - 1 },
        0
      );

      panels.forEach((panel, i) => {
        const revealEls = panel.querySelectorAll<HTMLElement>("[data-reveal]");
        const center = i;
        tl.fromTo(
          revealEls,
          { opacity: 0, y: 36, filter: "blur(14px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.4, stagger: 0.06, ease: "power2.out" },
          Math.max(0, center - 0.42)
        );
        if (i < N - 1) {
          tl.to(
            revealEls,
            { opacity: 0, y: -24, filter: "blur(10px)", duration: 0.35, ease: "power2.in" },
            center + 0.35
          );
        }
      });
    }, pin);

    return () => ctx.revert();
  }, [simpleMode]);

  // Simple (mobile / reduced-motion) fallback — vertical stack, no pin/path.
  useEffect(() => {
    if (simpleMode !== true) return;
    const ctx = gsap.context(() => {
      panelRefs.current.forEach((panel) => {
        if (!panel) return;
        gsap.fromTo(
          panel.querySelectorAll("[data-reveal]"),
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: panel, start: "top 80%" },
          }
        );
      });
    });
    return () => ctx.revert();
  }, [simpleMode]);

  const setPanelRef = (el: HTMLDivElement | null, i: number) => {
    if (el) panelRefs.current[i] = el;
  };

  if (simpleMode === null) return <section className={styles.pin} aria-hidden="true" />;

  if (simpleMode) {
    return (
      <section className={styles.simple} aria-label="BRIM restaurant locations, worldwide">
        <div className={styles.simpleHeader}>
          <h1 className={styles.heading}>
            BRIM Burgers
            <br />
            Global Journey
          </h1>
          <p className={styles.subheading}>From our flat-top grill to cities around the world.</p>
        </div>

        {JOURNEY_STOPS.map((stop, i) => (
          <div key={stop.id} ref={(el) => setPanelRef(el, i)} className={styles.simplePanel}>
            <div className={styles.photo} data-reveal>
              <img src={stop.image} alt="" className={styles.photoImg} loading="lazy" />
            </div>
            <div className={styles.cardWrap} data-reveal>
              <CityCard stop={stop} />
            </div>
          </div>
        ))}
      </section>
    );
  }

  return (
    <section ref={pinRef} className={styles.pin} aria-label="BRIM restaurant locations, worldwide">
      <div className={styles.fixedLayer}>
        <h1 className={styles.heading}>
          BRIM Burgers
          <br />
          Global Journey
        </h1>
        <p className={styles.subheading}>From our flat-top grill to cities around the world.</p>

        <ul className={styles.destNav}>
          {JOURNEY_STOPS.map((stop, i) => (
            <li key={stop.id} className={`${styles.destItem} ${activeIndex === i ? styles.destItemActive : ""}`}>
              <span className={styles.destDot} />
              {stop.city}
            </li>
          ))}
        </ul>
      </div>

      <div ref={trackRef} className={styles.track} style={{ width: `${N * 100}vw` }}>
        <svg
          className={styles.flightSvg}
          viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <pattern id="brimStripe" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="30" height="30" fill="#f4f1ea" />
              <rect width="15" height="30" fill="#0a0a0a" />
            </pattern>
          </defs>
          <path ref={pathRef} d={PATH_D} className={styles.flightPath} />
        </svg>

        <div ref={planeRef} className={styles.plane} aria-hidden="true">
          <div className={styles.planeFloat}>
            <img src="/images/airplane.png" alt="" className={styles.planeImage} />
          </div>
        </div>

        {JOURNEY_STOPS.map((stop, i) => (
          <div
            key={stop.id}
            ref={(el) => setPanelRef(el, i)}
            className={styles.panel}
            style={{ left: `${i * 100}vw` }}
          >
            <div className={styles.photo} data-reveal>
              <img src={stop.image} alt="" className={styles.photoImg} loading="lazy" />
            </div>

            <div className={styles.review} data-reveal>
              <span className={styles.stars}>{"★".repeat(stop.review.rating)}</span>
              <p className={styles.reviewText}>&ldquo;{stop.review.text}&rdquo;</p>
            </div>

            <div className={styles.cardWrap} data-reveal>
              <CityCard stop={stop} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CityCard({ stop }: { stop: (typeof JOURNEY_STOPS)[number] }) {
  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stop.address)}`;

  return (
    <div className={styles.card}>
      <span className={`${styles.country} trust-tag type-meta`}>{stop.country}</span>
      <h2 className={styles.city}>{stop.city}</h2>
      <p className={styles.storeName}>{stop.storeName}</p>
      <p className={styles.address}>{stop.address}</p>

      <div className={styles.hours}>
        <div>
          <span className={styles.hoursLabel}>Mon – Fri</span>
          <span className={styles.hoursValue}>{stop.hours.weekday}</span>
        </div>
        <div>
          <span className={styles.hoursLabel}>Sat – Sun</span>
          <span className={styles.hoursValue}>{stop.hours.weekend}</span>
        </div>
      </div>

      <div className={styles.actions}>
        <MagneticButton as="a" href={directionsHref} className={styles.primaryAction} strength={0.5}>
          Directions
        </MagneticButton>
        <MagneticButton as="a" href="tel:+442079460891" className={styles.secondaryAction} strength={0.5}>
          Call
        </MagneticButton>
      </div>
    </div>
  );
}
