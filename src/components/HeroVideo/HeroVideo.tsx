"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./HeroVideo.module.css";
import gsap from "gsap";
import MagneticButton from "@/components/common/MagneticButton";
import { DURATION, EASE, SCRUB } from "@/lib/motion";

const VIDEO_INTRO_POSTER = "/videos/hero-burger-poster.webp";
const VIDEO_LOOP_POSTER = "/videos/hero-loop-poster.webp";

interface TimelineResult {
  ctx: gsap.Context;
  fadeTl?: gsap.core.Timeline;
}

/**
 * Entrance (masked line reveal) + crossfade timelines, plus an extremely
 * subtle scroll-linked parallax on the video plate. Kept inside a single
 * gsap.context so everything reverts cleanly on unmount.
 */
export const createTimeline = (
  container: HTMLElement,
  videoWrapper: HTMLElement,
  video1: HTMLVideoElement,
  video2: HTMLVideoElement,
  onCompleteTransition?: () => void
): TimelineResult => {
  let fadeTl: gsap.core.Timeline | undefined;

  const ctx = gsap.context(() => {
    gsap.set(video1, { opacity: 1, visibility: "visible" });
    gsap.set(video2, { opacity: 0 });

    const meta = container.querySelector(`.${styles.meta}`);
    const lines = container.querySelectorAll(`.${styles.lineInner}`);
    const subtitle = container.querySelector(`.${styles.subtitle}`);
    const cta = container.querySelector(`.${styles.ctaWrap}`);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      gsap.set([meta, subtitle, cta], { opacity: 1, y: 0 });
      gsap.set(lines, { y: 0 });
    } else {
      // Plain pixel `y`, not `yPercent`: yPercent:0 as a bare `.to()` (and
      // even a preceding gsap.set(lines, { yPercent: 110 })) doesn't
      // reliably zero out the CSS-authored `transform: translateY(110%)`
      // on .lineInner — GSAP keeps re-applying ~110% instead of animating
      // to 0, confirmed by inspecting the computed transform after the
      // timeline completes. Measuring each line's own height in JS and
      // tweening a plain pixel `y` from there to 0 sidesteps GSAP's
      // percent-based transform handling entirely.
      const lineEls = Array.from(lines) as HTMLElement[];
      gsap.set(lineEls, { y: (i) => lineEls[i].offsetHeight * 1.1 });

      gsap
        .timeline({ delay: 0.2 })
        .to(meta, { opacity: 1, y: 0, duration: DURATION.reveal, ease: EASE.out })
        .to(
          lineEls,
          { y: 0, duration: DURATION.cinematic, ease: EASE.out, stagger: 0.12 },
          "-=0.4"
        )
        .to(subtitle, { opacity: 1, y: 0, duration: DURATION.reveal, ease: EASE.out }, "-=0.9")
        .to(cta, { opacity: 1, y: 0, duration: DURATION.reveal, ease: EASE.out }, "-=0.6");
    }

    // Extremely subtle parallax + slow zoom as the hero scrolls out of view
    gsap.to(videoWrapper, {
      yPercent: 6,
      scale: 1.04,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: SCRUB,
      },
    });

    fadeTl = gsap.timeline({ paused: true });
    fadeTl
      .to(video1, {
        opacity: 0,
        duration: DURATION.cinematic,
        ease: "power2.inOut",
        onComplete: () => {
          video1.style.visibility = "hidden";
        },
      })
      .to(video2, { opacity: 1, duration: DURATION.cinematic, ease: "power2.inOut" }, "<")
      .add(() => {
        video2.play().catch((err) => console.warn("Video 2 failed auto-play:", err));
        if (onCompleteTransition) onCompleteTransition();
      });
  }, container);

  return { ctx, fadeTl };
};

