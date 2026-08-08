"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FILTER_TAGS, type Category } from "@/data/categories";
import { PRODUCTS } from "@/lib/products";
import styles from "./CategoryNav.module.css";

interface CategoryNavProps {
  categories: Category[];
  activeCategory: string;
  activeFilters: Set<string>;
  searchQuery: string;
  onSelectCategory: (slug: string) => void;
  onToggleFilter: (slug: string) => void;
  onSearchChange: (query: string) => void;
}

export default function CategoryNav({
  categories,
  activeCategory,
  activeFilters,
  searchQuery,
  onSelectCategory,
  onToggleFilter,
  onSearchChange,
}: CategoryNavProps) {
  const railRef = useRef<HTMLUListElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const [reachedFinale, setReachedFinale] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Overall page scroll progress, written straight to the DOM (no state)
  // so it can't trigger a re-render on every scroll tick.
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    let ticking = false;
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${progress})`;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Scroll active pill into view in the horizontal rail
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const activeEl = rail.querySelector<HTMLElement>(`[data-slug="${activeCategory}"]`);
    activeEl?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [activeCategory]);

  // Sync sticky top with the main nav height, and publish the combined
  // navbar + category-bar height as --menu-nav-offset on the page root so
  // product sections can reserve exactly that much space (see .section's
  // scroll-margin-top) instead of guessing a fixed value that drifts
  // whenever either bar's real height changes (compact navbar, filter
  // row opening, breakpoint changes, etc).
  useEffect(() => {
    const navEl = document.querySelector("nav");
    const sticky = stickyRef.current;
    const root = sticky?.closest("main");
    if (!navEl || !sticky || !root) return;

    const sync = () => {
      const navH = navEl.getBoundingClientRect().height;
      const stickyH = sticky.getBoundingClientRect().height;
      sticky.style.setProperty("--nav-h", `${navH}px`);
      (root as HTMLElement).style.setProperty("--menu-nav-offset", `${navH + stickyH}px`);
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(navEl);
    observer.observe(sticky);
    return () => observer.disconnect();
  }, []);

  // Show bar once hero scrolls out of view
  useEffect(() => {
    const hero = document.getElementById("menu-hero");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { rootMargin: "0px 0px -85% 0px" }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // Hide the bar again once the closing CTA/footer comes into view — a
  // "jump to category" rail has no business sitting over the page's
  // ending.
  useEffect(() => {
    const finale = document.getElementById("menu-finale");
    if (!finale) return;
    const observer = new IntersectionObserver(([entry]) => setReachedFinale(entry.isIntersecting), {
      rootMargin: "0px",
    });
    observer.observe(finale);
    return () => observer.disconnect();
  }, []);

  // Slide indicator underline to the active pill
  useEffect(() => {
    const rail = railRef.current;
    const indicator = indicatorRef.current;
    if (!rail || !indicator) return;

    const activeEl = rail.querySelector<HTMLElement>(`[data-slug="${activeCategory}"]`);
    if (!activeEl) return;

    const railRect = rail.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();
    const scrollLeft = rail.scrollLeft;

    const targetLeft = activeRect.left - railRect.left + scrollLeft;
    const targetWidth = activeRect.width;

    gsap.to(indicator, {
      x: targetLeft,
      width: targetWidth,
      duration: 0.45,
      ease: "power3.out",
    });
  }, [activeCategory, pastHero]);

  const handleSurpriseMe = () => {
    const pick = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
    const card = document.querySelector<HTMLElement>(`[data-product-id="${pick.id}"]`);
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.remove("surpriseHighlight");
    // Force a reflow so re-adding the class restarts the animation even
    // if the same card gets picked twice in a row.
    void card.offsetWidth;
    card.classList.add("surpriseHighlight");
    card.addEventListener(
      "animationend",
      () => card.classList.remove("surpriseHighlight"),
      { once: true }
    );
  };

  return (
    <div
      ref={stickyRef}
      className={`${styles.sticky} ${pastHero && !reachedFinale ? styles.stickyVisible : ""}`}
    >
      {/* Overall page scroll progress */}
      <div className={styles.progress} aria-hidden="true">
        <div ref={progressRef} className={styles.progressFill} />
      </div>

      {/* Category rail */}
      <div className={styles.railWrap}>
        <ul ref={railRef} className={`${styles.rail} no-scrollbar`}>
          {categories.map((cat) => (
            <li key={cat.slug}>
              <button
                data-slug={cat.slug}
                className={`${styles.pill} ${activeCategory === cat.slug ? styles.pillActive : ""}`}
                onClick={() => onSelectCategory(cat.slug)}
                aria-current={activeCategory === cat.slug}
                data-cursor-hover
              >
                {cat.label}
              </button>
            </li>
          ))}
        </ul>
        {/* Sliding underline indicator */}
        <span ref={indicatorRef} className={styles.indicator} aria-hidden="true" />
      </div>

      {/* Filter row */}
      <div className={styles.filterBar}>
        <div className={`${styles.searchWrap} ${searchOpen || searchQuery ? styles.searchWrapOpen : ""}`}>
          <button
            type="button"
            className={styles.searchToggle}
            onClick={() => setSearchOpen((o) => !o)}
            aria-label={searchOpen ? "Close search" : "Search the menu"}
            data-cursor-hover
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.searchIcon}>
              <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M20 20L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search the menu…"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search the menu"
          />
          {searchQuery && (
            <button
              type="button"
              className={styles.searchClear}
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              data-cursor-hover
            >
              ×
            </button>
          )}
        </div>

        <button
          className={`${styles.filterToggle} ${filtersOpen ? styles.filterToggleActive : ""}`}
          onClick={() => setFiltersOpen((o) => !o)}
          data-cursor-hover
        >
          <span>Filter</span>
          <span className={styles.filterToggleIcon}>{filtersOpen ? "−" : "+"}</span>
          {activeFilters.size > 0 && (
            <span className={styles.filterBadge}>{activeFilters.size}</span>
          )}
        </button>

        <button
          type="button"
          className={styles.surpriseButton}
          onClick={handleSurpriseMe}
          data-cursor-hover
        >
          <span className={styles.surpriseIcon} aria-hidden="true">✦</span>
          Surprise Me
        </button>

        <ul className={`${styles.filterRail} no-scrollbar ${filtersOpen ? styles.filterRailOpen : ""}`}>
          {FILTER_TAGS.map((tag) => (
            <li key={tag.slug}>
              <button
                className={`${styles.filterPill} ${activeFilters.has(tag.slug) ? styles.filterPillActive : ""}`}
                onClick={() => onToggleFilter(tag.slug)}
                aria-pressed={activeFilters.has(tag.slug)}
                data-cursor-hover
              >
                {tag.label}
              </button>
            </li>
          ))}

          {activeFilters.size > 0 && (
            <li>
              <button
                className={styles.clearFilters}
                onClick={() => {
                  [...activeFilters].forEach((f) => onToggleFilter(f));
                }}
                data-cursor-hover
              >
                Clear all
              </button>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
