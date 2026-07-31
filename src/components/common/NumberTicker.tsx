"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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

    const tween = gsap.to(proxy, {
      val: value,
      duration: DURATION.cinematic,
      ease: EASE.out,
      paused: true,
      onUpdate: () => {
        el.textContent = format(proxy.val);
      },
    });

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => tween.play(),
    });

    return () => {
      st.kill();
      tween.kill();
    };
  }, [value, prefix, suffix, decimals]);

  return <span ref={ref} className={className} />;
}
