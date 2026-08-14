"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import MagneticButton from "@/components/common/MagneticButton";
import { BRIM_LOCATIONS, LOCATION_IMAGE_FALLBACK, type BrimLocation } from "@/data/locations";
import styles from "./WorldJourney.module.css";

// Restaurant Locator shows UK stores only (Pakistan/global locations live
// on the Franchise page instead), followed by one closing, non-store card
// teasing worldwide expansion — not a real BrimLocation, so it's appended
// here rather than added to the shared BRIM_LOCATIONS source, which other
// pages (e.g. Franchise) also read from. `country` is widened to `string`
// (rather than reusing BrimLocation's country) so this closing card can
// carry its own eyebrow label instead of a real country name.
type JourneyStop = Omit<BrimLocation, "country"> & { country: string; isWorldwide?: boolean };

const WORLDWIDE_STOP: JourneyStop = {
  id: "worldwide-expansion",
  name: "More Stores Worldwide",
  city: "Global",
  location: "More BRIM stores coming soon across the world.",
  googleMapsLink: "",
  image: "/images/franchise/globeimg.png",
  country: "Worldwide",
  isWorldwide: true,
};

const JOURNEY_STOPS: JourneyStop[] = [...BRIM_LOCATIONS.filter((loc) => loc.country === "UK"), WORLDWIDE_STOP];

function handleImageError(e: React.SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.src.endsWith(LOCATION_IMAGE_FALLBACK)) return;
  img.src = LOCATION_IMAGE_FALLBACK;
}

const N = JOURNEY_STOPS.length;
const SEGMENT = 600;
const VIEWBOX_W = N * SEGMENT;
const VIEWBOX_H = 1000;

// One continuous, elegantly waving centerline. The burger photo and card
// are allowed to overlap this ribbon naturally (they sit above it in
// z-index), so the only hard constraint is clearing the fixed heading —
// the low start keeps it well below that text.
const WAVE_SPACING = 450;
const WAVE_AMPLITUDE = 150; // total swing is 2x this, centered on 500
const laneY = (i: number) => 500 + (i % 2 === 0 ? WAVE_AMPLITUDE : -WAVE_AMPLITUDE);

const PATH_D = (() => {
  const anchors = Math.ceil(VIEWBOX_W / WAVE_SPACING) + 1;
  const pts = Array.from({ length: anchors }, (_, i) => ({ x: i * WAVE_SPACING, y: laneY(i) }));
  pts[0].y = 700; // first anchor starts low, clear of the pinned heading
  const ctrl = WAVE_SPACING * 0.5;
  const parts = [`M ${pts[0].x},${pts[0].y}`];
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const cur = pts[i];
    parts.push(`C ${prev.x + ctrl},${prev.y} ${cur.x - ctrl},${cur.y} ${cur.x},${cur.y}`);
  }
  return parts.join(" ");
})();

// ---------------------------------------------------------------------
// Ribbon rendering: instead of stroking the centerline with a fixed-angle
// stripe pattern (which stays flat while the path curves under it), each
// diagonal band is built as its own parallelogram in the ribbon's local
// (length, width) space, then mapped into screen space by sampling the
// *rendered* path's actual point + tangent at each corner's length value.
// Consecutive bands share an edge exactly (same length value, same width
// offset), so the tiling is seamless and the stripes bend with the curve
// because they're built from it, not overlaid on top of it.
// ---------------------------------------------------------------------
const RIBBON_WIDTH = 50; // 90-110px target
const STRIPE_PERIOD = 26;

interface Stripe {
  points: string;
  fill: string;
}

function buildRibbon(pathEl: SVGPathElement): { stripes: Stripe[]; capStart: { x: number; y: number }; capEnd: { x: number; y: number } } {
  const total = pathEl.getTotalLength();
  const half = RIBBON_WIDTH / 2;
  const EPS = 1.5;

  const frameAt = (len: number) => {
    const clamped = Math.max(0, Math.min(total, len));
    const p = pathEl.getPointAtLength(clamped);
    const p1 = pathEl.getPointAtLength(Math.max(0, clamped - EPS));
    const p2 = pathEl.getPointAtLength(Math.min(total, clamped + EPS));
    const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
    return { x: p.x, y: p.y, nx: -Math.sin(angle), ny: Math.cos(angle) };
  };

  const screenPoint = (u: number, v: number) => {
    const f = frameAt(u);
    return { x: f.x + f.nx * v, y: f.y + f.ny * v };
  };

  const kMin = Math.floor(-half / STRIPE_PERIOD) - 1;
  const kMax = Math.ceil((total + half) / STRIPE_PERIOD) + 1;

  const stripes: Stripe[] = [];
  for (let k = kMin; k <= kMax; k++) {
    const a = screenPoint(k * STRIPE_PERIOD + half, -half);
    const b = screenPoint(k * STRIPE_PERIOD - half, half);
    const c = screenPoint((k + 1) * STRIPE_PERIOD - half, half);
    const d = screenPoint((k + 1) * STRIPE_PERIOD + half, -half);
    stripes.push({
      points: `${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y} ${d.x},${d.y}`,
      fill: ((k % 2) + 2) % 2 === 0 ? "#ffffff" : "#000000",
    });
  }

  const start = pathEl.getPointAtLength(0);
  const end = pathEl.getPointAtLength(total);
  return { stripes, capStart: start, capEnd: end };
}

