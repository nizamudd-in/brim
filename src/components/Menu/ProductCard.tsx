"use client";

import React from "react";
import MagneticButton from "@/components/common/MagneticButton";
import { formatPrice, type Product } from "@/lib/products";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
  hidden?: boolean;
}

export default function ProductCard({ product, hidden = false }: ProductCardProps) {
  return (
    <article className={`${styles.card} ${hidden ? styles.cardHidden : ""}`} data-reveal>
      <div className={styles.imageWrapper}>
        <img src={product.image} alt="" className={styles.image} loading="lazy" />
        {product.halal && <span className={`${styles.halalBadge} trust-tag type-meta`}>Halal</span>}
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.description}>{product.description}</p>

        <div className={styles.meta}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <span className={styles.calories}>{product.calories} cal</span>
        </div>

        <MagneticButton className={styles.addButton} ariaLabel={`Add ${product.name}`} strength={0.5}>
          Add
        </MagneticButton>
      </div>
    </article>
  );
}
