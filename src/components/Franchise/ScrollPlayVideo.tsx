"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import shared from "./shared.module.css";
import styles from "./ScrollPlayVideo.module.css";

interface ScrollPlayVideoProps {
  webmSrc: string;
  mp4Src: string;
  webmSrcMobile?: string;
  mp4SrcMobile?: string;
  poster: string;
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
 *
 * Below the fold, so the video itself is not fetched at all until the
 * section is close to entering the viewport (separate, more generous IO
 * than the one that decides when to actually start playback) — `preload`
 * stays "none" and the `<source>` tags aren't rendered until then, at
 * which point `.load()` is called explicitly since a video element does
 * not pick up `<source>` children added after its initial mount on its
 * own.
 */
export default function ScrollPlayVideo({ webmSrc, mp4Src, webmSrcMobile, mp4SrcMobile, poster, ariaLabel }: ScrollPlayVideoProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasStartedRef = useRef(false);
  const hasEndedRef = useRef(false);
  const [shouldLoad, setShouldLoad] = useState(false);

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

  // Begin fetching the video once the section is merely approaching the
  // viewport (a generous rootMargin, well before it's actually visible) —
  // separate from, and always firing ahead of, the stricter observer below
  // that decides when to start playback.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldLoad) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    if (shouldLoad) videoRef.current?.load();
  }, [shouldLoad]);

  useEffect(() => {
    // Gated on shouldLoad so this effect (and the observer it creates) only
    // ever runs *after* the .load() effect above has already fired in the
    // same commit — React guarantees effects run in declaration order, but
    // two independent IntersectionObserver instances have no such guarantee
    // between each other, so without this gate `.play()` could race ahead
    // of `.load()` and get silently reset by it.
    if (!shouldLoad) return;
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
  }, [shouldLoad]);

  return (
    <section ref={sectionRef} className={`${styles.section} ${shared.reveal}`} aria-label={ariaLabel}>
      <video
        ref={videoRef}
        poster={poster}
        className={styles.video}
        muted
        playsInline
        controls={false}
        loop={false}
        preload="none"
        aria-hidden="true"
      >
        {shouldLoad && (
          <>
            {webmSrcMobile && <source src={webmSrcMobile} type="video/webm" media="(max-width: 768px)" />}
            <source src={webmSrc} type="video/webm" />
            {mp4SrcMobile && <source src={mp4SrcMobile} type="video/mp4" media="(max-width: 768px)" />}
            <source src={mp4Src} type="video/mp4" />
          </>
        )}
      </video>
    </section>
  );
}
