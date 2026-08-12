"use client";

import React, { useEffect, useRef, useState } from "react";
import createGlobe, { type Marker } from "cobe";
import type { TerritoryLocation } from "@/lib/franchise/territoryLocations";
import { TERRITORY_GLOBE_INITIAL_VIEW } from "@/lib/franchise/territoryLocations";
import styles from "./Globe.module.css";

interface GlobeProps {
  locations: TerritoryLocation[];
  activeId: string | null;
  ariaLabel?: string;
}

const MUTED_MARKER: [number, number, number] = [0.86, 0.85, 0.82]; // off-white pins
const ACTIVE_MARKER: [number, number, number] = [46 / 255, 143 / 255, 86 / 255]; // BRIM green

function buildMarkers(locations: TerritoryLocation[], activeId: string | null): Marker[] {
  return locations.map((loc) => ({
    location: [loc.lat, loc.lng],
    size: loc.id === activeId ? 0.09 : 0.05,
    color: loc.id === activeId ? ACTIVE_MARKER : MUTED_MARKER,
  }));
}

/**
 * Real, drag-to-rotate, auto-rotating cobe globe. cobe 2.x has no
 * per-frame render callback — the animation loop here drives it directly
 * via requestAnimationFrame + globe.update(). Marker highlighting is
 * driven entirely by cobe's own `markers` render config (size/color swap
 * on the active marker) rather than a hand-rolled screen-space overlay —
 * that keeps the highlight pixel-accurate for free, since it's the same
 * projection cobe uses to draw the dot in the first place. Selecting a
 * location (from the accessible list next to the globe — see
 * TerritorySection) also gently rotates the globe to bring it toward the
 * front, so the globe visibly responds to a selection even though the
 * canvas itself isn't the primary click target.
 */
export default function Globe({
  locations,
  activeId,
  ariaLabel = "Interactive globe showing BRIM's current UK franchise territory, centred on the United Kingdom. Drag to rotate.",
}: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  const phiRef = useRef(TERRITORY_GLOBE_INITIAL_VIEW.phi);
  const thetaRef = useRef(TERRITORY_GLOBE_INITIAL_VIEW.theta);
  const targetPhiRef = useRef<number | null>(null);
  const pointerRef = useRef({ down: false, lastX: 0 });
  const lastInteractionRef = useRef(0);
  const reducedMotionRef = useRef(false);
  const activeIdRef = useRef<string | null>(activeId);
  activeIdRef.current = activeId;

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // Gently rotate toward a newly-selected location instead of snapping.
  useEffect(() => {
    if (!activeId) return;
    const loc = locations.find((l) => l.id === activeId);
    if (!loc) return;
    // Bring the location's longitude to face the camera (lng 0 at phi 0).
    targetPhiRef.current = -(loc.lng * Math.PI) / 180;
    lastInteractionRef.current = Date.now();
  }, [activeId, locations]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    let width = wrap.clientWidth;
    const onResize = () => {
      width = wrap.clientWidth;
      globe.update({ width: width * 2, height: width * 2 });
    };
    window.addEventListener("resize", onResize);

    const globe = createGlobe(canvas, {
      devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      width: width * 2,
      height: width * 2,
      phi: phiRef.current,
      theta: thetaRef.current,
      dark: 1,
      diffuse: 1.15,
      mapSamples: 15000,
      mapBrightness: 4.2,
      mapBaseBrightness: 0.02,
      baseColor: [0.07, 0.075, 0.09],
      markerColor: ACTIVE_MARKER,
      glowColor: [0.16, 0.22, 0.26],
      opacity: 0.94,
      markers: buildMarkers(locations, activeIdRef.current),
    });

    let raf = 0;
    const frame = () => {
      const now = Date.now();

      // Ease toward a selection's target phi, if one is pending.
      if (targetPhiRef.current !== null) {
        const diff = targetPhiRef.current - phiRef.current;
        const wrapped = Math.atan2(Math.sin(diff), Math.cos(diff));
        if (Math.abs(wrapped) < 0.003) {
          phiRef.current = targetPhiRef.current;
          targetPhiRef.current = null;
        } else {
          phiRef.current += wrapped * 0.06;
        }
      } else if (!pointerRef.current.down && !reducedMotionRef.current && now - lastInteractionRef.current > 1600) {
        // Idle auto-rotation, paused during/just after interaction.
        phiRef.current += 0.0022;
      }

      globe.update({
        phi: phiRef.current,
        theta: thetaRef.current,
        markers: buildMarkers(locations, activeIdRef.current),
      });

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    setReady(true);

    return () => {
      cancelAnimationFrame(raf);
      globe.destroy();
      window.removeEventListener("resize", onResize);
    };
    // Markers are rebuilt every frame from activeIdRef/locations inside
    // the rAF loop itself, so this effect only needs to re-run if the
    // globe canvas is torn down and rebuilt — it intentionally does not
    // depend on activeId.
  }, [locations]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    pointerRef.current.down = true;
    pointerRef.current.lastX = e.clientX;
    targetPhiRef.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    lastInteractionRef.current = Date.now();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!pointerRef.current.down) return;
    const delta = e.clientX - pointerRef.current.lastX;
    pointerRef.current.lastX = e.clientX;
    phiRef.current += delta * 0.005;
    lastInteractionRef.current = Date.now();
  };

  const endDrag = () => {
    pointerRef.current.down = false;
    lastInteractionRef.current = Date.now();
  };

  return (
    <div className={styles.wrap} ref={wrapRef}>
      <canvas
        ref={canvasRef}
        className={`${styles.canvas} ${ready ? styles.canvasReady : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        role="img"
        aria-label={ariaLabel}
      />
    </div>
  );
}
