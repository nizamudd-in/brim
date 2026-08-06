"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Image from "next/image";
import MagneticButton from "@/components/common/MagneticButton";
import { PRODUCTS } from "@/lib/products";
import styles from "./PromoBanner.module.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

const hero = PRODUCTS.find((p) => p.id === "bbq-rasher") ?? PRODUCTS[0];
const floatProduct = PRODUCTS.find((p) => p.id === "curly-fries") ?? PRODUCTS[1] ?? PRODUCTS[0];

export default function PromoBanner() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // Heading: mask reveal, word by word
      const heading = root.querySelector<HTMLElement>(`.${styles.heading}`);
      if (heading) {
        const split = new SplitText(heading, { type: "words", wordsClass: "split-word" });
        gsap.set(split.words, { display: "inline-block" });
        gsap.fromTo(
          split.words,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.05,
            scrollTrigger: { trigger: root, start: "top 75%" },
          }
        );
      }

      gsap.fromTo(
        `.${styles.heroImage}`,
        { opacity: 0, scale: 1.12, filter: "blur(20px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 78%" },
        }
      );

      gsap.fromTo(
        `.${styles.floatImage}`,
        { opacity: 0, scale: 0.7, rotate: 12 },
        {
          opacity: 1,
          scale: 1,
          rotate: -6,
          duration: 0.9,
          ease: "back.out(1.7)",
          scrollTrigger: { trigger: root, start: "top 72%" },
        }
      );

      gsap.fromTo(
        `.${styles.badge}`,
        { opacity: 0, scale: 0.6, rotate: 14 },
        {
          opacity: 1,
          scale: 1,
          rotate: -8,
          duration: 0.8,
          ease: "back.out(1.8)",
          scrollTrigger: { trigger: root, start: "top 74%" },
        }
      );

      gsap.fromTo(
        `.${styles.reveal}`,
        { opacity: 0, y: 22, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: root, start: "top 78%" },
        }
      );

      // Parallax on the hero photo + slow independent drift on the
      // floating item, plus the diagonal stripe band sweeping slightly.
      gsap.to(`.${styles.heroImage}`, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.8 },
      });

      gsap.to(`.${styles.floatImage}`, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1.1 },
      });

      gsap.to(`.${styles.stripes}`, {
        xPercent: -6,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.promo}>
      <div className={styles.stripes} aria-hidden="true" />

      <div className={styles.smoke} aria-hidden="true">
        <span className={styles.smokeBlob} />
        <span className={`${styles.smokeBlob} ${styles.smokeBlobB}`} />
      </div>

      <div className={styles.inner}>
        <div className={styles.content}>
          <span className={`${styles.eyebrow} ${styles.reveal}`}>
            <span className={styles.eyebrowDot} />
            Limited Time
          </span>
          <h2 className={styles.heading}>
            Double Smash
            <br />
            Combo
          </h2>
          <p className={`${styles.copy} ${styles.reveal}`}>
            Two flame-charred smash patties, doubled cheese, one unmissable price — for a
            limited run only.
          </p>
          <MagneticButton
            className={`${styles.cta} ${styles.reveal}`}
            ariaLabel="Claim the Double Smash Combo offer"
            strength={0.45}
            onClick={() =>
              document.getElementById("menu-burgers")?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
          >
            Claim Offer
            <span className={styles.ctaArrow} aria-hidden="true">&rarr;</span>
          </MagneticButton>
        </div>

        <div className={styles.imageCol}>
          <div className={styles.heroImageWrapper}>
            <div className={styles.heroImage}>
              <Image
                src={hero.image}
                alt={hero.name}
                fill
                sizes="(max-width: 900px) 80vw, 42vw"
                className={styles.image}
              />
            </div>
          </div>

          {/* Outer element: one-time GSAP entrance (opacity/scale/rotate).
              Inner element: perpetual CSS keyframe bob. Kept on separate
              elements so the two never fight over the transform property. */}
          <div className={styles.floatImage} aria-hidden="true">
            <div className={styles.floatImageInner}>
              <Image
                src={floatProduct.image}
                alt=""
                fill
                sizes="180px"
                className={styles.image}
              />
            </div>
          </div>

          <div className={styles.badge}>
            <span className={styles.badgeValue}>20%</span>
            <span className={styles.badgeLabel}>Off</span>
          </div>
        </div>
      </div>
    </section>
  );
}
