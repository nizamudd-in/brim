"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./PlaneReveal.module.css";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

interface CityStop {
  id: number;
  city: string;
  title: string;
  desc: string;
  image: string;
  fraction: number; // 0..1 position along the flight path where this city reveals
}

const VIEWBOX_W = 1600;
const VIEWBOX_H = 900;
const PATH_D =
  "M 40,480 C 220,160 380,760 620,460 C 860,160 1000,700 1220,420 C 1360,240 1440,480 1560,300";

const CITIES: CityStop[] = [
  {
    id: 1,
    city: "London",
    title: "Home Flat-Top",
    desc: "Where the first patty ever hit the griddle — still our busiest counter.",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=600",
    fraction: 0.06,
  },
  {
    id: 2,
    city: "Istanbul",
    title: "Spice Route Stop",
    desc: "Sumac pickles and a smokier harissa mayo, tuned for the Bosphorus crowd.",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=600",
    fraction: 0.3,
  },
  {
    id: 3,
    city: "Dubai",
    title: "Gold Standard",
    desc: "Our fastest-growing counter — triple-checked halal chain, zero compromises.",
    image: "https://images.unsplash.com/photo-1615297928064-24977384d0da?q=80&w=600",
    fraction: 0.52,
  },
  {
    id: 4,
    city: "Kuala Lumpur",
    title: "Night Market Edition",
    desc: "A sambal-laced special built for the humidity and the late-night crowd.",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=600",
    fraction: 0.74,
  },
  {
    id: 5,
    city: "Jakarta",
    title: "Newest Counter",
    desc: "The newest stamp on the passport — sambal matah folded right into the sauce.",
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600",
    fraction: 0.94,
  },
];

interface CityPoint {
  xPct: number;
  yPct: number;
}

export const createTimeline = (
  container: HTMLElement,
  path: SVGPathElement,
  progressPath: SVGPathElement,
  plane: HTMLElement,
  shadow: HTMLElement,
  cityEls: HTMLElement[]
) => {
  const pathLength = path.getTotalLength();
  gsap.set(progressPath, {
    strokeDasharray: pathLength,
    strokeDashoffset: pathLength,
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top top",
      end: "+=400%",
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
    },
  });

  tl.to(
    plane,
    {
      motionPath: {
        path,
        autoRotate: true,
        align: path,
        alignOrigin: [0.5, 0.5],
      },
      duration: 5,
      ease: "none",
    },
    0
  )
    .to(
      shadow,
      {
        motionPath: {
          path,
          autoRotate: false,
          align: path,
          alignOrigin: [0.5, 0.5],
        },
        duration: 5,
        ease: "none",
      },
      0
    )
    .to(
      progressPath,
      {
        strokeDashoffset: 0,
        duration: 5,
        ease: "none",
      },
      0
    );

  CITIES.forEach((city, idx) => {
    const el = cityEls[idx];
    if (!el) return;
    const image = el.querySelector<HTMLElement>(`.${styles.cityImage}`);
    const label = el.querySelector<HTMLElement>(`.${styles.cityLabel}`);
    const at = city.fraction * 5;

    tl.to(
      el,
      {
        opacity: 1,
        scale: 1,
        clipPath: "circle(75% at center)",
        duration: 0.5,
        ease: "power2.out",
      },
      at
    );

    if (label) {
      tl.fromTo(
        label,
        { rotate: -14, y: 14 },
        { rotate: -6, y: 0, duration: 0.5, ease: "back.out(2)" },
        at
      );
    }

    if (image) {
      tl.fromTo(
        image,
        { scale: 0.7 },
        { scale: 1, duration: 0.45, ease: "back.out(2.5)" },
        at + 0.05
      );
    }
  });

  return tl;
};

export default function PlaneReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const progressPathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const [cityPoints, setCityPoints] = useState<CityPoint[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(MotionPathPlugin);
    }
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    const points = CITIES.map((city) => {
      const pt = path.getPointAtLength(city.fraction * total);
      return { xPct: (pt.x / VIEWBOX_W) * 100, yPct: (pt.y / VIEWBOX_H) * 100 };
    });
    setCityPoints(points);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const path = pathRef.current;
    const progressPath = progressPathRef.current;
    const plane = planeRef.current;
    const shadow = shadowRef.current;
    const cards = cardsRef.current;

    if (
      !container ||
      !path ||
      !progressPath ||
      !plane ||
      !shadow ||
      cards.length !== CITIES.length ||
      cityPoints.length !== CITIES.length
    )
      return;

    const ctx = gsap.context(() => {
      createTimeline(container, path, progressPath, plane, shadow, cards);
    }, container);

    return () => {
      ctx.revert();
    };
  }, [cityPoints]);

  return (
    <section
      ref={containerRef}
      className={styles.pinContainer}
      aria-label="A world food journey across our halal counters"
    >
      <div className={styles.mapBase} />
      <div className="grain-overlay" />

      <div className={styles.clouds} aria-hidden="true">
        <span className={`${styles.cloud} ${styles.cloud1}`} />
        <span className={`${styles.cloud} ${styles.cloud2}`} />
        <span className={`${styles.cloud} ${styles.cloud3}`} />
      </div>

      <div className={styles.sectionHeader}>
        <p className={styles.eyebrow}>Take Away</p>
        <h2 className={styles.sectionTitle}>
          Quality that
          <br />
          travels with you
        </h2>
        <p className={styles.sectionDesc}>
          Freshly packed smash burgers, ready to go wherever you crave. From our flat-top to any
          corner of the globe, every layer stays hot and juicy.
        </p>
      </div>

      <svg
        className={styles.svgWrapper}
        viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path ref={pathRef} className={styles.motionPath} d={PATH_D} />
        <path ref={progressPathRef} className={styles.motionPathProgress} d={PATH_D} />
      </svg>

      <div ref={shadowRef} className={styles.planeShadow} aria-hidden="true" />

      <div ref={planeRef} className={styles.plane} aria-hidden="true">
        <svg width="46" height="46" viewBox="0 0 40 40" fill="none">
          <path
            d="M 5,20 L 35,5 L 20,35 L 18,22 Z"
            fill="var(--color-charcoal)"
            stroke="var(--color-cream)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {CITIES.map((city, idx) => (
        <div
          key={city.id}
          className={styles.cityAnchor}
          style={
            cityPoints[idx]
              ? { left: `${cityPoints[idx].xPct}%`, top: `${cityPoints[idx].yPct}%` }
              : undefined
          }
        >
          <div
            ref={(el) => {
              if (el) cardsRef.current[idx] = el;
            }}
            className={styles.cityStop}
          >
            <span className={styles.cityLabel}>{city.city}</span>
            <div className={styles.cityImageWrapper}>
              <img src={city.image} alt="" className={styles.cityImage} loading="lazy" />
            </div>
            <div className={styles.cityText}>
              <h3 className={styles.cityTitle}>{city.title}</h3>
              <p className={styles.cityDesc}>{city.desc}</p>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
