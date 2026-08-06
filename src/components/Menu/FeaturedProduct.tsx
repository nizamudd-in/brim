"use client";

import React from "react";
import Image from "next/image";
import MagneticButton from "@/components/common/MagneticButton";
import FavouriteButton from "./FavouriteButton";
import { formatPrice, displayTags, type Product } from "@/lib/products";
import styles from "./FeaturedProduct.module.css";

interface FeaturedProductProps {
  product: Product;
  hidden?: boolean;
  priority?: boolean;
}

export default function FeaturedProduct({ product, hidden = false, priority = false }: FeaturedProductProps) {
  const tags = displayTags(product.tags);

  return (
    <div
      className={`${styles.featured} ${hidden ? styles.featuredHidden : ""}`}
      data-reveal-featured
      data-product-id={product.id}
    >
      {/* Photography panel */}
      <div className={styles.imageWrapper} data-reveal-image>
        <div className={styles.imageInner}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 900px) 90vw, 55vw"
            className={styles.image}
            priority={priority}
          />
        </div>

        {product.halal && (
          <span className={styles.halalBadge}>
            <span className={styles.halalDot} />
            Halal
          </span>
        )}

        <FavouriteButton label={product.name} className={styles.favButton} />

        <MagneticButton
          className={styles.addButton}
          ariaLabel={`Add ${product.name}`}
          strength={0.4}
        >
          <span className={styles.addIcon} aria-hidden="true">+</span>
        </MagneticButton>
      </div>

      {/* Info panel */}
      <div className={styles.body}>
        <span className={styles.featuredLabel}>Featured</span>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.description}>{product.description}</p>

        {tags.length > 0 && (
          <ul className={styles.tagList}>
            {tags.map((tag) => (
              <li key={tag} className={styles.tag}>{tag}</li>
            ))}
          </ul>
        )}

        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <span className={styles.calories}>{product.calories} kcal</span>
        </div>
      </div>
    </div>
  );
}
