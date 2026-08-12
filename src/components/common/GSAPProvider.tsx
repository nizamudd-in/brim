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

    // 4. Kill every pinned ScrollTrigger the instant a client-side
    // navigation is *about* to happen — before React's own unmount even
    // starts, not in response to it.
    //
    // Root cause this works around: a pinned ScrollTrigger (pin: true, used
    // by WorldJourney, StackCards, SplitSlider, PlaneReveal and WhyBrim)
    // wraps its trigger element in a GSAP-inserted `.pin-spacer` div that
    // React's fiber tree has no knowledge of — React still believes the
    // element's parent is whatever it originally rendered (e.g. `<body>`),
    // even though the live DOM parent is now the spacer. On an App Router
    // route change, React detaches the *root* DOM node of the outgoing
    // page's subtree from that remembered parent as one of the first steps
    // of the unmount commit — before that subtree's own effect cleanups
    // (including a pinned section's `ctx.revert()`, which un-wraps the
    // spacer) have necessarily run. If the spacer is still wrapping the
    // section at that moment, React's `removeChild` call throws "the node
    // to be removed is not a child of this node", crashing the whole app
    // with a full white-screen "Application error". Confirmed by
    // instrumenting a `removeChild` spy: the failing call always targeted a
    // section still wrapped in a live `.pin-spacer`, 100% reproducible
    // navigating away from any page with a pinned section (e.g.
    // /locations), and *not* fixed by anything inside the pinned
    // component's own cleanup — the ordering problem is structural, not a
    // missing revert() call.
    //
    // The only reliable fix is to make sure every pin-spacer is torn down
    // *before* React starts that unmount commit at all. The earliest safe,
    // generic hook for "a route change is about to happen" is the click on
    // the `<a>` that triggers it: this listener is registered on
    // `document` with `capture: true`, so — because capture-phase listeners
    // run top-down before any bubble-phase listener on a descendant node —
    // it fires before Next.js's own `<Link>` click handler (a normal
    // bubble-phase React event) ever gets a chance to start the transition.
    const handlePotentialNavigation = (e: MouseEvent) => {
      // Only plain left-clicks with no modifier keys trigger a same-tab,
      // same-document client-side transition; anything else (new-tab
      // shortcuts, right-click, an already-handled event) won't cause the
      // unmount this guards against.
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;

      const href = anchor.getAttribute("href") || "";
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;

      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.pin) st.kill();
      });
    };

    document.addEventListener("click", handlePotentialNavigation, true);

    // Same idea for browser back/forward — popstate fires before Next.js's
    // router finishes applying the new route.
    const handlePopState = () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.pin) st.kill();
      });
    };
    window.addEventListener("popstate", handlePopState, true);

    // 5. Refresh ScrollTrigger on layout-affecting events, debounced into a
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
      document.removeEventListener("click", handlePotentialNavigation, true);
      window.removeEventListener("popstate", handlePopState, true);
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
