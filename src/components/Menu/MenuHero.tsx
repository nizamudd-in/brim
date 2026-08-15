"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORIES } from "@/data/categories";
import styles from "./MenuHero.module.css";

gsap.registerPlugin(ScrollTrigger);

const QUICK_LINKS = ["burgers", "hot-dogs", "shakes", "desserts", "drinks"];
const quickCategories = QUICK_LINKS.map((slug) => CATEGORIES.find((c) => c.slug === slug)).filter(
  (c): c is (typeof CATEGORIES)[number] => Boolean(c)
);

export default function MenuHero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Video: scale + blur reveal
      tl.fromTo(
        `.${styles.bgVideo}`,
        { scale: 1.18, opacity: 0, filter: "blur(24px)" },
        { scale: 1, opacity: 1, filter: "blur(0px)", duration: 1.8 }
      );

      // 2. Ghost background title — a barely-there echo, not a second
      // headline, so this only ever animates up to its CSS resting
      // opacity (0.03), never to fully opaque.
      tl.fromTo(
        `.${styles.ghostTitle}`,
        { opacity: 0, x: 40 },
        { opacity: 0.03, x: 0, duration: 1.4 },
        "-=1.4"
      );

      // 3. Eyebrow
      tl.fromTo(
        `.${styles.eyebrow}`,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        "-=0.9"
      );

      // 4. Word-by-word clip reveal for "THE MENU"
      tl.fromTo(
        `.${styles.wordClip} span`,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.12, ease: "expo.out" },
        "-=0.6"
      );

      // 5. Sub lines stagger
      tl.fromTo(
        `.${styles.subLine}`,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.12 },
        "-=0.6"
      );

      // 6. Divider line sweep
      tl.fromTo(
        `.${styles.dividerLine}`,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.1, ease: "expo.out", transformOrigin: "left" },
        "-=0.5"
      );

      // 6b. Floating category chips stagger in
      tl.fromTo(
        `.${styles.chip}`,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: "power2.out" },
        "-=0.4"
      );

      // 7. Scroll indicator fade in
      tl.fromTo(
        `.${styles.scrollIndicator}`,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.3"
      );

      // 8. Parallax: video drifts slightly on scroll
      gsap.to(`.${styles.bgVideo}`, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      // 9. Ghost title slow parallax (opposite direction)
      gsap.to(`.${styles.ghostTitle}`, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      // 10. Content floats slightly as user scrolls
      gsap.to(`.${styles.content}`, {
        yPercent: -12,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "40% top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} id="menu-hero" className={styles.hero}>
      {/* Background video */}
      <div className={styles.bgWrap}>
        <video
          className={styles.bgVideo}
          poster="/videos/hero-loop-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/videos/hero-loop.webm" type="video/webm" />
          <source src="/videos/hero-loop.mp4" type="video/mp4" />
        </video>
        <div className={styles.bgOverlay} />
      </div>

      {/* Ghost "THE MENU" behind everything */}
      <div className={styles.ghostTitle} aria-hidden="true">THE MENU</div>

      {/* Main content */}
      <div className={styles.content}>
        <span className={`${styles.eyebrow} type-meta`}>
          <span className={styles.eyebrowDot} />
          100% Halal &nbsp;·&nbsp; Made Fresh Daily &nbsp;·&nbsp; Smashed Different
        </span>

        <h1 className={styles.title}>
          <span className={styles.wordClip}>
            <span>THE</span>
          </span>
          {" "}
          <span className={styles.wordClip}>
            <span>MENU</span>
          </span>
        </h1>

        <div className={styles.dividerLine} />

        <div className={styles.sub}>
          <p className={styles.subLine}>Smash Burgers.</p>
          <p className={styles.subLine}>100% Halal.</p>
          <p className={styles.subLine}>Made Fresh Daily.</p>
        </div>

        <nav className={styles.chips} aria-label="Jump to category">
          {quickCategories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              className={styles.chip}
              data-cursor-hover
              onClick={() =>
                document.getElementById(`menu-${cat.slug}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
            >
              {cat.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Scroll down indicator */}
      <div className={styles.scrollIndicator}>
        <span className={styles.scrollLabel}>Scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </div>
  );
}
