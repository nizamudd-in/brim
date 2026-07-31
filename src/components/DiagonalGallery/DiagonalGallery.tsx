"use client";

import React, { useEffect, useRef } from "react";
import styles from "./DiagonalGallery.module.css";
import gsap from "gsap";

interface GalleryImage {
  id: string;
  src: string;
  size: "large" | "medium" | "small" | "portrait" | "wide";
  top: string;
  left: string;
}

// Background layer — smaller, more muted, drifts the least.
//
// NOTE ON COORDINATES: `top`/`left` are percentages of `.depthLayer`, which
// is deliberately oversized to 172% of the viewport (so diagonal travel
// never reveals an edge) and offset by -36% to stay centered. That means a
// naive "80% down the screen" is NOT `top: "80%"` here — this layer's own
// box is 1.72x the viewport, shifted up-left by 36% of itself. The correct
// conversion from an intended viewport percentage V to this layer's
// percentage is: layerPct = (V + 36) / 1.72. Every value below was picked
// by choosing an intended on-screen position first and running it through
// that conversion, so the composition actually lands inside the viewport
// (a previous version skipped this conversion and placed ~half the images
// off-screen at rest, which read as a blank gap while scrolling).
const FAR_IMAGES: GalleryImage[] = [
  { id: "far-1", src: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=500", size: "small", top: "27.9%", left: "26.7%" },
  { id: "far-2", src: "https://images.unsplash.com/photo-1606131731446-5568d87113aa?q=80&w=500", size: "small", top: "66.3%", left: "29.1%" },
  { id: "far-3", src: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=500", size: "portrait", top: "31.4%", left: "70.9%" },
];

// Mid layer — the bulk of the composition.
const MID_IMAGES: GalleryImage[] = [
  { id: "mid-1", src: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=800", size: "wide", top: "44.2%", left: "43.0%" },
  { id: "mid-2", src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=700", size: "portrait", top: "57.0%", left: "57.0%" },
  { id: "mid-3", src: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=700", size: "medium", top: "26.7%", left: "47.7%" },
  { id: "mid-4", src: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=700", size: "medium", top: "65.1%", left: "44.2%" },
];

// Foreground layer — largest, drifts the most, reads closest to the viewer.
const NEAR_IMAGES: GalleryImage[] = [
  { id: "near-1", src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=900", size: "large", top: "39.5%", left: "32.6%" },
  { id: "near-2", src: "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?q=80&w=900", size: "large", top: "53.5%", left: "61.6%" },
];

function GalleryLayer({
  images,
  setRef,
  className,
}: {
  images: GalleryImage[];
  setRef: (el: HTMLDivElement | null) => void;
  className: string;
}) {
  return (
    <div ref={setRef} className={`${styles.depthLayer} ${className}`}>
      {images.map((img) => (
        <div
          key={img.id}
          className={`${styles.frame} ${styles[img.size]}`}
          style={{ top: img.top, left: img.left }}
        >
          <img src={img.src} alt="" className={styles.frameImage} loading="lazy" />
        </div>
      ))}
    </div>
  );
}

const DEPTH = { far: 0.88, mid: 1, near: 1.08 };

export default function DiagonalGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const farRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const nearRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const far = farRef.current;
    const mid = midRef.current;
    const near = nearRef.current;
    if (!container || !far || !mid || !near) return;

    const ctx = gsap.context(() => {
      // Travel distance is derived from the actual measured overflow of the
      // track versus the viewport, not a hardcoded guess — it always uses
      // roughly 60% of the available overflow, leaving a safety margin so
      // the foreground layer (which moves 1.08x further) never shows gaps.
      const trackRect = mid.getBoundingClientRect();
      const viewportRect = container.getBoundingClientRect();
      const overflowX = Math.max((trackRect.width - viewportRect.width) / 2, 0);
      const overflowY = Math.max((trackRect.height - viewportRect.height) / 2, 0);
      const travelXPct = ((overflowX * 0.6) / trackRect.width) * 100;
      const travelYPct = ((overflowY * 0.6) / trackRect.height) * 100;

      const layers: [HTMLElement, number][] = [
        [far, DEPTH.far],
        [mid, DEPTH.mid],
        [near, DEPTH.near],
      ];

      const allImages = gsap.utils.toArray<HTMLElement>(`.${styles.frame}`, container);
      gsap.set(allImages, { scale: 0.94, opacity: 0.7 });

      // Reduce travel on smaller viewports. A single width check at setup —
      // not gsap.matchMedia() — which tears down and recreates its own
      // ScrollTrigger/pin every time a breakpoint is crossed. That teardown
      // cycle was leaving an orphaned pin-spacer behind (the reserved
      // scroll space from a still-being-killed prior instance), which is
      // exactly the extra empty gap between sections that showed up.
      // ScrollTrigger's own `invalidateOnRefresh` already re-measures pin
      // geometry correctly on resize; only this multiplier is fixed at
      // mount, which is an acceptable trade-off other pinned sections in
      // this app already make.
      const width = window.innerWidth;
      const reduce = width <= 640 ? 0.55 : width <= 1024 ? 0.8 : 1;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "+=180%",
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      layers.forEach(([el, multiplier]) => {
        const x = travelXPct * multiplier * reduce;
        const y = travelYPct * multiplier * reduce;
        tl.fromTo(el, { xPercent: x, yPercent: y }, { xPercent: -x, yPercent: -y, ease: "none" }, 0);
      });

      tl.to(allImages, { scale: 1, opacity: 1, ease: "none" }, 0);
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section id="section-halal" ref={containerRef} className={styles.viewport} aria-label="Halal, without compromise">
      <GalleryLayer images={FAR_IMAGES} setRef={(el) => (farRef.current = el)} className={styles.far} />
      <GalleryLayer images={MID_IMAGES} setRef={(el) => (midRef.current = el)} className={styles.mid} />
      <GalleryLayer images={NEAR_IMAGES} setRef={(el) => (nearRef.current = el)} className={styles.near} />

      <div className={styles.overlay} />

      <div className={styles.copy}>
        <span className={`${styles.trustTag} trust-tag type-meta`}>100% Halal</span>
        <h2 className={styles.headline}>
          <span className="type-display">Halal.</span>
          <span className="type-display">Without</span>
          <span className="type-display">Compromise.</span>
        </h2>
      </div>

      {/* Static premium stamp — fixed rotation + fixed drop-shadow only, no
          scroll trigger, no mouse tracking, no per-frame updates. It sits
          above the moving gallery and stays put while the photography
          drifts diagonally behind it. */}
      <div className={styles.stamp} aria-hidden="true">
        <svg viewBox="0 0 300 300" className={styles.stampSvg} role="img" aria-label="BRIM Burgers — 100% halal">
          <defs>
            <path id="stampArcTop" d="M 50,150 A 100,100 0 0 1 250,150" />
            <path id="stampArcBottom" d="M 250,165 A 100,100 0 0 1 50,165" />
          </defs>

          <circle cx="150" cy="150" r="142" fill="var(--color-offwhite)" />
          <circle cx="150" cy="150" r="142" fill="none" stroke="var(--color-ink)" strokeWidth="4" />
          <circle cx="150" cy="150" r="120" fill="none" stroke="var(--color-green)" strokeWidth="1.5" strokeDasharray="2 6" />

          <text className={styles.stampArcText}>
            <textPath href="#stampArcTop" startOffset="50%" textAnchor="middle">
              BRIM BURGERS
            </textPath>
          </text>
          <text className={styles.stampArcText}>
            <textPath href="#stampArcBottom" startOffset="50%" textAnchor="middle">
              100% HALAL
            </textPath>
          </text>

          <circle cx="150" cy="150" r="52" fill="none" stroke="var(--color-green)" strokeWidth="1.5" />
          <text x="150" y="140" textAnchor="middle" className={styles.stampArabic}>
            حلال
          </text>
          <text x="150" y="168" textAnchor="middle" className={styles.stampCenterText}>
            HALAL
          </text>
        </svg>
      </div>
    </section>
  );
}
