"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import Lenis from "lenis";

// Register GSAP plugins globally
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
}

interface GSAPContextType {
  lenisRef: React.RefObject<Lenis | null>;
}

const GSAPContext = createContext<GSAPContextType | null>(null);

export const useGSAPScroll = () => {
  const ctx = useContext(GSAPContext);
  if (!ctx) {
    throw new Error("useGSAPScroll must be used within GSAPProvider");
  }
  return ctx;
};

export default function GSAPProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const refreshTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Hoisted out of the mount effect so the route-change effect below can
  // reuse the exact same debounced sort()+refresh() pass instead of
  // duplicating it.
  const requestRefresh = useCallback(() => {
    clearTimeout(refreshTimeoutRef.current);
    refreshTimeoutRef.current = setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 150);
  }, []);

  useEffect(() => {
    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 1.5, // Enhances mobile response
    });

    lenisRef.current = lenis;

    // 2. Sync Lenis scrolling with GSAP ScrollTrigger
    lenis.on("scroll", () => {
      ScrollTrigger.update();
    });

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // 3. Set up ScrollTrigger Defaults
    ScrollTrigger.defaults({
      markers: false,
    });

    // 4. Refresh ScrollTrigger on layout-affecting events, debounced into a
    // single call, and always preceded by ScrollTrigger.sort().
    //
    // Root cause of the "blank gap between sections" bug: ScrollTrigger's
    // internal refresh measures/re-applies pins in the order their
    // ScrollTrigger instances were *created*, not their order in the DOM.
    // SplitSlider's setup runs across two sequential effects (a
    // reduced-motion check, then the actual gsap.context/ScrollTrigger),
    // which delays its ScrollTrigger.create() by a tick relative to
    // sections that do it all in one effect — so it was registered into
    // GSAP's internal trigger list *after* StackCards and DiagonalGallery,
    // even though it's earlier in the DOM. On refresh, GSAP measured each
    // later section's "start" against its predecessor's *reverted*
    // (unpinned, 900px) height instead of its final pinned/spacer height,
    // producing pin positions with a stale ~2700px offset baked in —
    // confirmed by comparing ScrollTrigger.getAll() creation order against
    // real DOM order, and confirmed fixed by calling ScrollTrigger.sort()
    // (GSAP's documented remedy for exactly this creation-order-vs-DOM-
    // order mismatch) before refreshing.
    //
    // This mount effect only ever runs once for the whole app (GSAPProvider
    // lives in the root layout, not per-page), so `window.addEventListener
    // ("load", ...)` and `document.fonts.ready` below only ever fire around
    // the very first real page load — never again on a client-side route
    // change. Each page's own pinned sections (StackCards, SplitSlider,
    // DiagonalGallery, PlaneReveal, ...) *do* re-register fresh
    // ScrollTriggers on every mount, but without a corrective sort()+
    // refresh() pass afterward, the exact creation-order-vs-DOM-order bug
    // described above recurs on every client-side navigation to a page
    // with pinned sections — see the `pathname`-keyed effect below, which
    // re-runs this same pass on every route change.

    // Guaranteed pass once every section's own effect has had a chance to
    // run and register its ScrollTrigger, regardless of font/video timing.
    requestRefresh();

    if (document.fonts) {
      document.fonts.ready.then(requestRefresh);
    }

    window.addEventListener("load", requestRefresh);

    const videos = document.querySelectorAll("video");
    videos.forEach((video) => {
      video.addEventListener("loadedmetadata", requestRefresh);
      video.addEventListener("canplaythrough", requestRefresh);
    });

    window.addEventListener("resize", requestRefresh);

    // Cleanup on unmount
    return () => {
      clearTimeout(refreshTimeoutRef.current);
      window.removeEventListener("load", requestRefresh);
      window.removeEventListener("resize", requestRefresh);

      videos.forEach((video) => {
        video.removeEventListener("loadedmetadata", requestRefresh);
        video.removeEventListener("canplaythrough", requestRefresh);
      });

      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [requestRefresh]);

  // Re-run the same corrective sort()+refresh() pass after every
  // client-side route change (see the long comment above) — without this,
  // a newly-mounted page's pinned sections keep whatever mis-ordered pin
  // measurements they got at creation time, which can show up as a blank
  // gap where a pinned section's content should be.
  useEffect(() => {
    requestRefresh();
  }, [pathname, requestRefresh]);

  return (
    <GSAPContext.Provider value={{ lenisRef }}>
      {children}
    </GSAPContext.Provider>
  );
}
