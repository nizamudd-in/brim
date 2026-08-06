"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CATEGORIES } from "@/data/categories";
import { productsByCategory } from "@/lib/products";
import CategorySection from "./CategorySection";
import BestSellers from "./BestSellers";
import ChefPick from "./ChefPick";
import PromoBanner from "./PromoBanner";
import EditorialQuote from "./EditorialQuote";
import styles from "./MenuSections.module.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface MenuSectionsProps {
  activeFilters: Set<string>;
  searchQuery: string;
  onActiveCategoryChange: (slug: string) => void;
}

export default function MenuSections({ activeFilters, searchQuery, onActiveCategoryChange }: MenuSectionsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  /* ---------------------------------------------------------------- */
  /* IntersectionObserver: track which category is in viewport        */
  /* ---------------------------------------------------------------- */
  useEffect(() => {
    const sections = CATEGORIES.map((c) =>
      document.getElementById(`menu-${c.slug}`)
    ).filter((el): el is HTMLElement => !!el);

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
      { rootMargin: "-30% 0px -58% 0px", threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onActiveCategoryChange]);

  /* ---------------------------------------------------------------- */
  /* GSAP ScrollTrigger animations — one consistent recipe per         */
  /* category section, rather than a different treatment per layout    */
  /* (there's only one layout now: header + featured-plus-grid).       */
  /* ---------------------------------------------------------------- */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const splits: InstanceType<typeof SplitText>[] = [];

    const ctx = gsap.context(() => {
      /* ── 1. SplitText word reveal for every category heading ── */
      gsap.utils.toArray<HTMLElement>("[data-split-title]", container).forEach((el) => {
        const split = new SplitText(el, { type: "words", wordsClass: "split-word" });
        splits.push(split);

        // The heading's CSS resting state hides it via opacity/blur; once
        // split, visibility is driven by the individual word spans, so the
        // parent must be forced visible or every word renders behind it.
        gsap.set(el, { opacity: 1, y: 0, filter: "blur(0px)" });
        gsap.set(split.words, { display: "inline-block" });

        gsap.fromTo(
          split.words,
          { yPercent: 100, opacity: 0, filter: "blur(6px)" },
          {
            yPercent: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.85,
            ease: "expo.out",
            stagger: 0.04,
            scrollTrigger: { trigger: el, start: "top 88%" },
          }
        );
      });

      /* ── 2. Staggered blur-fade-up for each section's [data-reveal]
             elements (subtitle, item count, product cards) — cards and
             copy cascade in together as the section enters. ── */
      gsap.utils.toArray<HTMLElement>("[id^='menu-']", container).forEach((section) => {
        const revealEls = gsap.utils.toArray<HTMLElement>("[data-reveal]", section);
        if (!revealEls.length) return;

        ScrollTrigger.batch(revealEls, {
          start: "top 90%",
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.8,
              ease: "expo.out",
              stagger: 0.06,
            }),
          once: true,
        });
      });

      /* ── 3. Featured card: scale-in, distinct from the grid cards ── */
      gsap.utils.toArray<HTMLElement>("[data-reveal-featured]", container).forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, scale: 0.96, y: 24, filter: "blur(10px)" },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.95,
            ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 88%" },
          }
        );
      });

      /* ── 4. Featured image: scale-blur reveal + slow parallax drift ── */
      gsap.utils.toArray<HTMLElement>("[data-reveal-image]", container).forEach((img) => {
        gsap.fromTo(
          img,
          { opacity: 0, scale: 1.1, filter: "blur(18px)" },
          {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: { trigger: img, start: "top 88%" },
          }
        );

        gsap.to(img, {
          yPercent: -4,
          ease: "none",
          scrollTrigger: {
            trigger: img,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      });

      /* ── 5. Section border-top sweep — a thin mask-reveal line that   */
      /*     expands left to right as each section enters. ── */
      gsap.utils.toArray<HTMLElement>("[id^='menu-']", container).forEach((section) => {
        const sweep = document.createElement("div");
        sweep.style.cssText = `
          position:absolute;top:-1px;left:0;width:100%;height:1px;
          background:rgba(255,107,0,0.4);transform:scaleX(0);
          transform-origin:left;z-index:5;pointer-events:none;
        `;
        (section as HTMLElement).style.position = "relative";
        section.prepend(sweep);

        gsap.to(sweep, {
          scaleX: 1,
          duration: 1.3,
          ease: "expo.out",
          scrollTrigger: { trigger: section, start: "top 94%" },
        });
      });

      /* ── 6. Ghost section numbers: subtle upward drift on scroll ── */
      gsap.utils.toArray<HTMLElement>("[class*='sectionNumber']", container).forEach((num) => {
        gsap.from(num, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: num.closest("section") || num,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.1,
          },
        });
      });
    }, container);

    return () => {
      ctx.revert();
      splits.forEach((split) => split.revert());
    };
  }, []);

  /* ---------------------------------------------------------------- */
  /* Refresh ScrollTrigger when filters change (layout shift)          */
  /* ---------------------------------------------------------------- */
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [activeFilters, searchQuery]);

  return (
    <div ref={containerRef} className={styles.sections}>
      <div className={styles.smoke} aria-hidden="true">
        <span className={`${styles.smokeBlob} ${styles.smokeA}`} />
        <span className={`${styles.smokeBlob} ${styles.smokeB}`} />
        <span className={`${styles.smokeBlob} ${styles.smokeC}`} />
      </div>
      <div className={`grain-overlay ${styles.grain}`} aria-hidden="true" />

      <BestSellers />

      {CATEGORIES.map((cat, i) => (
        <React.Fragment key={cat.slug}>
          <CategorySection
            category={cat}
            products={productsByCategory(cat.slug)}
            activeFilters={activeFilters}
            searchQuery={searchQuery}
            first={i === 0}
            index={i}
          />
          {/* Editorial breaks — a chef moment right after the flagship
              category, a promo roughly mid-scroll, and a quiet quote beat
              before the last run of categories. All three are standalone
              (not part of the category cycle), so they're spliced in by
              index rather than modelled as data. */}
          {i === 0 && <ChefPick />}
          {i === 5 && <PromoBanner />}
          {i === 8 && <EditorialQuote />}
        </React.Fragment>
      ))}
    </div>
  );
}
