"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DURATION, EASE } from "@/lib/motion";
import styles from "./Footer.module.css";

gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  { label: "Menu", href: "/menu" },
  { label: "Halal", href: "/halal" },
  { label: "Restaurant Locator", href: "/locations" },
  { label: "Franchising", href: "/franchise" },
];

const SOCIALS = [
  {
    label: "Instagram",
    icon: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="17" cy="7" r="1" fill="currentColor" />
      </>
    ),
  },
  {
    label: "TikTok",
    icon: (
      <path
        d="M14 3.5c.4 2.1 1.9 3.6 4 3.9v2.7c-1.5 0-2.9-.5-4-1.3v6.1a5.1 5.1 0 1 1-4.4-5.1v2.7a2.4 2.4 0 1 0 1.8 2.4V3.5H14Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: "Facebook",
    icon: (
      <path
        d="M14.5 8.5h2V5.8h-2.2c-2 0-3.3 1.3-3.3 3.4v1.8H9v2.7h2v6.8h2.7v-6.8h2.2l.4-2.7h-2.6V9.4c0-.6.3-.9.8-.9Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    ),
  },
];

export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(`.${styles.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: DURATION.reveal,
            ease: EASE.out,
            scrollTrigger: { trigger: el, start: "top 92%" },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={rootRef} className={styles.footer}>
      <div className={styles.main}>
        <div className={`${styles.brandCol} ${styles.reveal}`}>
          <span className={styles.wordmark}>BRIM</span>
          <p className={styles.tagline}>
            Flame-charred halal smash burgers, built without compromise — and a growing UK
            franchise.
          </p>
          <span className="trust-tag type-meta">Halal Certified</span>

          <div className={styles.socialRow}>
            {SOCIALS.map((s) => (
              <button
                key={s.label}
                type="button"
                className={styles.socialButton}
                aria-label={s.label}
                data-cursor-hover
              >
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.socialIcon}>
                  {s.icon}
                </svg>
              </button>
            ))}
          </div>
        </div>

        <div className={`${styles.col} ${styles.reveal}`}>
          <h3 className={styles.colTitle}>Quick Links</h3>
          <ul className={styles.linkList}>
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={`${styles.link} link-underline`} data-cursor-hover>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${styles.col} ${styles.reveal}`}>
          <h3 className={styles.colTitle}>Contact</h3>
          <p className={styles.text}>
            <a href="mailto:info@brimburgers.com" className="link-underline" data-cursor-hover>
              info@brimburgers.com
            </a>
          </p>
          <p className={styles.text}>
            <a href="tel:+442034429794" className="link-underline" data-cursor-hover>
              0203 442 9794
            </a>
          </p>
          <p className={styles.address}>
            1c Amberside, Wood Lane
            <br />
            Hemel Hempstead, Hertfordshire
            <br />
            HP2 4TP
          </p>
        </div>

        <div className={`${styles.col} ${styles.reveal}`}>
          <h3 className={styles.colTitle}>Legal</h3>
          <ul className={styles.linkList}>
            <li>
              <Link href="/privacy" className={`${styles.link} link-underline`} data-cursor-hover>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/cookies" className={`${styles.link} link-underline`} data-cursor-hover>
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <span className={styles.copy}>&copy; {new Date().getFullYear()} BRIM Burgers. All rights reserved.</span>
      </div>
    </footer>
  );
}
