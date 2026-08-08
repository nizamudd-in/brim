"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./CookieConsent.module.css";

const STORAGE_KEY = "brim-cookie-consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  // Reading localStorage only inside the effect (not during render) keeps
  // the initial server/client markup identical — both render nothing until
  // this runs post-mount, so there's no hydration mismatch here.
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) return;
    const id = window.setTimeout(() => setVisible(true), 900);
    return () => window.clearTimeout(id);
  }, []);

  const accept = () => {
    window.localStorage.setItem(STORAGE_KEY, "accepted");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className={styles.banner} role="dialog" aria-label="Cookie consent">
      <p className={styles.text}>
        We use cookies to keep BRIM running smoothly and to understand how you use the site. See our{" "}
        <Link href="/cookies" className={styles.link}>
          Cookie Policy
        </Link>
        .
      </p>
      <div className={styles.actions}>
        <Link href="/cookies" className={styles.secondaryLink}>
          Learn More
        </Link>
        <button type="button" className={styles.acceptButton} onClick={accept} data-cursor-hover>
          Accept
        </button>
      </div>
    </div>
  );
}
