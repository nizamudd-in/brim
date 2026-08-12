"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { getWhatsAppNumber } from "@/lib/whatsapp";
import shared from "./shared.module.css";
import styles from "./WhatsAppCTA.module.css";

const WHATSAPP_MESSAGE = encodeURIComponent("Hi BRIM, I'm interested in becoming a franchisee.");
const WHATSAPP_HREF = `https://wa.me/${getWhatsAppNumber()}?text=${WHATSAPP_MESSAGE}`;

export default function WhatsAppCTA() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(`.${shared.reveal}`, { opacity: 1, y: 0 });
        return;
      }
      gsap.utils.toArray<HTMLElement>(`.${shared.reveal}`, root).forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", delay: i * 0.06, scrollTrigger: { trigger: root, start: "top 85%" } }
        );
      });

      // A single entrance pulse — not a looping animation.
      gsap.fromTo(
        `.${styles.cta}`,
        { scale: 1 },
        { scale: 1.04, duration: 0.35, ease: "power2.out", yoyo: true, repeat: 1, scrollTrigger: { trigger: root, start: "top 80%" } }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={`${shared.section} ${styles.section}`}>
      <span className={`${shared.eyebrow} trust-tag type-meta ${shared.reveal}`}>Talk Directly</span>
      <h2 className={`${shared.sectionTitle} ${shared.reveal}`}>Prefer to talk directly?</h2>

      <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={`${styles.cta} ${shared.reveal}`} data-cursor-hover>
        <span className={styles.icon} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 3.5a8.5 8.5 0 0 0-7.35 12.77L3.5 20.5l4.36-1.13A8.5 8.5 0 1 0 12 3.5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M8.7 8.4c.2-.45.4-.46.6-.47h.5c.16 0 .38-.06.6.46.22.53.75 1.83.82 1.96.07.14.11.3.02.48-.09.18-.14.3-.28.46-.14.16-.29.36-.42.48-.14.14-.28.28-.12.55.16.28.72 1.19 1.55 1.93 1.06.95 1.96 1.24 2.24 1.38.28.14.44.12.6-.07.16-.19.7-.81.88-1.09.18-.28.36-.23.6-.14.25.09 1.58.75 1.85.88.27.14.45.2.52.32.07.12.07.68-.16 1.34-.23.66-1.33 1.26-1.85 1.34-.47.07-1.06.1-1.72-.11a15.6 15.6 0 0 1-1.56-.58c-2.75-1.19-4.55-3.95-4.69-4.13-.14-.18-1.12-1.49-1.12-2.84 0-1.35.71-2.01.96-2.29Z"
              fill="currentColor"
            />
          </svg>
        </span>
        <span className={styles.ctaText}>Chat with BRIM on WhatsApp</span>
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      </a>
    </section>
  );
}
