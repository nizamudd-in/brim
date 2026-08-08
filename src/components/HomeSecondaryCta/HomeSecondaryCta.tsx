"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./HomeSecondaryCta.module.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * A slim link row directly under the hero — kept as its own component
 * rather than folded into HeroVideo so the hero's own entrance timeline
 * and markup stay untouched.
 */
export default function HomeSecondaryCta() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        `.${styles.link}`,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: root, start: "top 95%" },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className={styles.row}>
      <Link href="/menu" className={`${styles.link} link-underline`} data-cursor-hover>
        View Menu
      </Link>
      <span className={styles.divider} aria-hidden="true" />
      <Link href="/locations" className={`${styles.link} link-underline`} data-cursor-hover>
        Find a Store
      </Link>
    </div>
  );
}
