"use client";

import React, { useState } from "react";
import styles from "./FavouriteButton.module.css";

interface FavouriteButtonProps {
  label: string;
  className?: string;
}

export default function FavouriteButton({ label, className = "" }: FavouriteButtonProps) {
  const [active, setActive] = useState(false);

  return (
    <button
      type="button"
      className={`${styles.fav} ${active ? styles.favActive : ""} ${className}`}
      aria-label={active ? `Remove ${label} from favourites` : `Add ${label} to favourites`}
      aria-pressed={active}
      onClick={(e) => {
        e.stopPropagation();
        setActive((v) => !v);
      }}
      data-cursor-hover
    >
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.heart}>
        <path
          d="M12 20.2c-.24 0-.48-.07-.68-.22C6.9 16.6 3.5 13.6 3.5 9.9 3.5 7.2 5.6 5 8.3 5c1.5 0 2.9.7 3.7 1.9C12.8 5.7 14.2 5 15.7 5c2.7 0 4.8 2.2 4.8 4.9 0 3.7-3.4 6.7-7.82 10.09-.2.15-.44.21-.68.21Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
