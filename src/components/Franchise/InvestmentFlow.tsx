"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  INVESTMENT_STAGES,
  INVESTMENT_INTRO,
  FRANCHISE_FEE,
  STORE_FORMATS,
  COST_DISCLAIMER,
  DESIGN_FITOUT_CATEGORIES,
  SUPPORT_ITEMS,
  BUILD_SUPPORT_INTRO,
} from "@/lib/franchise/content";
import shared from "./shared.module.css";
import styles from "./InvestmentFlow.module.css";

gsap.registerPlugin(ScrollTrigger);

type CardIcon = "store" | "cost" | "design" | "space" | "support";

const CARD_ICON_COMMON = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function CardIconGlyph({ icon }: { icon: CardIcon }) {
  switch (icon) {
    case "store":
      return (
        <svg {...CARD_ICON_COMMON}>
          <path d="M4 10l1-5h14l1 5" />
          <path d="M4 10a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0" />
          <path d="M5 10v9h14v-9" />
          <path d="M10 19v-5h4v5" />
        </svg>
      );
    case "cost":
      return (
        <svg {...CARD_ICON_COMMON}>
          <circle cx="12" cy="12" r="8.25" />
          <path d="M9.4 9.3c0-1.1 1.1-1.9 2.6-1.9s2.6.8 2.6 1.7c0 2.2-5.2 1.3-5.2 3.6 0 1 1.2 1.8 2.6 1.8s2.6-.7 2.6-1.7" />
          <path d="M12 5.8v1.3M12 16.9v1.3" />
        </svg>
      );
    case "design":
      return (
        <svg {...CARD_ICON_COMMON}>
          <path d="M14.5 5.5 18.5 9.5 8 20 4 20.5 4.5 16.5 14.5 5.5Z" />
          <path d="M12.5 7.5 16.5 11.5" />
        </svg>
      );
    case "space":
      return (
        <svg {...CARD_ICON_COMMON}>
          <path d="M9 4H4v5" />
          <path d="M20 9V4h-5" />
          <path d="M4 15v5h5" />
          <path d="M15 20h5v-5" />
        </svg>
      );
    case "support":
      return (
        <svg {...CARD_ICON_COMMON}>
          <path d="M4.5 13a7.5 7.5 0 0 1 15 0" />
          <rect x="3.5" y="13" width="4" height="6" rx="1.4" />
          <rect x="16.5" y="13" width="4" height="6" rx="1.4" />
          <path d="M19.5 19v0.8a2.7 2.7 0 0 1-2.7 2.7h-2.6" />
        </svg>
      );
    default:
      return null;
  }
}

type NodeIcon = "location" | "design" | "training" | "sales" | "support";

const SUPPORT_ICON: Record<string, NodeIcon> = {
  location: "location",
  design: "design",
  training: "training",
  sales: "sales",
  ongoing: "support",
};

function NodeIconGlyph({ icon }: { icon: NodeIcon }) {
  switch (icon) {
    case "location":
      return (
        <svg {...CARD_ICON_COMMON}>
          <path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z" />
          <circle cx="12" cy="9.5" r="2.4" />
        </svg>
      );
    case "design":
      return <CardIconGlyph icon="design" />;
    case "training":
      return (
        <svg {...CARD_ICON_COMMON}>
          <path d="M2.5 8.5 12 4l9.5 4.5L12 13 2.5 8.5z" />
          <path d="M6 10.6v4.2c0 1.4 2.7 2.7 6 2.7s6-1.3 6-2.7v-4.2" />
          <path d="M21.5 8.5v5" />
        </svg>
      );
    case "sales":
      return (
        <svg {...CARD_ICON_COMMON}>
          <path d="M4 20V10M10 20V4M16 20v-7M4 20h16" />
        </svg>
      );
    case "support":
      return <CardIconGlyph icon="support" />;
    default:
      return null;
  }
}

interface CardRow {
  label: string;
  value?: string;
  sub?: string;
}

interface InfoCardData {
  number: string;
  title: string;
  icon: CardIcon;
  rows: CardRow[];
  footnote?: string;
  /** "tags": category-name-only rows (no value/sub) render as a compact
   * pill list instead of label/value columns — reads better for a bare
   * list of category names. */
  variant?: "list" | "tags";
}