export default function HeroVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);

  const fadeTlRef = useRef<gsap.core.Timeline | null>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [transitioned, setTransitioned] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const videoWrapper = videoWrapperRef.current;
    const video1 = video1Ref.current;
    const video2 = video2Ref.current;

    if (!container || !videoWrapper || !video1 || !video2) return;

    const result = createTimeline(container, videoWrapper, video1, video2, () => {
      setTransitioned(true);
    });

    if (result.fadeTl) {
      fadeTlRef.current = result.fadeTl;
    }

    video1.play().catch((err) => {
      console.warn("Video 1 autoplay was prevented by browser:", err);
    });

    return () => {
      result.ctx.revert();
    };
  }, []);

  const handleVideo1Ended = () => {
    fadeTlRef.current?.play();
  };

  const togglePlay = () => {
    const activeVideo = transitioned ? video2Ref.current : video1Ref.current;
    if (!activeVideo) return;
    if (isPlaying) {
      activeVideo.pause();
    } else {
      activeVideo.play().catch((e) => console.error(e));
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    const v1 = video1Ref.current;
    const v2 = video2Ref.current;
    if (v1 && v2) {
      v1.muted = !isMuted;
      v2.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section id="section-hero" ref={containerRef} className={styles.heroContainer} aria-label="BRIM Burgers">
      <div ref={videoWrapperRef} className={styles.videoWrapper}>
        <video
          ref={video1Ref}
          poster={VIDEO_INTRO_POSTER}
          className={`${styles.videoElement} ${styles.video1}`}
          preload="metadata"
          muted={isMuted}
          playsInline
          onEnded={handleVideo1Ended}
          aria-hidden="true"
        >
          <source src="/videos/hero-burger.webm" type="video/webm" />
          <source src="/videos/hero-burger.mp4" type="video/mp4" />
        </video>
        <video
          ref={video2Ref}
          poster={VIDEO_LOOP_POSTER}
          className={`${styles.videoElement} ${styles.video2}`}
          preload="metadata"
          muted={isMuted}
          playsInline
          loop
          aria-hidden="true"
        >
          <source src="/videos/hero-loop.webm" type="video/webm" />
          <source src="/videos/hero-loop.mp4" type="video/mp4" />
        </video>
      </div>

      <div className={styles.overlay} />

      <div className={styles.content}>
        <span className={`${styles.meta} type-meta`}>Brim Burgers</span>

        <h1 className={styles.title}>
          <span className={styles.lineMask}>
            <span className={`${styles.lineInner} type-display`}>Smashed</span>
          </span>
          <span className={styles.lineMask}>
            <span className={`${styles.lineInner} type-display`}>Different.</span>
          </span>
        </h1>

        <p className={`${styles.subtitle} type-body`}>
          Flame-charred smash burgers, built fast, served halal — no compromise on either.
        </p>

        <div className={styles.ctaWrap}>
          <MagneticButton
            className={styles.cta}
            ariaLabel="Own a BRIM franchise"
            onClick={() => document.getElementById("section-franchise")?.scrollIntoView({ behavior: "smooth" })}
          >
            Own a BRIM
          </MagneticButton>
        </div>
      </div>

      <div className={styles.controls}>
        <button
          onClick={togglePlay}
          className={styles.controlBtn}
          aria-label={isPlaying ? "Pause background video" : "Play background video"}
          data-cursor-hover
        >
          {isPlaying ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="14" y="4" width="4" height="16" rx="1" />
              <rect x="6" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="6 3 20 12 6 21 6 3" fill="currentColor" />
            </svg>
          )}
        </button>
        <button
          onClick={toggleMute}
          className={styles.controlBtn}
          aria-label={isMuted ? "Unmute background audio" : "Mute background audio"}
          data-cursor-hover
        >
          {isMuted ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="1" y1="1" x2="23" y2="23" />
              <path d="M9 9v6a3 3 0 0 0 3 3h1.586l4.707 4.707A1 1 0 0 0 20 22V4a1 1 0 0 0-1.707-.707L13.586 8H12a3 3 0 0 0-3 3z" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          )}
        </button>
      </div>

      <div className="scroll-indicator">
        <span className="type-meta">Scroll</span>
        <div className="scroll-indicator-mouse">
          <div className="scroll-indicator-wheel" />
        </div>
      </div>
    </section>
  );
}
