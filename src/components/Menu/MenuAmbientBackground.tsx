"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./MenuAmbientBackground.module.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Purely decorative backdrop for the Menu page — floating glow/stripe
 * panels sitting behind the hero, category nav and product cards. Mounted
 * once as the first child of MenuPage's root, `position: fixed` (see the
 * CSS module for why: page-relative percentages left the shapes stranded
 * near page-top/page-bottom on this long, 11-category page). Every piece
 * here is `aria-hidden` and non-interactive; DOM shape never changes after
 * mount (no conditional render branches), so responsiveness is handled
 * entirely by CSS (`display: none` on smaller viewports) rather than by
 * mounting/unmounting elements — the lesson from this project's earlier
 * GSAP+conditional-render removeChild bugs.
 *
 * Each floating shape is split across two elements so its three motion
 * sources never fight over the same transform: the OUTER ref only ever
 * receives scroll-scrub (`y`) and mouse-parallax (`x`) — two independent
 * properties GSAP composes cleanly on one target — while the INNER child
 * carries its own perpetual idle float (drift/scale/rotation, sine-eased,
 * yoyo, 24–36s) as a completely separate element. This mirrors the
 * outer/inner split already used for HeroFloatImage, PromoBanner's
 * floatImage, etc. elsewhere in this codebase.
 */
export default function MenuAmbientBackground() {
  const rootRef = useRef<HTMLDivElement>(null);
  const glowARef = useRef<HTMLDivElement>(null);
  const glowBRef = useRef<HTMLDivElement>(null);
  const stripe1Ref = useRef<HTMLDivElement>(null);
  const stripe2Ref = useRef<HTMLDivElement>(null);
  const glowAInnerRef = useRef<HTMLDivElement>(null);
  const glowBInnerRef = useRef<HTMLDivElement>(null);
  const stripe1InnerRef = useRef<HTMLDivElement>(null);
  const stripe2InnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // ---- Perpetual ambient float (inner elements) ----------------
      // Long, sine-eased, yoyo loops — "floating atmospheric light",
      // never a bounce. Each layer gets its own duration/character so
      // none of them ever sync up into a single visible pulse.

      // Layer: vertical drift + slow scale/opacity "breathing" — the
      // warm glow that sits behind the featured product. Amplitude is
      // deliberately larger than a first pass would suggest — at this
      // opacity/blur, a small swing reads as static, so "noticeable"
      // requires more distance, not more speed.
      gsap.to(glowAInnerRef.current, {
        y: 42,
        scale: 1.18,
        opacity: 0.95,
        duration: 26,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      // Layer: slow diagonal drift, furthest/dimmest layer.
      gsap.to(glowBInnerRef.current, {
        x: -40,
        y: -32,
        scale: 1.12,
        duration: 32,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      // Layer: horizontal drift on the nearer stripe panel.
      gsap.to(stripe1InnerRef.current, {
        x: 36,
        duration: 24,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
      });

      // Layer: very slow rotation, a few degrees either way.
      gsap.to(stripe2InnerRef.current, {
        rotation: 11,
        duration: 36,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      // ---- Scroll parallax (outer elements, `y` only) ---------------
      // Trigger is document.body, not `root` — `root` is now
      // `position: fixed` (viewport-sized), so using it as its own
      // ScrollTrigger trigger would give a start/end range of only one
      // viewport tall instead of the page's full scroll distance.
      const scrollBody = document.body;
      gsap.to(glowARef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: { trigger: scrollBody, start: "top top", end: "bottom bottom", scrub: 2 },
      });
      gsap.to(glowBRef.current, {
        yPercent: -15,
        ease: "none",
        scrollTrigger: { trigger: scrollBody, start: "top top", end: "bottom bottom", scrub: 2.6 },
      });
      gsap.to(stripe1Ref.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: scrollBody, start: "top top", end: "bottom bottom", scrub: 2.2 },
      });
      gsap.to(stripe2Ref.current, {
        yPercent: -9,
        ease: "none",
        scrollTrigger: { trigger: scrollBody, start: "top top", end: "bottom bottom", scrub: 3 },
      });

      // ---- Mouse parallax (outer elements, `x` only — desktop,       --
      // ---- fine-pointer only, checked once at mount) -----------------
      const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (isDesktop) {
        // Depth-graded caps: far/dim layers barely move, the nearer
        // stripe layer moves the most — matched to the brief's
        // "far 2–5px / middle 5–10px / foreground 10–15px" guidance.
        const setGlowAX = gsap.quickTo(glowARef.current, "x", { duration: 1.6, ease: "power2.out" });
        const setGlowBX = gsap.quickTo(glowBRef.current, "x", { duration: 1.9, ease: "power2.out" });
        const setStripe1X = gsap.quickTo(stripe1Ref.current, "x", { duration: 1.3, ease: "power2.out" });
        const setStripe2X = gsap.quickTo(stripe2Ref.current, "x", { duration: 2.1, ease: "power2.out" });

        const handleMove = (e: MouseEvent) => {
          const rel = e.clientX / window.innerWidth - 0.5; // -0.5..0.5
          setGlowAX(rel * 16);
          setGlowBX(rel * -12);
          setStripe1X(rel * 34);
          setStripe2X(rel * -10);
        };

        window.addEventListener("mousemove", handleMove);
        return () => window.removeEventListener("mousemove", handleMove);
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className={styles.ambient} aria-hidden="true">
      <div className={styles.wash} />

      <div ref={glowARef} className={styles.glowA}>
        <div ref={glowAInnerRef} className={styles.glowAInner} />
      </div>
      <div ref={glowBRef} className={styles.glowB}>
        <div ref={glowBInnerRef} className={styles.glowBInner} />
      </div>

      <div ref={stripe1Ref} className={styles.stripe1}>
        <div ref={stripe1InnerRef} className={styles.stripe1Inner} />
      </div>
      <div ref={stripe2Ref} className={styles.stripe2}>
        <div ref={stripe2InnerRef} className={styles.stripe2Inner} />
      </div>
    </div>
  );
}
