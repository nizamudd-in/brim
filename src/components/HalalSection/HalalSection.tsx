"use client";

import React, { useEffect, useRef } from "react";
import styles from "./HalalSection.module.css";
import gsap from "gsap";
import HalalSticker from "@/components/HalalSticker";
import { SCRUB } from "@/lib/motion";

const HERO_IMAGE = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1600";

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
  if (shadow) shadow.style.opacity = String(gsap.utils.interpolate(0.6, 0.12, value));
  if (underside) underside.style.opacity = String(gsap.utils.interpolate(1, 0, value));
  gloss.forEach((el) => {
    el.style.opacity = String(gsap.utils.interpolate(0.3, 0.55, value));
  });
}

export const createTimeline = (container: HTMLElement, image: HTMLElement, sticker: HTMLElement) => {
  const peelState = { value: 0 };
  applyPeelFrame(sticker, 0);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top top",
      end: "+=150%",
      pin: true,
      scrub: SCRUB,
      invalidateOnRefresh: true,
    },
  });

  // Slow, restrained image drift — the sticker peel carries the narrative
  tl.fromTo(image, { scale: 1.1 }, { scale: 1, ease: "none" }, 0);
  tl.to(peelState, { value: 1, ease: "none", onUpdate: () => applyPeelFrame(sticker, peelState.value) }, 0);

  return tl;
};

export default function HalalSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const stickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    const sticker = stickerRef.current;
    if (!container || !image || !sticker) return;

    const ctx = gsap.context(() => {
      createTimeline(container, image, sticker);
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section id="section-halal" ref={containerRef} className={styles.pinContainer} aria-label="Halal, without compromise">
      <div className={styles.imageWrapper}>
        <img ref={imageRef} src={HERO_IMAGE} alt="A BRIM smash burger, fresh off the flat-top" className={styles.image} />
        <div className={styles.overlay} />
      </div>

      <div className={styles.copy}>
        <span className={`${styles.trustTag} trust-tag type-meta`}>100% Halal</span>
        <h2 className={styles.headline}>
          <span className="type-display">Halal.</span>
          <span className="type-display">Without</span>
          <span className="type-display">Compromise.</span>
        </h2>
      </div>

      <div className={styles.stickerWrapper}>
        <HalalSticker ref={stickerRef} className={styles.sticker} />
      </div>
    </section>
  );
}
