"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./PlaneReveal.module.css";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { SCRUB } from "@/lib/motion";

interface CityStop {
  id: number;
  city: string;
  title: string;
  desc: string;
  image: string;
  fraction: number; // 0..1 position along the flight path where this city reveals
  tilt: number; // deg, postcard rotation for an editorial, hand-placed feel
  scale: number; // relative postcard size — creates depth across the map
  // Last stop only: swaps the photo for a black "more stores" placeholder
  // inside the same white polaroid frame — no image is shown or needed.
  comingSoon?: boolean;
}

const VIEWBOX_W = 1600;
const VIEWBOX_H = 900;
const PATH_D =
  "M 40,480 C 220,160 380,760 620,460 C 860,160 1000,700 1220,420 C 1360,240 1440,480 1560,300";

const CITIES: CityStop[] = [
  {
    id: 1,
    city: "Hemel Hempstead",
    title: "Now Serving",
    desc: "",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=700",
    fraction: 0.06,
    tilt: -4,
    scale: 1,
  },
  {
    id: 2,
    city: "Luton",
    title: "Now Serving",
    desc: "",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=700",
    fraction: 0.3,
    tilt: 3,
    scale: 0.82,
  },
  {
    id: 3,
    city: "Hammersmith",
    title: "Now Serving",
    desc: "",
    image: "https://images.unsplash.com/photo-1615297928064-24977384d0da?q=80&w=700",
    fraction: 0.52,
    tilt: -6,
    scale: 1.15,
  },
  {
    id: 4,
    city: "High Barnet",
    title: "Now Serving",
    desc: "",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=700",
    fraction: 0.74,
    tilt: 5,
    scale: 0.9,
  },
  {
    id: 5,
    city: "More Stores",
    title: "Coming Soon",
    desc: "",
    image: "",
    comingSoon: true,
    fraction: 0.94,
    tilt: -3,
    scale: 1.05,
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
  gsap.set(progressPath, { strokeDasharray: pathLength, strokeDashoffset: pathLength });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top top",
      end: "+=400%",
      pin: true,
      scrub: SCRUB,
      invalidateOnRefresh: true,
    },
  });

  tl.to(plane, { motionPath: { path, autoRotate: 90, align: path, alignOrigin: [0.5, 0.5] }, duration: 5, ease: "none" }, 0)
    .to(shadow, { motionPath: { path, autoRotate: false, align: path, alignOrigin: [0.5, 0.5] }, duration: 5, ease: "none" }, 0)
    .to(progressPath, { strokeDashoffset: 0, duration: 5, ease: "none" }, 0);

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
        scale: city.scale,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.55,
        ease: "power3.out",
      },
      at
    );

    if (label) {
      tl.fromTo(label, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, at + 0.1);
    }

    if (image) {
      tl.fromTo(image, { scale: 1.2 }, { scale: 1, duration: 0.6, ease: "power3.out" }, at);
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

    return () => ctx.revert();
  }, [cityPoints]);

  return (
    <section id="section-locations" ref={containerRef} className={styles.pinContainer} aria-label="Top BRIM stores in the UK">
      <div className={styles.mapBase} />
      <div className="grain-overlay" />

      <div className={styles.sectionHeader}>
        <span className={`${styles.eyebrow} type-meta`}>Now Serving</span>
        <h2 className={`${styles.sectionTitle} type-heading`}>
          TOP BRIM STORES
        </h2>
      </div>

      <svg className={styles.svgWrapper} viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`} preserveAspectRatio="none" aria-hidden="true">
        <path ref={pathRef} className={styles.motionPath} d={PATH_D} />
        <path ref={progressPathRef} className={styles.motionPathProgress} d={PATH_D} />
      </svg>

      <div ref={shadowRef} className={styles.planeShadow} aria-hidden="true" />

      <div ref={planeRef} className={styles.plane} aria-hidden="true">
        <img src="/images/airplane.png" alt="" className={styles.planeImage} />
      </div>

      {CITIES.map((city, idx) => (
        <div
          key={city.id}
          className={styles.cityAnchor}
          style={cityPoints[idx] ? { left: `${cityPoints[idx].xPct}%`, top: `${cityPoints[idx].yPct}%` } : undefined}
        >
          <div
            ref={(el) => {
              if (el) cardsRef.current[idx] = el;
            }}
            className={styles.cityStop}
            style={{ transform: `rotate(${city.tilt}deg)` }}
          >
            <div className={styles.cityImageWrapper}>
              {city.comingSoon ? (
                <div className={`${styles.cityImage} ${styles.cityComingSoon}`} aria-hidden="true">
                  <span className={styles.cityComingSoonLine}>More Stores</span>
                  <span className={styles.cityComingSoonLine}>Coming Soon</span>
                </div>
              ) : (
                <img src={city.image} alt="" className={styles.cityImage} loading="lazy" />
              )}
            </div>
            <div className={styles.cityLabel}>
              <span className={`${styles.cityName} type-editorial`}>{city.city}</span>
              <span className={`${styles.cityTitle} type-meta`}>{city.title}</span>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