export default function WorldJourney() {
  const pinRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const simpleRootRef = useRef<HTMLElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  // Holds the live pinned gsap.context so the media-query listener below can
  // revert() it synchronously, *before* React swaps the JSX subtree. If the
  // pin/ScrollTrigger is still active when React reconciles (useEffect
  // cleanup for a dependency change is deferred until after the DOM mutation
  // commits, not before it), GSAP's pin-spacer has already re-parented
  // pinRef.current out from under its original parent, so React's own
  // removeChild — expecting the original parent — throws "the node to be
  // removed is not a child of this node".
  const pinCtxRef = useRef<gsap.Context | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [simpleMode, setSimpleMode] = useState<boolean | null>(null);
  const [stripes, setStripes] = useState<Stripe[]>([]);
  const [caps, setCaps] = useState<{ start: { x: number; y: number }; end: { x: number; y: number } } | null>(null);

  // The ribbon is static (per spec — only the plane moves), so this only
  // needs to run once the path is in the DOM, not on every scroll tick.
  useEffect(() => {
    if (simpleMode !== false) return;
    const path = pathRef.current;
    if (!path) return;
    const { stripes: built, capStart, capEnd } = buildRibbon(path);
    setStripes(built);
    setCaps({ start: capStart, end: capEnd });
  }, [simpleMode]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const evaluate = () => {
      // Kill any live ScrollTrigger pinned to this section *before* the
      // state update below causes React to swap to a different JSX
      // subtree. Queried directly from GSAP's own registry rather than a
      // ref populated by the pin effect: that effect is a passive
      // useEffect, deferred by React until after this commit paints, so a
      // second "change" event landing in that gap would see a stale ref
      // and skip the kill while a live pin-spacer still wraps
      // pinRef.current — this direct query can't go stale the same way.
      const pin = pinRef.current;
      if (pin) {
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === pin) st.kill();
        });
      }
      pinCtxRef.current?.revert();
      pinCtxRef.current = null;
      setSimpleMode(mq.matches || reduced.matches);
    };
    evaluate();
    mq.addEventListener("change", evaluate);
    reduced.addEventListener("change", evaluate);
    return () => {
      mq.removeEventListener("change", evaluate);
      reduced.removeEventListener("change", evaluate);
    };
  }, []);

  useEffect(() => {
    if (simpleMode !== false) return;

    gsap.registerPlugin(MotionPathPlugin);

    const pin = pinRef.current;
    const track = trackRef.current;
    const path = pathRef.current;
    const plane = planeRef.current;
    const panels = panelRefs.current;
    if (!pin || !track || !path || !plane || panels.length !== N || panels.some((p) => !p)) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => "+=" + window.innerHeight * (N - 1) * 1.15,
          pin: true,
          scrub: 1.35,
          snap: 1 / (N - 1),
          invalidateOnRefresh: true,
          onUpdate: (self) => setActiveIndex(Math.round(self.progress * (N - 1))),
        },
      });

      tl.to(track, { xPercent: (-100 * (N - 1)) / N, ease: "none", duration: N - 1 }, 0).to(
        plane,
        { motionPath: { path, autoRotate: 90, align: path, alignOrigin: [0.5, 0.5] }, ease: "none", duration: N - 1 },
        0
      );

      (panels as HTMLDivElement[]).forEach((panel, i) => {
        const revealEls = panel.querySelectorAll<HTMLElement>("[data-reveal]");
        const center = i;
        tl.fromTo(
          revealEls,
          { opacity: 0, y: 36, filter: "blur(14px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.4, stagger: 0.06, ease: "power2.out" },
          Math.max(0, center - 0.42)
        );
        if (i < N - 1) {
          tl.to(
            revealEls,
            { opacity: 0, y: -24, filter: "blur(10px)", duration: 0.35, ease: "power2.in" },
            center + 0.35
          );
        }
      });
    }, pin);

    pinCtxRef.current = ctx;
    return () => {
      ctx.revert();
      pinCtxRef.current = null;
    };
  }, [simpleMode]);

  // Simple (mobile / reduced-motion) fallback — vertical stack, no pin/path.
  useEffect(() => {
    if (simpleMode !== true) return;
    const root = simpleRootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      panelRefs.current.forEach((panel) => {
        if (!panel) return;
        gsap.fromTo(
          panel.querySelectorAll("[data-reveal]"),
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: panel, start: "top 80%" },
          }
        );
      });
    }, root);
    return () => ctx.revert();
  }, [simpleMode]);

  const setPanelRef = (el: HTMLDivElement | null, i: number) => {
    panelRefs.current[i] = el;
  };

  if (simpleMode === null) return <section className={styles.pin} aria-hidden="true" />;

  if (simpleMode) {
    return (
      <section ref={simpleRootRef} className={styles.simple} aria-label="BRIM restaurant locations, worldwide">
        <div className={styles.simpleHeader}>
          <h1 className={styles.heading}>
            BRIM Burgers
            <br />
            Global Journey
          </h1>
          <p className={styles.subheading}>From our flat-top grill to cities around the world.</p>
        </div>

        {JOURNEY_STOPS.map((stop, i) => (
          <div key={stop.id} ref={(el) => setPanelRef(el, i)} className={styles.simplePanel}>
            <div className={styles.photo} data-reveal>
              <img src={stop.image} alt="" className={styles.photoImg} loading="lazy" onError={handleImageError} />
            </div>
            <div className={styles.cardWrap} data-reveal>
              <CityCard stop={stop} />
            </div>
          </div>
        ))}
      </section>
    );
  }

  return (
    <section ref={pinRef} className={styles.pin} aria-label="BRIM restaurant locations, worldwide">
      <div className={styles.fixedLayer}>
        <h1 className={styles.heading}>
          BRIM Burgers
          <br />
          Global Journey
        </h1>
        <p className={styles.subheading}>From our flat-top grill to cities around the world.</p>

        <ul className={styles.destNav}>
          {JOURNEY_STOPS.map((stop, i) => (
            <li key={stop.id} className={`${styles.destItem} ${activeIndex === i ? styles.destItemActive : ""}`}>
              <span className={styles.destDot} />
              {stop.city}
            </li>
          ))}
        </ul>
      </div>

      <div ref={trackRef} className={styles.track} style={{ width: `${N * 100}vw` }}>
        <svg
          className={styles.flightSvg}
          viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Invisible — exists only as the geometry source for the ribbon
              sampling below and for the plane's MotionPathPlugin tween. */}
          <path ref={pathRef} d={PATH_D} fill="none" stroke="none" />

          <g className={styles.ribbonGroup}>
            {caps && stripes[0] && <circle cx={caps.start.x} cy={caps.start.y} r={RIBBON_WIDTH / 2} fill={stripes[0].fill} />}
            {caps && stripes[stripes.length - 1] && (
              <circle cx={caps.end.x} cy={caps.end.y} r={RIBBON_WIDTH / 2} fill={stripes[stripes.length - 1].fill} />
            )}
            {stripes.map((s, i) => (
              <polygon key={i} points={s.points} fill={s.fill} />
            ))}
          </g>
        </svg>

        <div ref={planeRef} className={styles.plane} aria-hidden="true">
          <div className={styles.planeFloat}>
            <img src="/images/locator.png" alt="" className={styles.planeImage} />
          </div>
        </div>

        {JOURNEY_STOPS.map((stop, i) => (
          <div
            key={stop.id}
            ref={(el) => setPanelRef(el, i)}
            className={styles.panel}
            style={{ left: `${i * 100}vw` }}
          >
            <div className={styles.photo} data-reveal>
              <img src={stop.image} alt="" className={styles.photoImg} loading="lazy" onError={handleImageError} />
            </div>

            <div className={styles.cardWrap} data-reveal>
              <CityCard stop={stop} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CityCard({ stop }: { stop: JourneyStop }) {
  return (
    <div className={styles.card}>
      <span className={`${styles.country} trust-tag type-meta`}>{stop.country}</span>
      <h2 className={styles.city}>{stop.city}</h2>
      <p className={styles.storeName}>{stop.name}</p>
      <p className={styles.address}>{stop.location}</p>

      <div className={styles.actions}>
        {stop.isWorldwide ? (
          <MagneticButton as="a" href="/franchise" className={styles.primaryAction} strength={0.5}>
            Explore Franchising
          </MagneticButton>
        ) : (
          <>
            <MagneticButton
              as="a"
              href={stop.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryAction}
              strength={0.5}
            >
              View on Google Maps
            </MagneticButton>
            <MagneticButton as="a" href="tel:+442079460891" className={styles.secondaryAction} strength={0.5}>
              Call
            </MagneticButton>
          </>
        )}
      </div>
    </div>
  );
}
