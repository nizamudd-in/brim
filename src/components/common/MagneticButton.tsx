"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  as?: "button" | "a";
  href?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  strength?: number;
}

/**
 * Wraps a CTA so it pulls toward the cursor within its own bounds, then
 * snaps back on leave. Desktop-only (touch devices get a plain button).
 */
export default function MagneticButton({
  children,
  className,
  onClick,
  as = "button",
  href,
  target,
  rel,
  ariaLabel,
  strength = 0.4,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDesktop || prefersReduced) return;

    const setX = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const setY = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    const setScale = gsap.quickTo(el, "scale", { duration: 0.4, ease: "power3.out" });

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      setX(relX * strength);
      setY(relY * strength);
    };

    const handleEnter = () => setScale(1.045);

    const handleLeave = () => {
      setX(0);
      setY(0);
      setScale(1);
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseenter", handleEnter);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseenter", handleEnter);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [strength]);

  const Tag = as as React.ElementType;

  return (
    <Tag
      ref={ref}
      href={as === "a" ? href : undefined}
      target={as === "a" ? target : undefined}
      rel={as === "a" ? rel : undefined}
      onClick={onClick}
      aria-label={ariaLabel}
      className={className}
      data-cursor-hover
    >
      {children}
    </Tag>
  );
}
