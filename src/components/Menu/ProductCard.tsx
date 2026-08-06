"use client";

import React from "react";
import Image from "next/image";
import MagneticButton from "@/components/common/MagneticButton";
import FavouriteButton from "./FavouriteButton";
import { formatPrice, displayTags, type Product } from "@/lib/products";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
  hidden?: boolean;
  priority?: boolean;
}

export default function ProductCard({ product, hidden = false, priority = false }: ProductCardProps) {
  const tags = displayTags(product.tags);

  return (
    <article
      className={`${styles.card} ${hidden ? styles.cardHidden : ""}`}
      data-reveal
      data-product-id={product.id}
    >
      {/* Image panel */}
      <div className={styles.imageWrapper}>
        <div className={styles.imageInner}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 380px"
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

        {/* Floating circular add button, poking out of the image's
            bottom-right corner into the body below. */}
        <MagneticButton
          className={styles.addButton}
          ariaLabel={`Add ${product.name}`}
          strength={0.4}
        >
          <span className={styles.addIcon} aria-hidden="true">+</span>
        </MagneticButton>
      </div>

      {/* Card body */}
      <div className={styles.body}>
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
    </article>
  );
}
