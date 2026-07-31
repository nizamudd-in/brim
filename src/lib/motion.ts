/**
 * Single source of truth for animation timing across the site.
 * Every GSAP tween should pull from here instead of inventing new
 * durations/eases — that consistency is the "motion language."
 */
export const DURATION = {
  micro: 0.35, // hover states, button taps, cursor follow
  reveal: 0.8, // content entrances, mask/clip reveals
  cinematic: 1.4, // hero crossfades, large compositional moves
} as const;

export const EASE = {
  out: "power3.out",
  inOut: "power4.inOut",
  expo: "expo.out",
} as const;

export const SCRUB = 0.9; // standard scroll-tied scrub smoothing
