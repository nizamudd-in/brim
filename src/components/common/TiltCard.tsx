"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/** Subtle desktop-only 3D tilt toward the cursor. Inert on touch/reduced-motion. */
export default function TiltCard({ children, className, maxTilt = 6 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDesktop || prefersReduced) return;

    const setRotateX = gsap.quickTo(el, "rotateX", { duration: 0.4, ease: "power3.out" });
    const setRotateY = gsap.quickTo(el, "rotateY", { duration: 0.4, ease: "power3.out" });
    const setScale = gsap.quickTo(el, "scale", { duration: 0.4, ease: "power3.out" });

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      setRotateX(-relY * maxTilt);
      setRotateY(relX * maxTilt);
    };

    const handleLeave = () => {
      setRotateX(0);
      setRotateY(0);
      setScale(1);
    };

    const handleEnter = () => setScale(1.02);

    el.style.transformStyle = "preserve-3d";
    if (el.parentElement) {
      el.parentElement.style.perspective = "800px";
    }

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseenter", handleEnter);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseenter", handleEnter);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [maxTilt]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
