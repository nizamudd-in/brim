"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Navbar.module.css";
import MagneticButton from "@/components/common/MagneticButton";

const LINKS = [
  { label: "Menu", target: "section-menu" },
  { label: "Halal", target: "section-halal" },
  { label: "Locations", target: "section-locations" },
  { label: "Franchise", target: "section-franchise" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 72,
        end: 99999,
        toggleClass: { targets: nav, className: styles.compact },
      });
    });

    return () => ctx.revert();
  }, []);

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav ref={navRef} className={styles.nav}>
      <button
        className={styles.wordmark}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="BRIM Burgers — back to top"
        data-cursor-hover
      >
        <img src="/images/brim-logo.png" alt="BRIM" className={styles.wordmarkImage} />
      </button>

      <ul className={styles.links}>
        {LINKS.map((link) => (
          <li key={link.target}>
            <button
              className={`${styles.link} link-underline`}
              onClick={() => scrollToId(link.target)}
              data-cursor-hover
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>

      <MagneticButton
        className={styles.cta}
        onClick={() => scrollToId("section-franchise")}
        ariaLabel="Own a BRIM franchise"
      >
        Own a BRIM
      </MagneticButton>
    </nav>
  );
}