const INFO_CARDS: InfoCardData[] = [
  {
    number: "01",
    title: "Store Format",
    icon: "store",
    rows: STORE_FORMATS.map((f) => ({ label: f.name, value: f.size, sub: `From ${f.estimatedCost}` })),
  },
  {
    number: "02",
    title: "Estimated Cost",
    icon: "cost",
    rows: STORE_FORMATS.map((f) => ({ label: f.name, value: f.estimatedCost })),
    footnote: COST_DISCLAIMER,
  },
  {
    number: "03",
    title: "Design & Fit-Out",
    icon: "design",
    rows: DESIGN_FITOUT_CATEGORIES.map((label) => ({ label })),
    variant: "tags",
  },
  {
    number: "04",
    title: "Space Required",
    icon: "space",
    rows: STORE_FORMATS.map((f) => ({ label: f.name, value: f.size })),
  },
  {
    number: "05",
    title: "Ongoing Support",
    icon: "support",
    rows: SUPPORT_ITEMS.map((s) => ({ label: s.title, sub: s.description })),
  },
];

/**
 * Investment allocation dashboard: a left-hand vertical flow of the six
 * funding stages, five right-hand info cards drawn from the same verified
 * STORE_FORMATS/COST_DISCLAIMER data used on the Store Formats section
 * (never re-derived or estimated), and a supporting "Whilst We Build" hub
 * below reusing the same five SUPPORT_ITEMS. No pinning anywhere — every
 * reveal is a plain scroll-triggered fade/slide or a short scrub-linked
 * line draw, matching this page's established animation pattern.
 */
