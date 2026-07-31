"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./HeroVideo.module.css";
import gsap from "gsap";

const VIDEO_INTRO_SRC = "/videos/hero-burger.mp4";
const VIDEO_LOOP_SRC = "/videos/hero-loop.mp4";

interface FloatingIngredient {
  id: number;
  emoji: string;
  className: string;
  depth: number;
}

const INGREDIENTS: FloatingIngredient[] = [
  { id: 1, emoji: "🌿", className: styles.ing1, depth: 0.6 },
  { id: 2, emoji: "🧀", className: styles.ing2, depth: 1.1 },
  { id: 3, emoji: "🍅", className: styles.ing3, depth: 0.8 },
  { id: 4, emoji: "🌶️", className: styles.ing4, depth: 1.4 },
  { id: 5, emoji: "🧅", className: styles.ing5, depth: 0.5 },
];

interface TimelineResult {
  ctx: gsap.Context;
  entryTl?: gsap.core.Timeline;
  fadeTl?: gsap.core.Timeline;
}

/**
 * Creates the entrance and crossfade timelines using gsap.context
 * to ensure all animations are fully cleaned up on unmount.
 */
export const createTimeline = (
  container: HTMLElement,
  video1: HTMLVideoElement,
  video2: HTMLVideoElement,
  onCompleteTransition?: () => void
): TimelineResult => {
  let entryTl: gsap.core.Timeline | undefined;
  let fadeTl: gsap.core.Timeline | undefined;

  const ctx = gsap.context(() => {
    // Initial states
    gsap.set(video1, { opacity: 1, visibility: "visible" });
    gsap.set(video2, { opacity: 0 });

    const label = container.querySelector(`.${styles.label}`);
    const title = container.querySelector(`.${styles.title}`);
    const subtitle = container.querySelector(`.${styles.subtitle}`);
    const cta = container.querySelector(`.${styles.cta}`);
    const ingredients = container.querySelectorAll(`.${styles.ingredient}`);

    // Text Entrance Timeline
    entryTl = gsap.timeline({ delay: 0.3 });
    entryTl
      .to(label, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" })
      .to(
        title,
        {
          y: 0,
          duration: 1.4,
          ease: "power4.out",
        },
        "-=0.5"
      )
      .to(
        subtitle,
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
        },
        "-=0.9"
      )
      .to(
        ingredients,
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "back.out(1.7)",
          stagger: 0.08,
        },
        "-=0.8"
      );

    // Crossfade Timeline (triggered when Video 1 ends)
    fadeTl = gsap.timeline({ paused: true });
    fadeTl
      .to(video1, {
        opacity: 0,
        duration: 1.6,
        ease: "power2.inOut",
        onComplete: () => {
          video1.style.visibility = "hidden";
        },
      })
      .to(
        video2,
        {
          opacity: 1,
          duration: 1.6,
          ease: "power2.inOut",
        },
        "<"
      )
      .to(
        cta,
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
        },
        "-=0.6"
      )
      .add(() => {
        video2.play().catch((err) => console.warn("Video 2 failed auto-play:", err));
        if (onCompleteTransition) onCompleteTransition();
      });
  }, container);

  return { ctx, entryTl, fadeTl };
};

export default function HeroVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const ingredientsWrapRef = useRef<HTMLDivElement>(null);

  const fadeTlRef = useRef<gsap.core.Timeline | null>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [transitioned, setTransitioned] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const video1 = video1Ref.current;
    const video2 = video2Ref.current;

    if (!container || !video1 || !video2) return;

    // Initialize timelines
    const result = createTimeline(container, video1, video2, () => {
      setTransitioned(true);
    });

    if (result.fadeTl) {
      fadeTlRef.current = result.fadeTl;
    }

    // Start video 1 autoplay
    video1.play().catch((err) => {
      console.warn("Video 1 autoplay was prevented by browser:", err);
    });

    return () => {
      result.ctx.revert();
    };
  }, []);

  // Mouse-driven parallax for floating ingredients
  useEffect(() => {
    const container = containerRef.current;
    const wrap = ingredientsWrapRef.current;
    if (!container || !wrap) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(`.${styles.ingredient}`);
      const quickSetters = items.map((el) => {
        const depth = Number(el.dataset.depth || 1);
        return {
          x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }),
          depth,
        };
      });

      const handleMove = (e: MouseEvent) => {
        const rect = container.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;

        quickSetters.forEach(({ x, y, depth }) => {
          x(relX * 40 * depth);
          y(relY * 40 * depth);
        });
      };

      container.addEventListener("mousemove", handleMove);

      return () => {
        container.removeEventListener("mousemove", handleMove);
      };
    }, container);

    return () => ctx.revert();
  }, []);

  const handleVideo1Ended = () => {
    if (fadeTlRef.current) {
      fadeTlRef.current.play();
    }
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
    <section
      ref={containerRef}
      className={styles.heroContainer}
      aria-label="Barakah Smash hero introduction"
    >
      <div className={styles.videoWrapper}>
        <video
          ref={video1Ref}
          src={VIDEO_INTRO_SRC}
          className={`${styles.videoElement} ${styles.video1}`}
          preload="auto"
          muted={isMuted}
          playsInline
          onEnded={handleVideo1Ended}
          aria-hidden="true"
        />
        <video
          ref={video2Ref}
          src={VIDEO_LOOP_SRC}
          className={`${styles.videoElement} ${styles.video2}`}
          preload="auto"
          muted={isMuted}
          playsInline
          loop
          aria-hidden="true"
        />
      </div>

      <div className={styles.overlay} />
      <div className="grain-overlay" />

      <div ref={ingredientsWrapRef} className={styles.ingredientsWrap} aria-hidden="true">
        {INGREDIENTS.map((item) => (
          <span
            key={item.id}
            className={`${styles.ingredient} ${item.className}`}
            data-depth={item.depth}
          >
            {item.emoji}
          </span>
        ))}
      </div>

      <div className={styles.content}>
        <span className={styles.label}>Est. Halal Kitchen</span>
        <div className={styles.titleWrapper}>
          <h1 className={`${styles.title} glow-text`}>
            Barakah
            <br />
            Smash
          </h1>
        </div>
        <p className={styles.subtitle}>Flame-charred. Halal certified. Unapologetically juicy.</p>
        <button
          className={styles.cta}
          onClick={() => {
            const nextSec = document.getElementById("section-split-slider");
            if (nextSec) {
              nextSec.scrollIntoView({ behavior: "smooth" });
            }
          }}
          aria-label="Scroll to explore the menu"
        >
          Explore The Menu
        </button>
      </div>

      {/* Control overlay for Accessibility */}
      <div className={styles.controls}>
        <button
          onClick={togglePlay}
          className={styles.controlBtn}
          aria-label={isPlaying ? "Pause background video" : "Play background video"}
        >
          {isPlaying ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="14" y="4" width="4" height="16" rx="1" />
              <rect x="6" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="6 3 20 12 6 21 6 3" fill="currentColor" />
            </svg>
          )}
        </button>
        <button
          onClick={toggleMute}
          className={styles.controlBtn}
          aria-label={isMuted ? "Unmute background audio" : "Mute background audio"}
        >
          {isMuted ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="1" y1="1" x2="23" y2="23" />
              <path d="M9 9v6a3 3 0 0 0 3 3h1.586l4.707 4.707A1 1 0 0 0 20 22V4a1 1 0 0 0-1.707-.707L13.586 8H12a3 3 0 0 0-3 3z" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          )}
        </button>
      </div>

      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-indicator-mouse">
          <div className="scroll-indicator-wheel" />
        </div>
      </div>
    </section>
  );
}
