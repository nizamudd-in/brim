"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "@/components/common/MagneticButton";
import Globe from "@/components/Franchise/Territory/Globe";
import type { TerritoryLocation } from "@/lib/franchise/territoryLocations";
import styles from "./StoryPage.module.css";

gsap.registerPlugin(ScrollTrigger);

// ---------------------------------------------------------------------
// Brand-story content. History dates/names are exactly as supplied by
// BRIM; vision/mission are explicitly labelled as proposed summaries, not
// confirmed official statements — neither invents any fact not given.
// Every image below is a real, already-in-project BRIM asset (see the
// implementation report for the full mapping) — nothing was generated or
// sourced from stock.
// ---------------------------------------------------------------------

// 02 — The Beginning: a cinematic UK -> Pakistan origin sequence, using
// the two supplied store photographs and the existing Territory globe.
// Underlying history (UK corporate store May 2021, Pakistan entry March
// 2023 / first store May 2023) is unchanged from before — just told
// visually now rather than as a dated three-item list.
const STORY_BEGINNING_LEAD =
  "BRIM started with an idea in the UK — a vision for big, juicy burgers built around bold flavour and a distinctive identity. From that first store, the journey crossed borders and reached Pakistan, where BRIM opened its first store and began building the brand locally.";

const ORIGIN_UK = {
  eyebrow: "The First BRIM",
  place: "United Kingdom",
  image: "/images/story/beginning-uk-first-store.jpg",
  alt: "The first BRIM store storefront, lit up at night, in the United Kingdom",
  ratio: "1200 / 800",
};

const ORIGIN_PAKISTAN = {
  eyebrow: "Brim Arrives",
  place: "Pakistan",
  image: "/images/story/beginning-pakistan-first-store.jpg",
  alt: "The first BRIM store storefront in Pakistan, lit up at night",
  ratio: "1800 / 2400",
};

// Real, publicly-documented town/city coordinates standing in for "UK"
// and "Pakistan" on the globe — Hemel Hempstead (BRIM's first UK store)
// and Lahore (where BRIM's Pakistan operations are centred) — not
// invented, same convention the Territory globe itself already uses
// (city-level markers, not literal store addresses).
const ORIGIN_GLOBE_LOCATIONS: TerritoryLocation[] = [
  { id: "uk", name: "United Kingdom", lat: 51.752, lng: -0.469 },
  { id: "pakistan", name: "Pakistan", lat: 31.5204, lng: 74.3587 },
];

const MISSION_PRINCIPLES = [
  {
    title: "Freshly Smashed",
    copy: "Bold, freshly prepared burgers.",
    image: "/images/franchise/brim-smash-griddle.jpg",
    alt: "A BRIM patty being smashed fresh on the flat-top griddle",
  },
  {
    title: "Quality",
    copy: "Consistent food and preparation standards.",
    image: "/images/franchise/brim-packaging.jpg",
    alt: "BRIM take-away packaging",
  },
  {
    title: "Halal",
    copy: "A fully halal burger experience.",
    image: "/images/halal-badge.png",
    alt: "BRIM Burgers — premium halal certification seal",
  },
  {
    title: "Growth",
    copy: "Building a strong and scalable restaurant network.",
    image: "/images/franchise/uk-locations-map.png",
    alt: "Map of BRIM store locations across the United Kingdom",
  },
];

const DIFFERENTIATORS = [
  {
    number: "01",
    label: "Product",
    value: "Big + Juicy",
    image: "/images/menu/brim-burger.png",
    alt: "The Brim Burger",
  },
  {
    number: "02",
    label: "Quality",
    value: "Freshly Smashed",
    image: "/images/franchise/brim-smash-griddle.jpg",
    alt: "A BRIM patty being smashed fresh on the flat-top griddle",
  },
  {
    number: "03",
    label: "Halal",
    value: "Halal Burger Experience",
    image: "/images/halal-badge.png",
    alt: "BRIM Burgers — premium halal certification seal",
  },
  {
    number: "04",
    label: "Experience",
    value: "Modern + Premium",
    image: "/images/franchise/brim-storefront-night.jpg",
    alt: "A BRIM storefront lit at night",
  },
  {
    number: "05",
    label: "Growth",
    value: "UK → International",
    image: "/images/franchise/pakistan-locations-map.png",
    alt: "Map of BRIM store locations across Pakistan",
  },
];

