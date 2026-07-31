"use client";

import React, { useEffect, useRef } from "react";
import styles from "./DiagonalGallery.module.css";
import gsap from "gsap";
import HalalSticker from "@/components/HalalSticker";

const IMAGES = [
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600",
  "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600",
  "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=600",
  "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=600",
  "https://images.unsplash.com/photo-1615297928064-24977384d0da?q=80&w=600",
  "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=600",
  "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600",
  "https://images.unsplash.com/photo-1606131731446-5568d87113aa?q=80&w=600",
  "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?q=80&w=600",
];

/** Interpolates the peel between a lifted corner (0) and fully flat (1). */
function applyPeelFrame(sticker: HTMLElement, value: number) {
  const flap = sticker.querySelector<HTMLElement>('[data-part="flap"]');
  const shadow = sticker.querySelector<HTMLElement>('[data-part="flap-shadow"]');
  const underside = sticker.querySelector<HTMLElement>('[data-part="underside"]');
  const gloss = sticker.querySelectorAll<HTMLElement>('[data-part="lighting"], [data-part="flap-lighting"]');

  const angle = gsap.utils.interpolate(-72, 0, value);
  const lift = gsap.utils.interpolate(34, 0, value);
  if (flap) {
    flap.style.transform = `rotateZ(45deg) rotateY(${angle}deg) translateZ(${lift}px) rotateZ(-45deg)`;
  }
  if (shadow) {
    shadow.style.opacity = String(gsap.utils.interpolate(0.6, 0.12, value));
  }
  if (underside) {
    underside.style.opacity = String(gsap.utils.interpolate(1, 0, value));
  }
  gloss.forEach((el) => {
    el.style.opacity = String(gsap.utils.interpolate(0.3, 0.55, value));
  });
}

export const createTimeline = (
  container: HTMLElement,
  galleryWrapper: HTMLElement,
  sticker: HTMLElement
) => {
  const peelState = { value: 0 };
  applyPeelFrame(sticker, 0);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top top",
      end: "+=200%",
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
    },
  });

  // Diagonal TranslateX and TranslateY
  tl.fromTo(
    galleryWrapper,
    {
      xPercent: -15,
      yPercent: -15,
    },
    {
      xPercent: 15,
      yPercent: 15,
      ease: "none",
    },
    0
  );

  // Sticker peels down flat onto the paper as the gallery drifts past
  tl.to(
    peelState,
    {
      value: 1,
      ease: "power2.out",
      onUpdate: () => applyPeelFrame(sticker, peelState.value),
    },
    0
  );

  return tl;
};

export default function DiagonalGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const stickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const gallery = galleryRef.current;
    const sticker = stickerRef.current;

    if (!container || !gallery || !sticker) return;

    const ctx = gsap.context(() => {
      createTimeline(container, gallery, sticker);
    }, container);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className={styles.pinContainer}
      aria-label="Diagonal food gallery with halal certification"
    >
      <div ref={galleryRef} className={styles.galleryWrapper}>
        {IMAGES.map((src, idx) => (
          <div key={`grid-img-${idx}`} className={styles.gridItem}>
            <img
              src={src}
              alt={`Barakah Smash dish ${idx + 1}`}
              className={styles.gridImage}
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Pinned Halal sticker in viewport center, peeling flat as you scroll */}
      <div className={styles.stickerWrapper}>
        <HalalSticker ref={stickerRef} className={styles.sticker} />
      </div>
    </section>
  );
}
