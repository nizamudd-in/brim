"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Navbar.module.css";
import MagneticButton from "@/components/common/MagneticButton";

const LINKS = [
  { label: "Menu", href: "/menu" },
  { label: "Story", href: "/story" },
  { label: "Halal", href: "/halal" },
  { label: "Restaurant Locator", href: "/locations" },
  { label: "Franchising", href: "/franchise" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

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

  const handleLogoClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <nav ref={navRef} className={styles.nav}>
      <Link
        href="/"
        className={styles.wordmark}
        onClick={handleLogoClick}
        aria-label="BRIM Burgers — back to top"
        data-cursor-hover
      >
        <img src="/images/brim-logo.png" alt="BRIM" className={styles.wordmarkImage} />
      </Link>

      <ul className={styles.links}>
        {LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={`${styles.link} link-underline`} data-cursor-hover>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <MagneticButton className={styles.cta} as="a" href="/franchise" ariaLabel="Become a BRIM franchisee">
        Become a Franchisee
      </MagneticButton>
    </nav>
  );
}
