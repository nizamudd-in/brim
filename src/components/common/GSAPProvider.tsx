"use client";

import React, { createContext, useContext, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Observer } from "gsap/Observer";
import Lenis from "lenis";

// Register GSAP plugins globally
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, Observer);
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

    // 4. Refresh ScrollTrigger on Font Loading
    if (document.fonts) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    // 5. Refresh ScrollTrigger on Video Loading & Image Loading
    const handleMediaLoaded = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("load", handleMediaLoaded);

    // Watch for dynamic video load events
    const videos = document.querySelectorAll("video");
    videos.forEach((video) => {
      video.addEventListener("loadedmetadata", handleMediaLoaded);
      video.addEventListener("canplaythrough", handleMediaLoaded);
    });

    // 6. Handle Resizing
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 250); // Debounce refresh for performance
    };

    window.addEventListener("resize", handleResize);

    // Cleanup on unmount
    return () => {
      window.removeEventListener("load", handleMediaLoaded);
      window.removeEventListener("resize", handleResize);

      videos.forEach((video) => {
        video.removeEventListener("loadedmetadata", handleMediaLoaded);
        video.removeEventListener("canplaythrough", handleMediaLoaded);
      });

      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <GSAPContext.Provider value={{ lenisRef }}>
      {children}
    </GSAPContext.Provider>
  );
}
