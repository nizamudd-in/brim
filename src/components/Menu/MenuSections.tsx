"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORIES } from "@/data/categories";
import { productsByCategory } from "@/lib/products";
import ProductCard from "./ProductCard";
import styles from "./MenuSections.module.css";

interface MenuSectionsProps {
  activeFilters: Set<string>;
  onActiveCategoryChange: (slug: string) => void;
}

export default function MenuSections({ activeFilters, onActiveCategoryChange }: MenuSectionsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track which category section is in view to drive the sticky nav's
  // active pill — independent of the filter/reveal animation below.
  useEffect(() => {
    const sections = CATEGORIES.map((c) => document.getElementById(`menu-${c.slug}`)).filter(
      (el): el is HTMLElement => !!el
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const slug = entry.target.id.replace("menu-", "");
            onActiveCategoryChange(slug);
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onActiveCategoryChange]);

  // Staggered reveal for product cards as they scroll into view.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-reveal]", container);
      ScrollTrigger.batch(cards, {
        start: "top 88%",
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.08 }),
        once: true,
      });
    }, container);

    return () => ctx.revert();
  }, []);

  // Hiding/revealing cards via `display:none` changes document flow, which
  // can leave ScrollTrigger's cached positions stale for anything below —
  // a cheap refresh keeps the reveal trigger points honest after a toggle.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [activeFilters]);

  const matchesFilters = (tags: string[]) =>
    activeFilters.size === 0 || [...activeFilters].every((f) => tags.includes(f));

  return (
    <div ref={containerRef} className={styles.sections}>
      {CATEGORIES.map((cat) => {
        const products = productsByCategory(cat.slug);
        const hasVisible = products.some((p) => matchesFilters(p.tags));

        return (
          <section key={cat.slug} id={`menu-${cat.slug}`} className={styles.section}>
            <h2 className={`${styles.heading} type-heading`}>{cat.label}</h2>

            <div className={styles.grid}>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} hidden={!matchesFilters(product.tags)} />
              ))}
            </div>

            {!hasVisible && <p className={styles.empty}>No items match the selected filters.</p>}
          </section>
        );
      })}
    </div>
  );
}
