"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import shared from "./shared.module.css";
import styles from "./FranchiseVideo.module.css";

const VIDEO_SRC = "/videos/franchise-story.mp4";

/**
 * Scroll-controlled cinematic video, directly below the Hero. Plays once,
 * automatically, only once the section is essentially fully visible —
 * never on a click/hover, never with visible player chrome. Freezes on
 * its final frame and never loops or restarts.
 *
 * IntersectionObserver (not ScrollTrigger) by design: this is a plain
 * "has this scrolled into view" check with no pinning or scroll-tied
 * scrubbing, so it doesn't need ScrollTrigger's machinery — same reasoning
 * NumberTicker uses IO instead of ScrollTrigger for its own visibility
 * check elsewhere in this codebase.
 */
export default function FranchiseVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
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
        if (hasEndedRef.current) return;
        if (entry.intersectionRatio >= 0.9) {
          video.play().catch(() => {
            // Autoplay blocked (rare, given muted+playsInline) — the video
            // simply sits on its current/poster frame with no visible
            // controls, which is the specified graceful fallback.
          });
        } else {
          video.pause();
        }
      },
      { threshold: [0, 0.9, 1] }
    );
    observer.observe(section);

    return () => {
      video.removeEventListener("ended", handleEnded);
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className={`${styles.section} ${shared.reveal}`} aria-label="The BRIM story">
      <video
        ref={videoRef}
        src={VIDEO_SRC}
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
