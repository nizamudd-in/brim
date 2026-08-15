"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Navbar.module.css";
import MagneticButton from "@/components/common/MagneticButton";
import { useGSAPScroll } from "@/components/common/GSAPProvider";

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
  const { lenisRef } = useGSAPScroll();
  const [menuOpen, setMenuOpen] = useState(false);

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

  // Mobile menu: close on route change, and lock page scroll (via Lenis,
  // same mechanism the rest of the site uses) while open.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (menuOpen) {
      lenis?.stop();
      document.documentElement.classList.add("lenis-stopped");
    } else {
      lenis?.start();
      document.documentElement.classList.remove("lenis-stopped");
    }
    return () => {
      lenis?.start();
      document.documentElement.classList.remove("lenis-stopped");
    };
  }, [menuOpen, lenisRef]);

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

      <button
        type="button"
        className={`${styles.menuToggle} ${menuOpen ? styles.menuToggleOpen : ""}`}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-nav-panel"
        onClick={() => setMenuOpen((o) => !o)}
      >
        <span className={styles.menuToggleBar} />
        <span className={styles.menuToggleBar} />
        <span className={styles.menuToggleBar} />
      </button>

      <div
        id="mobile-nav-panel"
        className={`${styles.mobilePanel} ${menuOpen ? styles.mobilePanelOpen : ""}`}
        aria-hidden={!menuOpen}
      >
        <ul className={styles.mobileLinks}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`${styles.mobileLink} ${pathname === link.href ? styles.mobileLinkActive : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <a href="/franchise" className={styles.mobileCta} onClick={() => setMenuOpen(false)}>
          Become a Franchisee
        </a>
      </div>

      <button
        type="button"
        className={`${styles.mobileBackdrop} ${menuOpen ? styles.mobileBackdropOpen : ""}`}
        aria-hidden="true"
        tabIndex={-1}
        onClick={() => setMenuOpen(false)}
      />
    </nav>
  );
}
