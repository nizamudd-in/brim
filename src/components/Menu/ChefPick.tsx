"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import MagneticButton from "@/components/common/MagneticButton";
import { PRODUCTS, formatPrice } from "@/lib/products";
import styles from "./ChefPick.module.css";

gsap.registerPlugin(ScrollTrigger);

const product = PRODUCTS.find((p) => p.id === "brim-maniac") ?? PRODUCTS[0];

export default function ChefPick() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        `.${styles.image}`,
        { opacity: 0, scale: 1.12, filter: "blur(20px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 82%" },
        }
      );

      gsap.fromTo(
        `.${styles.reveal}`,
        { opacity: 0, y: 26, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.85,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: root, start: "top 78%" },
        }
      );

      gsap.to(`.${styles.image}`, {
        yPercent: -6,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.8 },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.chefPick}>
      <div className={styles.inner}>
        <div className={styles.imageCol}>
          <div className={styles.imageWrapper}>
            <div className={styles.imageInner}>
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 900px) 90vw, 50vw"
                className={styles.image}
              />
            </div>
          </div>
        </div>

        <div className={styles.contentCol}>
          <span className={`${styles.eyebrow} ${styles.reveal}`}>
            <span className={styles.eyebrowLine} />
            Chef&rsquo;s Pick
          </span>

          <h2 className={`${styles.name} ${styles.reveal}`}>{product.name}</h2>

          <p className={`${styles.note} ${styles.reveal}`}>
            &ldquo;This one&rsquo;s non-negotiable. Double-stacked, extra sauce, no shortcuts —
            it&rsquo;s the one I&rsquo;d order myself.&rdquo;
          </p>

          <div className={`${styles.meta} ${styles.reveal}`}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            <span className={styles.metaDivider} aria-hidden="true" />
            <span className={styles.calories}>{product.calories} kcal</span>
            {product.halal && (
              <>
                <span className={styles.metaDivider} aria-hidden="true" />
                <span className={styles.halalBadge}>
                  <span className={styles.halalDot} />
                  100% Halal
                </span>
              </>
            )}
          </div>

          <MagneticButton
            className={`${styles.addButton} ${styles.reveal}`}
            ariaLabel={`Order ${product.name}`}
            strength={0.45}
          >
            Order Now
            <span className={styles.addButtonArrow} aria-hidden="true">&rarr;</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