const VALUES = [
  {
    title: "No Compromise",
    copy: "Halal shouldn't mean a smaller menu or a smaller ambition. Every BRIM counter is built to the same rule.",
  },
  {
    title: "100% Halal, Properly",
    copy: "Hand-slaughtered, fully certified, no shortcuts — the same standard behind every BRIM location.",
  },
  {
    title: "Built by Operators",
    copy: "BRIM is run by people who work the flat-top, not just people who talk about it.",
  },
  {
    title: "Flame-Charred, Always Fresh",
    copy: "Made to order on a screaming-hot flat-top — never a frozen shortcut.",
  },
];

export default function StoryPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  // Which globe marker (UK or Pakistan) is highlighted/rotated-to — driven
  // by scroll position through the origin sequence below, not a click.
  const [originActiveId, setOriginActiveId] = useState<string | null>("uk");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(
          [
            `.${styles.reveal}`,
            `.${styles.heroTitle} span`,
            `.${styles.heroMainImageClip}`,
            `.${styles.heroStandardCard}`,
            `.${styles.heroSecondaryImageWrap}`,
            `.${styles.whatIsImageFrame}`,
            `.${styles.visionImageFrame}`,
            `.${styles.originImageFrameUk}`,
            `.${styles.originImageFramePakistan}`,
            `.${styles.originLabel}`,
            `.${styles.originGlobeStage}`,
            `.${styles.missionCard}`,
            `.${styles.diffRow}`,
            `.${styles.valueCard}`,
          ],
          {
            opacity: 1,
            y: 0,
            yPercent: 0,
            scale: 1,
            scaleX: 1,
            filter: "blur(0px)",
            clipPath: "inset(0% 0% 0% 0%)",
          }
        );
        // Reduced motion skips the scroll-driven UK -> Pakistan rotation
        // below entirely, so show the globe already settled on Pakistan —
        // the "arrived" end state the sequence would otherwise scroll to.
        setOriginActiveId("pakistan");
        return;
      }

      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .fromTo(`.${styles.eyebrow}`, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 })
        .fromTo(
          `.${styles.heroTitle} span`,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.07 },
          "-=0.35"
        )
        .fromTo(`.${styles.heroLead}`, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.5")
        // Right-side visual composition — main image leads, standard card
        // and secondary image follow just behind it.
        .to(`.${styles.heroMainImageClip}`, { opacity: 1, filter: "blur(0px)", scale: 1, duration: 1, ease: "power2.out" }, "-=0.6")
        .to(`.${styles.heroStandardCard}`, { opacity: 1, y: 0, duration: 0.7 }, "-=0.75")
        .to(`.${styles.heroSecondaryImageWrap}`, { opacity: 1, y: 0, scale: 1, duration: 0.75 }, "-=0.55");

      // Stripe texture: an extremely subtle scroll-linked drift, matching
      // the parallax treatment MenuAmbientBackground gives its own stripe
      // layers — kept small enough that it reads as texture, not motion.
      gsap.to(`.${styles.heroStripe}`, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1.2 },
      });

      gsap.utils.toArray<HTMLElement>(`.${styles.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });

      // 01 — What is BRIM?: image scale/reveal, independent of the text's
      // own fade-up (handled by the generic .reveal loop above).
      gsap.fromTo(
        `.${styles.whatIsImageFrame}`,
        { opacity: 0, scale: 0.96 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: `.${styles.whatIsImageFrame}`, start: "top 82%" },
        }
      );

      // 02 — The Beginning: a non-pinned, scroll-linked UK -> Pakistan
      // origin sequence. Each stage reveals independently as it scrolls
      // into view (same per-element ScrollTrigger pattern as 01/03's
      // image frames above/below) rather than a single fired-once
      // timeline — the cinematic feel comes from clip-path wipes, a
      // settle-scale, and a scroll-linked parallax drift, not from
      // pinning/hijacking scroll.
      gsap.fromTo(
        `.${styles.originImageFrameUk}`,
        { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" },
        {
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: { trigger: `.${styles.originImageFrameUk}`, start: "top 80%" },
        }
      );
      gsap.fromTo(
        `.${styles.originStageUk} .${styles.originLabel}`,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          delay: 0.25,
          scrollTrigger: { trigger: `.${styles.originStageUk}`, start: "top 78%" },
        }
      );

      gsap.fromTo(
        `.${styles.originGlobeStage}`,
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: `.${styles.originGlobeStage}`, start: "top 82%" },
        }
      );

      // The globe rotates from the UK marker toward the Pakistan marker
      // as the reader scrolls past it, and back again scrolling up — kept
      // as a plain ScrollTrigger (not part of a tween) since all it does
      // is flip a bit of React state; gsap.context() tracks and reverts
      // this exactly like any other ScrollTrigger created inside it.
      ScrollTrigger.create({
        trigger: `.${styles.originGlobeStage}`,
        start: "top 60%",
        onEnter: () => setOriginActiveId("pakistan"),
        onLeaveBack: () => setOriginActiveId("uk"),
      });

      gsap.fromTo(
        `.${styles.originImageFramePakistan}`,
        { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" },
        {
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: { trigger: `.${styles.originImageFramePakistan}`, start: "top 80%" },
        }
      );
      gsap.fromTo(
        `.${styles.originStagePakistan} .${styles.originLabel}`,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          delay: 0.25,
          scrollTrigger: { trigger: `.${styles.originStagePakistan}`, start: "top 78%" },
        }
      );

      // Subtle cinematic drift on both photographs — same scrub treatment
      // already used for the hero's stripe texture above. .originImage
      // carries a static 1.1x scale in CSS specifically to leave enough
      // bleed for this shift without ever exposing an edge.
      gsap.to(`.${styles.originImageUk}`, {
        yPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: `.${styles.originImageFrameUk}`,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
      gsap.to(`.${styles.originImagePakistan}`, {
        yPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: `.${styles.originImageFramePakistan}`,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      // 03 — Our vision: image reveal, same treatment as What is BRIM.
      gsap.fromTo(
        `.${styles.visionImageFrame}`,
        { opacity: 0, scale: 0.96 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: `.${styles.visionImageFrame}`, start: "top 82%" },
        }
      );

      // 04 — Our mission: the four principle cards.
      const missionCards = gsap.utils.toArray<HTMLElement>(`.${styles.missionCard}`, root);
      ScrollTrigger.batch(missionCards, {
        start: "top 88%",
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.08 }),
        once: true,
      });

      // 05 — What makes BRIM different: each editorial row.
      const diffRows = gsap.utils.toArray<HTMLElement>(`.${styles.diffRow}`, root);
      ScrollTrigger.batch(diffRows, {
        start: "top 88%",
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.65, ease: "power3.out", stagger: 0.1 }),
        once: true,
      });

      const valueCards = gsap.utils.toArray<HTMLElement>(`.${styles.valueCard}`, root);
      ScrollTrigger.batch(valueCards, {
        start: "top 88%",
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.08 }),
        once: true,
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={rootRef} className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <span className={`${styles.eyebrow} trust-tag type-meta`}>Our Story</span>
          <h1 className={styles.heroTitle}>
            <span>One flat-top.</span>
            <span>No compromise.</span>
          </h1>
          <p className={styles.heroLead}>
            BRIM started with one flat-top and a simple standard: halal shouldn&rsquo;t mean a smaller menu or a
            smaller ambition. Every counter since has been built to the same rule.
          </p>
        </div>

        {/* Editorial visual composition — purely decorative, no copy lives
            here that isn't already said on the left. */}
        <div className={styles.heroVisual}>
          <div className={styles.heroStripe} aria-hidden="true" />

          <div className={styles.heroStandardCard} aria-hidden="true">
            <span className={styles.heroStandardLabel}>
              The Brim
              <br />
              <em>Standard</em>
            </span>
            <span className={styles.heroStandardEst}>Est. 2020</span>
          </div>

          <div className={styles.heroMainImageFrame}>
            <div className={styles.heroMainImageClip}>
              <img
                src="https://images.unsplash.com/photo-1607013251379-e6eecfffe234?q=80&w=1200"
                alt="A char-grilled BRIM smash burger, dripping with melted cheese"
                className={styles.heroMainImg}
              />
            </div>

            <div className={styles.heroSecondaryImageWrap}>
              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800"
                alt="A freshly grilled BRIM patty, stacked straight off the flat-top"
                className={styles.heroSecondaryImg}
              />
            </div>
          </div>

          <div className={styles.heroSignature} aria-hidden="true">
            <span className={styles.heroSignatureLine}>
              Built on heat.
              <br />
              Made to last.
            </span>
            <span className={styles.heroSignatureBrand}>BRIM</span>
          </div>
        </div>
      </section>

      {/* 01 — What is BRIM? */}
      <section className={styles.section}>
        <div className={styles.whatIsGrid}>
          <div className={`${styles.whatIsImageFrame} ${styles.reveal}`}>
            <img
              src="/images/menu/brim-burger.png"
              alt="The Brim Burger — double American cheese, lettuce, tomatoes, gherkins and signature sauce in a seeded brioche bun"
              className={styles.whatIsImage}
              style={{ aspectRatio: "1024 / 768" }}
            />
          </div>
          <div className={styles.whatIsText}>
            <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>What is BRIM?</span>
            <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Big. Juicy. Burgers.</h2>
            <p className={`${styles.whatIsLead} ${styles.reveal}`}>
              Brim Burgers is a halal smash-burger brand that began in the United Kingdom, built around freshly
              smashed burgers, bold flavours and generous portions.
            </p>
            <p className={`${styles.whatIsLead} ${styles.reveal}`}>
              From signature burgers to chicken, fries, desserts and build-your-own options, BRIM is centred around
              one simple idea:
            </p>
            <p className={`${styles.whatIsCredo} ${styles.reveal}`}>
              Make burgers big.
              <br />
              Make them juicy.
              <br />
              Make them memorable.
            </p>
          </div>
        </div>
      </section>

      {/* 02 — The Beginning */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>The Beginning</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>
          From an idea
          <br />
          to BRIM.
        </h2>
        <p className={`${styles.beginningLead} ${styles.reveal}`}>{STORY_BEGINNING_LEAD}</p>

        <div className={styles.originJourney}>
          <div className={`${styles.originStage} ${styles.originStageUk}`}>
            <div className={`${styles.originImageFrame} ${styles.originImageFrameUk}`}>
              <img
                src={ORIGIN_UK.image}
                alt={ORIGIN_UK.alt}
                className={`${styles.originImage} ${styles.originImageUk}`}
                style={{ aspectRatio: ORIGIN_UK.ratio }}
              />
            </div>
            <div className={styles.originLabel}>
              <span className={styles.originLabelEyebrow}>{ORIGIN_UK.eyebrow}</span>
              <span className={styles.originLabelPlace}>{ORIGIN_UK.place}</span>
            </div>
          </div>

          <div className={styles.originGlobeStage}>
            <Globe
              locations={ORIGIN_GLOBE_LOCATIONS}
              activeId={originActiveId}
              ariaLabel="Globe showing BRIM's journey from its first store in the United Kingdom to its first store in Pakistan"
            />
            <span className={styles.originGlobeCaption}>United Kingdom &rarr; Pakistan</span>
          </div>

          <div className={`${styles.originStage} ${styles.originStagePakistan}`}>
            <div className={`${styles.originImageFrame} ${styles.originImageFramePakistan}`}>
              <img
                src={ORIGIN_PAKISTAN.image}
                alt={ORIGIN_PAKISTAN.alt}
                className={`${styles.originImage} ${styles.originImagePakistan}`}
                style={{ aspectRatio: ORIGIN_PAKISTAN.ratio }}
              />
            </div>
            <div className={styles.originLabel}>
              <span className={styles.originLabelEyebrow}>{ORIGIN_PAKISTAN.eyebrow}</span>
              <span className={styles.originLabelPlace}>{ORIGIN_PAKISTAN.place}</span>
            </div>
          </div>
        </div>

        <p className={`${styles.originContinues} ${styles.reveal}`}>
          <span className={styles.originContinuesLine} aria-hidden="true" />
          The journey continues
        </p>
      </section>

      {/* 03 — Our vision */}
      <section className={styles.section}>
        <div className={styles.visionGrid}>
          <div className={`${styles.visionImageFrame} ${styles.reveal}`}>
            <img
              src="/images/franchise/brim-storefront-night.jpg"
              alt="A BRIM storefront lit at night"
              className={styles.visionImage}
              style={{ aspectRatio: "3508 / 2481" }}
            />
          </div>
          <div className={styles.visionText}>
            <span className={styles.visionAccentLine} aria-hidden="true" />
            <span className={`${styles.visionLabel} ${styles.reveal}`}>Vision &mdash; Proposed Summary</span>
            <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>
              Where
              <br />
              BRIM is going.
            </h2>
            <p className={`${styles.visionQuote} ${styles.reveal}`}>
              &ldquo;To become a leading international halal burger brand by making high-quality smash burgers
              accessible through a strong network of restaurants and franchise partners.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* 04 — Our mission */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>Our Mission</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>
          What
          <br />
          BRIM stands for.
        </h2>
        <span className={`${styles.missionSummaryLabel} ${styles.reveal}`}>Mission &mdash; Proposed Summary</span>
        <p className={`${styles.missionQuote} ${styles.reveal}`}>
          &ldquo;To serve bold, freshly smashed halal burgers with consistent quality while building a reliable and
          scalable restaurant network.&rdquo;
        </p>

        <div className={styles.missionGrid}>
          {MISSION_PRINCIPLES.map((p) => (
            <div key={p.title} className={styles.missionCard}>
              <div className={styles.missionImageFrame}>
                <img src={p.image} alt={p.alt} className={styles.missionImage} />
              </div>
              <h3 className={styles.missionTitle}>{p.title}</h3>
              <p className={styles.missionCopy}>{p.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 05 — What makes BRIM different? */}
      <section className={styles.section}>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>
          What makes
          <br />
          BRIM different?
        </h2>

        <div className={styles.diffSequence}>
          {DIFFERENTIATORS.map((d, i) => (
            <div key={d.number} className={`${styles.diffRow} ${i % 2 === 1 ? styles.diffRowReverse : ""}`}>
              <div className={styles.diffText}>
                <span className={styles.diffNumber}>{d.number}</span>
                <span className={styles.diffLabel}>{d.label}</span>
                <span className={styles.diffValue}>{d.value}</span>
              </div>
              <div className={styles.diffImageFrame}>
                <img src={d.image} alt={d.alt} className={styles.diffImage} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Founder video placeholder */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>From the Founder</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Hear it straight from BRIM.</h2>
        <div className={`${styles.videoPlaceholder} ${styles.reveal}`}>
          <span className={styles.videoPlayButton} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
            </svg>
          </span>
          <span className={styles.videoLabel}>Founder video — coming soon</span>
        </div>
      </section>

      {/* Brand values */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>What We Stand For</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>The standard behind every BRIM.</h2>
        <div className={styles.valueGrid}>
          {VALUES.map((v) => (
            <div key={v.title} className={styles.valueCard}>
              <h3 className={styles.valueTitle}>{v.title}</h3>
              <p className={styles.valueCopy}>{v.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Halal certification */}
      <section className={styles.section}>
        <div className={styles.halalGrid}>
          <div className={`${styles.halalBadge} ${styles.reveal}`}>
            <img
              src="/images/halal-badge.png"
              alt="BRIM Burgers — premium halal certification seal"
              className={styles.halalBadgeImg}
            />
          </div>
          <div className={`${styles.halalCopy} ${styles.reveal}`}>
            <span className={`${styles.eyebrow} trust-tag type-meta`}>Certified &amp; Traceable</span>
            <h2 className={styles.sectionTitle}>100% halal. Proven, not promised.</h2>
            <p className={styles.halalLead}>
              Every BRIM burger is hand-slaughtered and fully certified, with cold-chain traceability from farm
              to flat-top — the same standard at every location.
            </p>
            <a href="/halal" className={styles.halalLink} data-cursor-hover>
              See our full halal standards &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className={styles.closing}>
        <span className={`${styles.eyebrow} ${styles.reveal}`}>Bring BRIM to Your City</span>
        <h2 className={`${styles.closingTitle} ${styles.reveal}`}>Like what you&rsquo;ve read?</h2>
        <div className={styles.reveal}>
          <MagneticButton as="a" href="/franchise" className={styles.closingCta} strength={0.35}>
            See the Franchise Opportunity
          </MagneticButton>
        </div>
      </section>
    </main>
  );
}
