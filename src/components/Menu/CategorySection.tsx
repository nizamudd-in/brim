"use client";

import React from "react";
import type { Category } from "@/data/categories";
import type { Product } from "@/lib/products";
import ProductCard from "./ProductCard";
import FeaturedProduct from "./FeaturedProduct";
import styles from "./CategorySection.module.css";

interface CategorySectionProps {
  category: Category;
  products: Product[];
  activeFilters: Set<string>;
  searchQuery?: string;
  first?: boolean;
  /** Visual index used for the ghost section number */
  index?: number;
}

export default function CategorySection({
  category,
  products,
  activeFilters,
  searchQuery = "",
  first = false,
  index = 0,
}: CategorySectionProps) {
  const featured = products.find((p) => p.featured) ?? products[0];
  const rest = featured ? products.filter((p) => p.id !== featured.id) : products;

  const query = searchQuery.trim().toLowerCase();

  const matches = (product: Product) => {
    const tagsOk =
      activeFilters.size === 0 || [...activeFilters].every((f) => product.tags.includes(f));
    const searchOk =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);
    return tagsOk && searchOk;
  };

  const hasVisible = products.some((p) => matches(p));
  const featuredHidden = featured ? !matches(featured) : true;

  const sectionNumber = String(index + 1).padStart(2, "0");
  const itemCount = products.length;

  return (
    <section id={`menu-${category.slug}`} className={styles.section}>
      <div className={styles.sweep} data-sweep aria-hidden="true" />
      <div className={styles.sectionInner}>
        <span className={styles.sectionNumber} aria-hidden="true">{sectionNumber}</span>

        <div className={styles.container}>
          <div className={styles.header}>
            <div className={styles.headerText}>
              <h2 className={`${styles.title} type-heading`} data-split-title>
                {category.label}
              </h2>
              <p className={styles.blurb} data-reveal>
                {category.blurb}
              </p>
            </div>
            <span className={styles.itemCount} data-reveal>
              {itemCount} {itemCount === 1 ? "Item" : "Items"}
            </span>
          </div>

          <div className={styles.grid}>
            {featured && (
              <div className={styles.featuredCell}>
                <FeaturedProduct product={featured} hidden={featuredHidden} priority={first} />
              </div>
            )}

            {rest.map((p) => (
              <ProductCard key={p.id} product={p} hidden={!matches(p)} />
            ))}
          </div>

          {!hasVisible && <p className={styles.empty}>No items match your search or filters.</p>}
        </div>
      </div>
    </section>
  );
}
