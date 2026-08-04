"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./MenuHero.module.css";

export default function MenuHero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        `.${styles.bgImage}`,
        { scale: 1.15, opacity: 0, filter: "blur(18px)" },
        { scale: 1, opacity: 1, filter: "blur(0px)", duration: 1.6 }
      )
        .fromTo(
          `.${styles.eyebrow}`,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          "-=1.0"
        )
        .fromTo(
          `.${styles.title} span`,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.08 },
          "-=0.5"
        )
        .fromTo(
          `.${styles.subLine}`,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
          "-=0.5"
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} id="menu-hero" className={styles.hero}>
      <div className={styles.bgImage}>
        <img
          src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2000"
          alt=""
          className={styles.bgImg}
        />
        <div className={styles.bgOverlay} />
      </div>

      <div className={styles.content}>
        <span className={`${styles.eyebrow} trust-tag type-meta`}>100% Halal &middot; Made Fresh Daily</span>
        <h1 className={styles.title}>
          <span>THE MENU</span>
        </h1>
        <div className={styles.sub}>
          <p className={styles.subLine}>Smash Burgers.</p>
          <p className={styles.subLine}>100% Halal.</p>
          <p className={styles.subLine}>Made Fresh Daily.</p>
        </div>
      </div>
    </div>
  );
}
