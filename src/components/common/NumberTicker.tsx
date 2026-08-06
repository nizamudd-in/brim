"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { DURATION, EASE } from "@/lib/motion";

interface NumberTickerProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

/**
 * Counts up from 0 to `value` once it scrolls into view. Purely a proof
 * point for the franchise stats — no loop, no re-trigger, respects
 * reduced motion by rendering the final value immediately.
 */
export default function NumberTicker({ value, prefix = "", suffix = "", decimals = 0, className }: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const format = (n: number) => `${prefix}${n.toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.textContent = format(value);
      return;
    }

    el.textContent = format(0);
    const proxy = { val: 0 };
    let tween: gsap.core.Tween | null = null;

    // IntersectionObserver rather than ScrollTrigger for the "has this
    // scrolled into view yet" check — with a lot of these mounting on one
    // page (hero stats, Why BRIM cards, dashboard tiles, metrics), GSAP's
    // scrollTrigger measurement was unreliable (every instance fired
    // instantly regardless of actual position). IO is a native, proven
    // pattern already used elsewhere in this codebase for the same kind
    // of visibility check. GSAP still drives the actual count-up tween.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        tween = gsap.to(proxy, {
          val: value,
          duration: DURATION.cinematic,
          ease: EASE.out,
          onUpdate: () => {
            el.textContent = format(proxy.val);
          },
        });
      },
      { threshold: 0, rootMargin: "0px 0px -15% 0px" }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      tween?.kill();
    };
  }, [value, prefix, suffix, decimals]);

  return <span ref={ref} className={className} />;
}
