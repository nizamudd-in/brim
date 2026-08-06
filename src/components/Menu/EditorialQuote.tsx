"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./EditorialQuote.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function EditorialQuote() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        `.${styles.reveal}`,
        { opacity: 0, y: 22, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: root, start: "top 78%" },
        }
      );

      gsap.to(`.${styles.bgWord}`, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.9 },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.quote}>
      <span className={styles.bgWord} aria-hidden="true">
        FRESH
      </span>
      <div className={styles.inner}>
        <p className={`${styles.line} ${styles.reveal}`}>
          &ldquo;Every patty smashed to order on a screaming-hot flat-top — that&rsquo;s the
          whole secret. No shortcuts, no heat lamps, no compromise.&rdquo;
        </p>
        <span className={`${styles.attribution} ${styles.reveal}`}>— The BRIM Kitchen</span>
      </div>
    </section>
  );
}
