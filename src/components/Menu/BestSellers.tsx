"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductCard from "./ProductCard";
import { PRODUCTS } from "@/lib/products";
import styles from "./BestSellers.module.css";

gsap.registerPlugin(ScrollTrigger);

const BEST_SELLERS = PRODUCTS.filter((p) => p.tags.includes("popular"));

export default function BestSellers() {
  const rootRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  // Reveal: horizontal stagger-in as the showcase scrolls into view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // Target the ProductCard's own [data-reveal] root, not the .item
      // wrapper — ProductCard ships with its own independent CSS resting
      // opacity:0, which a parent's opacity animating to 1 does nothing to
      // clear, so the wrapper alone would leave the cards invisible.
      gsap.fromTo(
        "[data-reveal]",
        { opacity: 0, x: 36, filter: "blur(10px)" },
        {
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.08,
          clearProps: "transform",
          scrollTrigger: { trigger: root, start: "top 88%" },
        }
      );

      gsap.fromTo(
        `.${styles.reveal}`,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "expo.out",
          scrollTrigger: { trigger: root, start: "top 90%" },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  // Active card: whichever item is most centred in the scroll viewport
  // gets a subtle scale-up, so the showcase reads as a real carousel
  // rather than a flat scrolling strip.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const items = Array.from(viewport.querySelectorAll<HTMLElement>(`.${styles.item}`));
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(styles.itemActive, entry.isIntersecting);
        });
      },
      { root: viewport, threshold: 0.65 }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  if (BEST_SELLERS.length === 0) return null;

  return (
    <section ref={rootRef} className={styles.bestSellers}>
      <div className={`${styles.header} ${styles.reveal}`}>
        <span className={styles.eyebrow}>Fan Favourites</span>
        <h2 className={styles.heading}>Best Sellers</h2>
      </div>

      <div ref={viewportRef} className={`${styles.viewport} no-scrollbar`}>
        <div className={styles.track}>
          {BEST_SELLERS.map((p) => (
            <div className={styles.item} key={p.id}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