export default function InvestmentFlow() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const line = root.querySelector<HTMLElement>(`.${styles.line}`);
      const stages = gsap.utils.toArray<HTMLElement>(`.${styles.stage}`, root);
      const cards = gsap.utils.toArray<HTMLElement>(`.${styles.card}`, root);
      const hubNodes = gsap.utils.toArray<HTMLElement>(`.${styles.node}`, root);
      const hubNodeInners = gsap.utils.toArray<HTMLElement>(`.${styles.nodeInner}`, root);
      const hubWireLines = gsap.utils.toArray<HTMLElement>(`.${styles.wireLine}`, root);

      if (prefersReduced) {
        gsap.set(
          [`.${shared.reveal}`, ...stages, ...cards, ...hubNodeInners, ...hubWireLines, `.${styles.hubCore}`],
          { opacity: 1, y: 0, scale: 1, scaleY: 1 }
        );
        if (line) gsap.set(line, { scaleY: 1 });
        stages.forEach((s) => s.classList.add(styles.stageActive));
        hubNodes.forEach((n) => n.classList.add(styles.nodeActive));
        return;
      }

      gsap.utils.toArray<HTMLElement>(`.${shared.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }
        );
      });

      stages.forEach((stage) => {
        gsap.fromTo(
          stage,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", scrollTrigger: { trigger: stage, start: "top 85%" } }
        );
      });

      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: `.${styles.track}`,
              start: "top 65%",
              end: "bottom 80%",
              scrub: 1,
              onUpdate: (self) => {
                const count = stages.length || 1;
                stages.forEach((stage, i) => {
                  stage.classList.toggle(styles.stageActive, self.progress >= i / count);
                });
              },
            },
          }
        );
      }

      ScrollTrigger.batch(cards, {
        start: "top 90%",
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.1 }),
        once: true,
      });

      // Support hub: wires draw outward from the centre, nodes light up
      // right behind them, all in one short burst once the hub scrolls
      // into view — not scroll-scrubbed, so it never holds up scrolling.
      const hubTl = gsap.timeline({ scrollTrigger: { trigger: `.${styles.hub}`, start: "top 82%" } });
      hubTl
        .fromTo(`.${styles.hubCore}`, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.8)" })
        .fromTo(hubWireLines, { scaleY: 0 }, { scaleY: 1, duration: 0.4, ease: "power2.out", stagger: 0.07 }, "-=0.2")
        .fromTo(
          hubNodeInners,
          { opacity: 0, scale: 0.6 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.35,
            ease: "back.out(2)",
            stagger: 0.07,
            onStart: function () {
              hubNodes.forEach((n, i) => {
                gsap.delayedCall(i * 0.07, () => n.classList.add(styles.nodeActive));
              });
            },
          },
          "-=0.35"
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.section}>
      <span className={`${shared.eyebrow} trust-tag type-meta ${shared.reveal}`}>Investment</span>
      <h2 className={`${styles.heading} ${shared.reveal}`}>
        Where does your
        <br />
        <span className={styles.headingAccent}>investment go?</span>
      </h2>
      <p className={`${styles.lead} ${shared.reveal}`}>{INVESTMENT_INTRO}</p>

      <div className={styles.dashboard}>
        <div className={styles.track}>
          <div className={styles.line} aria-hidden="true" />
          {INVESTMENT_STAGES.map((stage) => (
            <div key={stage.step} className={styles.stage}>
              <span className={styles.dot} aria-hidden="true" />
              <div className={styles.stageCard}>
                <span className={styles.stepNumber}>{stage.step}</span>
                <span className={styles.stepLabel}>{stage.label}</span>
                {stage.step === "01" && <span className={styles.stepValue}>{FRANCHISE_FEE}</span>}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cards}>
          {INFO_CARDS.map((card) => (
            <article key={card.number} className={styles.card}>
              <span className={styles.cardNumber}>{card.number}</span>
              <span className={styles.cardIcon} aria-hidden="true">
                <CardIconGlyph icon={card.icon} />
              </span>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                {card.variant === "tags" ? (
                  <ul className={styles.cardTagList}>
                    {card.rows.map((row) => (
                      <li key={row.label} className={styles.cardTag}>
                        {row.label}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className={styles.cardRows}>
                    {card.rows.map((row) => (
                      <li key={row.label} className={styles.cardRow}>
                        <span className={styles.cardRowLabel}>{row.label}</span>
                        {row.value && <span className={styles.cardRowValue}>{row.value}</span>}
                        {row.sub && <span className={styles.cardRowSub}>{row.sub}</span>}
                      </li>
                    ))}
                  </ul>
                )}
                {card.footnote && <p className={styles.cardFootnote}>{card.footnote}</p>}
              </div>
              <span className={styles.cardArrow} aria-hidden="true">
                &rarr;
              </span>
            </article>
          ))}
        </div>
      </div>

      <div className={styles.buildSupport}>
        <h3 className={`${styles.buildHeading} ${shared.reveal}`}>
          Whilst we build,
          <br />
          <span className={styles.headingAccent}>we&rsquo;re with you.</span>
        </h3>
        <p className={`${styles.lead} ${shared.reveal}`}>{BUILD_SUPPORT_INTRO}</p>

        <div className={styles.hub}>
          <span className={styles.hubCore}>
            <span className={styles.hubMark}>BRIM</span>
          </span>
          {SUPPORT_ITEMS.map((item, i) => {
            // 0deg = straight up, increasing clockwise — the .node and its
            // .wire use the same angle so a node always lands at the far
            // end of its own wire. Rendered as siblings (not nested) so
            // both position relative to the hub's own centre, not to each
            // other.
            //
            // Each outer element (.wire / .node) carries the static
            // rotate/translate positioning transform and is never touched
            // by GSAP; a plain inner element (.wireLine / .nodeInner) with
            // no pre-existing transform is what GSAP animates (scaleY /
            // opacity+scale). Keeping those separate avoids GSAP's
            // transform system recomposing — and potentially discarding —
            // the compound rotate() translate() rotate() chain used here.
            const angle = (360 / SUPPORT_ITEMS.length) * i;
            const style = { "--node-angle": `${angle}deg` } as React.CSSProperties;
            return (
              <span key={`wire-${item.id}`} className={styles.wire} style={style} aria-hidden="true">
                <span className={styles.wireLine} />
              </span>
            );
          })}
          {SUPPORT_ITEMS.map((item, i) => {
            const angle = (360 / SUPPORT_ITEMS.length) * i;
            const style = { "--node-angle": `${angle}deg` } as React.CSSProperties;
            return (
              <div key={item.id} className={styles.node} style={style}>
                <div className={styles.nodeInner}>
                  <span className={styles.nodeDot} aria-hidden="true">
                    <NodeIconGlyph icon={SUPPORT_ICON[item.id]} />
                  </span>
                  <div className={styles.nodeLabel}>
                    <span className={styles.nodeTitle}>{item.title}</span>
                    <span className={styles.nodeDesc}>{item.description}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
