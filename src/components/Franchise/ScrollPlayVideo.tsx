"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import shared from "./shared.module.css";
import styles from "./ScrollPlayVideo.module.css";

interface ScrollPlayVideoProps {
  src: string;
  ariaLabel: string;
}

/**
 * Cinematic, scroll-triggered video section: paused and static until the
 * section is essentially fully visible, then plays once, unmuted-free
 * (muted is required for reliable autoplay), with zero visible player
 * chrome. Freezes on its final frame — never loops, never restarts, never
 * pauses just because the user scrolled past it mid-playback.
 *
 * IntersectionObserver (not ScrollTrigger) by design: this is a plain
 * "has this scrolled into view" check with no pinning or scroll-tied
 * scrubbing, so it doesn't need ScrollTrigger's machinery — same reasoning
 * NumberTicker uses IO instead of ScrollTrigger for its own visibility
 * check elsewhere in this codebase. Shared by every scroll-play video
 * section on the Franchise page so the behavior only lives in one place.
 */
export default function ScrollPlayVideo({ src, ariaLabel }: ScrollPlayVideoProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasStartedRef = useRef(false);
  const hasEndedRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(section, { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        section,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: section, start: "top 90%" } }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const handleEnded = () => {
      hasEndedRef.current = true;
    };
    video.addEventListener("ended", handleEnded);

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Once started, playback is left to run to completion on its own —
        // scrolling away mid-play must not pause it. Only the initial
        // "should this start" decision is visibility-gated.
        if (hasStartedRef.current || hasEndedRef.current) return;
        if (entry.intersectionRatio >= 0.95) {
          hasStartedRef.current = true;
          video.play().catch(() => {
            // Autoplay blocked (rare, given muted+playsInline) — the video
            // simply sits on its current/poster frame with no visible
            // controls, which is the specified graceful fallback.
          });
        }
      },
      { threshold: [0, 0.95, 1] }
    );
    observer.observe(section);

    return () => {
      video.removeEventListener("ended", handleEnded);
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className={`${styles.section} ${shared.reveal}`} aria-label={ariaLabel}>
      <video
        ref={videoRef}
        src={src}
        className={styles.video}
        muted
        playsInline
        controls={false}
        loop={false}
        preload="auto"
        aria-hidden="true"
      />
    </section>
  );
}
