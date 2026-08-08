"use client";

import React, { useCallback, useState } from "react";
import MenuHero from "./MenuHero";
import MenuAmbientBackground from "./MenuAmbientBackground";
import CategoryNav from "./CategoryNav";
import MenuSections from "./MenuSections";
import MenuFinale from "./MenuFinale";
import { CATEGORIES } from "@/data/categories";
import styles from "./MenuPage.module.css";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>(CATEGORIES[0].slug);
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");

  const toggleFilter = useCallback((slug: string) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }, []);

  const scrollToCategory = useCallback((slug: string) => {
    document.getElementById(`menu-${slug}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <main className={styles.page}>
      <MenuAmbientBackground />
      <MenuHero />
      <CategoryNav
        categories={CATEGORIES}
        activeCategory={activeCategory}
        activeFilters={activeFilters}
        searchQuery={searchQuery}
        onSelectCategory={scrollToCategory}
        onToggleFilter={toggleFilter}
        onSearchChange={setSearchQuery}
      />
      <MenuSections
        activeFilters={activeFilters}
        searchQuery={searchQuery}
        onActiveCategoryChange={setActiveCategory}
      />
      <MenuFinale />
    </main>
  );
}
