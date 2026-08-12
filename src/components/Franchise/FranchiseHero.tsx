"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import MagneticButton from "@/components/common/MagneticButton";
import styles from "./FranchiseHero.module.css";

/**
 * Shows the business, not just the burger — a full-bleed shot of a real
 * BRIM storefront rather than the product cutout used elsewhere on the
 * site, per the brief's "what am I actually buying" framing for this page.
 */
export default function FranchiseHero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanupFns: Array<() => void> = [];

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(
          [`.${styles.eyebrow}`, `.${styles.title}`, `.${styles.lead}`, `.${styles.ctaRow}`, `.${styles.scrollHint}`],
          { opacity: 1, y: 0 }
        );
        gsap.set(`.${styles.image}`, { opacity: 1, scale: 1 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(`.${styles.image}`, { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 1.4 })
        .fromTo(`.${styles.eyebrow}`, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.9")
        .fromTo(`.${styles.title} span`, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.06 }, "-=0.35")
        .fromTo(`.${styles.lead}`, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.5")
        .fromTo(`.${styles.ctaRow}`, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.35")
        .fromTo(`.${styles.scrollHint}`, { opacity: 0 }, { opacity: 0.6, duration: 0.6 }, "-=0.2");

      // Slow scroll-tied drift on the backdrop image + stripes — restrained,
      // matches the parallax language already established on this page.
      gsap.to(`.${styles.image}`, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.8 },
      });
      gsap.to(`.${styles.stripes}`, {
        yPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 1.2 },
      });

      if (isDesktopPointer) {
        const image = root.querySelector<HTMLElement>(`.${styles.image}`);
        const stripes = root.querySelector<HTMLElement>(`.${styles.stripes}`);
        if (image && stripes) {
          const setImgX = gsap.quickTo(image, "x", { duration: 0.9, ease: "power3.out" });
          const setImgY = gsap.quickTo(image, "y", { duration: 0.9, ease: "power3.out" });
          const setStripeX = gsap.quickTo(stripes, "x", { duration: 1.1, ease: "power3.out" });

          const handleMove = (e: MouseEvent) => {
            const rect = root.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / rect.width - 0.5;
            const relY = (e.clientY - rect.top) / rect.height - 0.5;
            setImgX(relX * 14);
            setImgY(relY * 10);
            setStripeX(relX * 6);
          };
          const handleLeave = () => {
            setImgX(0);
            setImgY(0);
            setStripeX(0);
          };
          root.addEventListener("mousemove", handleMove);
          root.addEventListener("mouseleave", handleLeave);
          cleanupFns.push(() => {
            root.removeEventListener("mousemove", handleMove);
            root.removeEventListener("mouseleave", handleLeave);
          });
        }
      }
    }, root);

    return () => {
      ctx.revert();
      cleanupFns.forEach((fn) => fn());
    };
  }, []);

  return (
    <section ref={rootRef} id="hero" className={styles.hero}>
      <div className={styles.stripes} aria-hidden="true" />
      <img src="/images/franchise/brim-storefront-night.jpg" alt="A BRIM storefront lit at night" className={styles.image} />
      <div className={styles.scrim} aria-hidden="true" />

      <div className={styles.content}>
        <span className={`${styles.eyebrow} trust-tag type-meta`}>Franchising Opportunity</span>
        <h1 className={styles.title}>
          <span>Own the Next BRIM</span>
        </h1>
        <p className={styles.lead}>
          Build a premium halal burger business with the BRIM brand, systems, support and experience.
        </p>
        <div className={styles.ctaRow}>
          <MagneticButton as="a" href="#opportunity" className={styles.ctaPrimary} strength={0.35}>
            Explore the Opportunity →
          </MagneticButton>
          <MagneticButton as="a" href="#enquire" className={styles.ctaSecondary} strength={0.35}>
            Start Your Application →
          </MagneticButton>
        </div>
      </div>

      <span className={styles.scrollHint}>Scroll to Explore ↓</span>
    </section>
  );
}
