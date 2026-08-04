"use client";

import React, { useEffect, useRef, useState } from "react";
import { FILTER_TAGS, type Category } from "@/data/categories";
import styles from "./CategoryNav.module.css";

interface CategoryNavProps {
  categories: Category[];
  activeCategory: string;
  activeFilters: Set<string>;
  onSelectCategory: (slug: string) => void;
  onToggleFilter: (slug: string) => void;
}

export default function CategoryNav({
  categories,
  activeCategory,
  activeFilters,
  onSelectCategory,
  onToggleFilter,
}: CategoryNavProps) {
  const railRef = useRef<HTMLUListElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [pastHero, setPastHero] = useState(false);

  // Keep the active category pill scrolled into view within the
  // horizontally-scrollable rail as the user scrolls the page.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const activeEl = rail.querySelector<HTMLElement>(`[data-slug="${activeCategory}"]`);
    activeEl?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [activeCategory]);

  // The main site nav is `position: fixed` and its height changes between
  // its default and "compact" (scrolled) states, so a hardcoded sticky
  // offset would either overlap it or leave a gap. Measure it directly.
  useEffect(() => {
    const navEl = document.querySelector("nav");
    const sticky = stickyRef.current;
    if (!navEl || !sticky) return;

    const sync = () => sticky.style.setProperty("--nav-h", `${navEl.getBoundingClientRect().height}px`);
    sync();

    const observer = new ResizeObserver(sync);
    observer.observe(navEl);
    return () => observer.disconnect();
  }, []);

  // `position: sticky` doesn't work here: the shared globals.css sets
  // `overflow-x: hidden` on <html>/<body> (needed elsewhere on the site to
  // stop full-bleed sections from causing horizontal scroll), and per the
  // CSS overflow spec that implicitly computes overflow-y to `auto` too —
  // which turns <body> into its own scroll container and breaks sticky
  // positioning for any descendant in Chromium. Can't change that global
  // rule from here, so this bar is `position: fixed` instead and uses an
  // IntersectionObserver on the hero to fade in only once the hero has
  // scrolled out of view — same visual result without relying on sticky.
  useEffect(() => {
    const hero = document.getElementById("menu-hero");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
      rootMargin: "0px 0px -85% 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={stickyRef} className={`${styles.sticky} ${pastHero ? styles.stickyVisible : ""}`}>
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

      <ul className={`${styles.filterRail} no-scrollbar`}>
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
      </ul>
    </div>
  );
}
