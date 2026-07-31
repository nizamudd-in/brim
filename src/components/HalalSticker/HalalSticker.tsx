"use client";

import React, { forwardRef } from "react";
import styles from "./HalalSticker.module.css";

/**
 * Shared seal artwork used for both the sticker face and the flap (the flap
 * is the same artwork, clipped to a corner) so the two layers align pixel
 * perfectly when the sticker lies flat.
 */
function SealArt({ titleId }: { titleId: string }) {
  return (
    <svg
      viewBox="0 0 300 300"
      className={styles.sealSvg}
      role="img"
      aria-labelledby={titleId}
    >
      <title id={titleId}>Halal certified seal</title>
      <defs>
        <path id={`${titleId}-arcTop`} d="M 50,150 A 100,100 0 0 1 250,150" />
        <path id={`${titleId}-arcBottom`} d="M 250,165 A 100,100 0 0 1 50,165" />
      </defs>

      <circle cx="150" cy="150" r="142" fill="var(--color-cream)" />
      <circle cx="150" cy="150" r="142" fill="none" stroke="var(--color-charcoal)" strokeWidth="4" />
      <circle cx="150" cy="150" r="122" fill="none" stroke="var(--color-red)" strokeWidth="2.5" strokeDasharray="3 7" />

      <text className={styles.sealArcText}>
        <textPath href={`#${titleId}-arcTop`} startOffset="50%" textAnchor="middle">
          HALAL CERTIFIED
        </textPath>
      </text>
      <text className={styles.sealArcText}>
        <textPath href={`#${titleId}-arcBottom`} startOffset="50%" textAnchor="middle">
          BARAKAH SMASH
        </textPath>
      </text>

      {/* Crescent + star emblem */}
      <g transform="translate(150 150)">
        <circle r="46" fill="none" stroke="var(--color-charcoal)" strokeWidth="2" />
        <path
          d="M 10,-34 A 36 36 0 1 0 10,34 A 28 28 0 1 1 10,-34 Z"
          fill="var(--color-red)"
        />
        <path
          d="M 5 -10 L 10 2 L 23 3 L 12 11 L 15 24 L 5 16 L -5 24 L -2 11 L -13 3 L 0 2 Z"
          fill="var(--color-mustard)"
          transform="translate(-2 -2) scale(0.9)"
        />
      </g>

      <text x="150" y="230" textAnchor="middle" className={styles.sealCenterText}>
        100% HALAL
      </text>
    </svg>
  );
}

interface HalalStickerProps {
  className?: string;
}

/**
 * Realistic 3D "peel" sticker: a corner is lifted at rest, revealing the
 * matte underside and casting a soft shadow, then presses flat against the
 * paper as the caller drives `--peel` (0 = fully peeled, 1 = fully flat)
 * on the forwarded root node. A glossy specular layer and a slow idle
 * wobble on the flap keep it feeling tactile rather than static.
 */
const HalalSticker = forwardRef<HTMLDivElement, HalalStickerProps>(({ className }, ref) => {
  return (
    <div ref={ref} className={`${styles.stickerRoot} ${className ?? ""}`} data-peel="0">
      <svg width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <filter id="stickerSpecular" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="blur" />
            <feSpecularLighting
              in="blur"
              surfaceScale="4"
              specularConstant="0.85"
              specularExponent="14"
              lightingColor="#ffffff"
              result="spec"
            >
              <fePointLight x="60" y="40" z="140" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceAlpha" operator="in" result="litSpec" />
            <feComposite in="litSpec" in2="SourceGraphic" operator="over" />
          </filter>
          <filter id="stickerDropShadow" x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#000000" floodOpacity="0.55" />
          </filter>
        </defs>
      </svg>

      <div className={styles.scene}>
        <div className={styles.stickerBody}>
          <div className={styles.stickerFace}>
            <SealArt titleId="halal-seal-face" />
            <div className={styles.lightingLayer} data-part="lighting" aria-hidden="true" />
          </div>

          <div className={styles.underside} data-part="underside" aria-hidden="true" />
          <div className={styles.flapShadow} data-part="flap-shadow" aria-hidden="true" />

          <div className={styles.flap} data-part="flap" aria-hidden="true">
            <div className={styles.flapWobble} data-part="flap-wobble">
              <div className={styles.flapInner}>
                <SealArt titleId="halal-seal-flap" />
                <div className={styles.lightingLayer} data-part="flap-lighting" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

HalalSticker.displayName = "HalalSticker";

export default HalalSticker;
