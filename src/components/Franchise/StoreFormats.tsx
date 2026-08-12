"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { STORE_FORMATS, COST_DISCLAIMER } from "@/lib/franchise/content";
import shared from "./shared.module.css";
import styles from "./StoreFormats.module.css";

const SEGMENT_COLORS = [
  "#2e8f56", // Fit-Out — brand green, the dominant category
  "#e8c85a",
  "#8a9a5b",
  "#c96b4a",
  "#5b8a9a",
  "#9a7d5b",
  "#b0785b",
  "#d9a441",
  "#7a6a9a",
];

const GBP = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });

// Rounded to a fixed precision: Math.cos/Math.sin can differ in their last
// bit or two between the Node.js SSR pass and the browser's engine, which
// otherwise produces a full-precision `d` string that mismatches at
// hydration (a real, console-visible error) purely from that sub-pixel
// noise. Three decimal places is far finer than this chart ever renders,
// so nothing visible is lost.
function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: +(cx + r * Math.cos(rad)).toFixed(3), y: +(cy + r * Math.sin(rad)).toFixed(3) };
}

function arcPath(cx: number, cy: number, rOuter: number, rInner: number, startDeg: number, endDeg: number) {
  const large = endDeg - startDeg > 180 ? 1 : 0;
  const p1 = polarToCartesian(cx, cy, rOuter, endDeg);
  const p2 = polarToCartesian(cx, cy, rOuter, startDeg);
  const p3 = polarToCartesian(cx, cy, rInner, startDeg);
  const p4 = polarToCartesian(cx, cy, rInner, endDeg);
  return [
    `M ${p1.x} ${p1.y}`,
    `A ${rOuter} ${rOuter} 0 ${large} 0 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${rInner} ${rInner} 0 ${large} 1 ${p4.x} ${p4.y}`,
    "Z",
  ].join(" ");
}

/** Builds donut segments from a format's exact £ amounts — percentages are
 * derived from those amounts (amount / total), not read separately off the
 * chart, so the angles and the displayed figures can never disagree. */
function buildSegments(breakdown: { label: string; amount: number }[]) {
  const total = breakdown.reduce((sum, c) => sum + c.amount, 0);
  let cumulative = 0;
  return breakdown.map((cat, i) => {
    const percent = (cat.amount / total) * 100;
    const start = cumulative * 3.6;
    cumulative += percent;
    const end = cumulative * 3.6;
    return { ...cat, percent, start, end, color: SEGMENT_COLORS[i % SEGMENT_COLORS.length] };
  });
}

export default function StoreFormats() {
  const rootRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [sourceOpen, setSourceOpen] = useState(false);
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(`.${shared.reveal}`, { opacity: 1, y: 0 });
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

  // Animate the detail panel content when the selected format changes, and
  // clear any hovered segment left over from the previous format.
  useEffect(() => {
    setHovered(null);
    const el = detailRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    gsap.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" });
  }, [selected]);

  // Close the source-document modal on Escape.
  useEffect(() => {
    if (!sourceOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSourceOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sourceOpen]);

  const format = STORE_FORMATS[selected];
  const segments = useMemo(() => buildSegments(format.breakdown), [format]);
  const activeIndex = hovered ?? -1;

  return (
    <section ref={rootRef} className={shared.section}>
      <span className={`${shared.eyebrow} trust-tag type-meta ${shared.reveal}`}>Store Formats</span>
      <h2 className={`${shared.sectionTitle} ${shared.reveal}`}>Choose your BRIM format.</h2>
      <p className={`${shared.sectionLead} ${shared.reveal}`}>
        Different locations call for different store formats. Explore the available BRIM formats and their
        indicative estimated setup costs.
      </p>

      <div className={`${styles.cardRow} ${shared.reveal}`} role="tablist" aria-label="BRIM store formats">
        {STORE_FORMATS.map((f, i) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={selected === i}
            className={`${styles.card} ${selected === i ? styles.cardActive : ""}`}
            onClick={() => setSelected(i)}
            data-cursor-hover
          >
            <span className={styles.cardName}>{f.name}</span>
            <span className={styles.cardSize}>{f.size}</span>
            <span className={styles.cardFromLabel}>From</span>
            <span className={styles.cardCost}>{f.estimatedCost}</span>
            <span className={styles.cardCta}>Explore Format →</span>
          </button>
        ))}
      </div>

      <div ref={detailRef} className={styles.detail}>
        <div className={styles.detailHeading}>
          <h3 className={styles.detailName}>BRIM {format.name}</h3>
          <p className={styles.detailMeta}>
            {format.size} · From <strong>{format.estimatedCost}</strong>
          </p>
        </div>

        <div className={styles.breakdown}>
          <div className={styles.donutWrap}>
            <svg viewBox="0 0 220 220" className={styles.donut} role="img" aria-label="Estimated cost composition">
              {segments.map((seg, i) => (
                <path
                  key={seg.label}
                  d={arcPath(110, 110, 100, 62, seg.start, seg.end)}
                  fill={seg.color}
                  opacity={activeIndex === -1 || activeIndex === i ? 1 : 0.28}
                  className={styles.segment}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  tabIndex={0}
                  role="button"
                  aria-label={`${seg.label}, ${GBP.format(seg.amount)}, ${seg.percent.toFixed(1)}%`}
                />
              ))}
            </svg>
            <div className={styles.donutCenter}>
              {activeIndex !== -1 ? (
                <>
                  <span className={styles.donutCenterPct}>{GBP.format(segments[activeIndex].amount)}</span>
                  <span className={styles.donutCenterLabel}>{segments[activeIndex].label}</span>
                </>
              ) : (
                <>
                  <span className={styles.donutCenterPct}>{format.estimatedCost}</span>
                  <span className={styles.donutCenterLabel}>Estimated Cost</span>
                </>
              )}
            </div>
          </div>

          <div className={styles.legend}>
            <span className={styles.legendHeading}>Cost Breakdown</span>
            <ul className={styles.legendList}>
              {segments.map((seg, i) => (
                <li key={seg.label}>
                  <button
                    type="button"
                    className={`${styles.legendItem} ${activeIndex === i ? styles.legendItemActive : ""}`}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(i)}
                    onBlur={() => setHovered(null)}
                  >
                    <span className={styles.legendSwatch} style={{ background: seg.color }} aria-hidden="true" />
                    <span className={styles.legendLabel}>{seg.label}</span>
                    <span className={styles.legendPct}>{GBP.format(seg.amount)}</span>
                  </button>
                </li>
              ))}
            </ul>

            <button type="button" className={styles.sourceLink} onClick={() => setSourceOpen(true)} data-cursor-hover>
              View Cost Breakdown Document →
            </button>

            <p className={styles.disclaimerLabel}>Indicative Costs</p>
            <p className={styles.disclaimer}>{COST_DISCLAIMER}</p>
          </div>

          <div className={styles.imagePanel}>
            <img key={format.id} src={format.image} alt={format.imageAlt} className={styles.formatImage} />
          </div>
        </div>
      </div>

      {sourceOpen && (
        <div className={styles.modalOverlay} onClick={() => setSourceOpen(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={`${format.name} cost breakdown source document`}>
            <button type="button" className={styles.modalClose} onClick={() => setSourceOpen(false)} aria-label="Close">
              Close ×
            </button>
            <img src={format.sourceAsset} alt={`${format.name} cost breakdown — original source document`} className={styles.modalImg} />
          </div>
        </div>
      )}
    </section>
  );
}
