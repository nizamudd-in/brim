"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FAQ_ITEMS } from "@/lib/franchise/content";
import shared from "./shared.module.css";
import styles from "./FAQSection.module.css";

export default function FAQSection() {
  const rootRef = useRef<HTMLElement>(null);
  const answerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set([`.${shared.reveal}`], { opacity: 1, y: 0 });
        return;
      }
      gsap.utils.toArray<HTMLElement>(`.${shared.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    answerRefs.current.forEach((el, i) => {
      if (!el) return;
      const isOpen = i === openIndex;
      if (prefersReduced) {
        el.style.height = isOpen ? "auto" : "0px";
        el.style.opacity = isOpen ? "1" : "0";
        return;
      }
      gsap.to(el, {
        height: isOpen ? "auto" : 0,
        opacity: isOpen ? 1 : 0,
        duration: isOpen ? 0.45 : 0.35,
        ease: isOpen ? "power3.out" : "power3.inOut",
      });
    });
  }, [openIndex]);

  return (
    <section ref={rootRef} className={shared.section}>
      <div className={styles.layout}>
        <div className={styles.side}>
          <span className={`${shared.eyebrow} trust-tag type-meta ${shared.reveal}`}>Questions?</span>
          <h2 className={`${shared.sectionTitle} ${shared.reveal}`}>Still deciding?</h2>
        </div>

        <div className={styles.list}>
          {FAQ_ITEMS.map((item, i) => (
            <div key={item.q} className={`${styles.item} ${shared.reveal}`}>
              <button
                type="button"
                className={styles.question}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
                data-cursor-hover
              >
                {item.q}
                <span className={`${styles.icon} ${openIndex === i ? styles.iconOpen : ""}`} aria-hidden="true">
                  +
                </span>
              </button>
              <div
                ref={(el) => {
                  answerRefs.current[i] = el;
                }}
                className={styles.answerWrap}
              >
                <p className={styles.answer}>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
