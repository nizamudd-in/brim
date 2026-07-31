"use client";

import React from "react";
import styles from "./Marquee.module.css";

interface MarqueeProps {
  items: React.ReactNode[];
  durationSeconds?: number;
  className?: string;
  itemClassName?: string;
}

/** CSS-driven infinite marquee — no JS animation loop, cheap at any width. */
export default function Marquee({ items, durationSeconds = 28, className, itemClassName }: MarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div className={`${styles.marquee} ${className ?? ""}`}>
      <div className={styles.track} style={{ animationDuration: `${durationSeconds}s` }}>
        {doubled.map((item, idx) => (
          <div key={idx} className={`${styles.item} ${itemClassName ?? ""}`}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
