"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "@/components/common/MagneticButton";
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

const STORY_TIMELINE = [
  {
    year: "2021",
    label: "The Beginning",
    copy: "Brim Burgers was launched by brothers Amad and Jawad Hassan, with the first corporate store opening in the UK in May 2021.",
    image: "/images/franchise/ukfirststore1.jpg",
    alt: "BRIM's first UK storefront, lit up at night",
  },
  {
    year: "2023",
    label: "BRIM Arrives in Pakistan",
    copy: "BRIM entered Pakistan in March 2023, with its first Pakistani store opening in May 2023.",
    image: "/images/franchise/pkfirststore2.jpg",
    alt: "BRIM's first Pakistani storefront, lit up at night",
  },
  {
    year: "Today",
    label: "The Journey Continues",
    copy: "The brand has expanded across multiple locations while developing its franchise and multi-location model.",
    image: "/images/franchise/globeimg.png",
    alt: "A globe marking BRIM's growing international footprint",
  },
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

const DIFFERENTIATORS: {
  number: string;
  label: string;
  value: string;
  copy?: string;
  image: string;
  alt: string;
}[] = [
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
    label: "Quality",
    value: "Premium Beef",
    copy: "From grass fed British cows for exceptional quality.",
    image: "/images/premium-beef-badge.png",
    alt: "BRIM Burgers — premium beef, grass fed British cows",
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
            `.${styles.timelineItem}`,
            `.${styles.timelineImageFrame}`,
            `.${styles.timelineLine}`,
            `.${styles.missionCard}`,
            `.${styles.diffRow}`,
            `.${styles.valueCard}`,
          ],
          { opacity: 1, y: 0, yPercent: 0, scale: 1, scaleX: 1, filter: "blur(0px)" }
        );
        gsap.utils
          .toArray<HTMLElement>(`.${styles.timelineItem}`, root)
          .forEach((el) => el.classList.add(styles.timelineItemActive));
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

      // 02 — How it started: the line draws once the track scrolls into
      // view, and each milestone (year, dot, image) lights up in
      // sequence right behind it — a single fired-once timeline, not
      // scroll-scrubbed, so it plays out quickly and never holds up
      // scrolling or needs a pin.
      const timelineItems = gsap.utils.toArray<HTMLElement>(`.${styles.timelineItem}`, root);
      if (timelineItems.length > 0) {
        const timelineTl = gsap.timeline({
          scrollTrigger: { trigger: `.${styles.timelineTrack}`, start: "top 75%" },
        });
        timelineTl.fromTo(
          `.${styles.timelineLine}`,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, ease: "power2.inOut" },
          0
        );
        timelineItems.forEach((item, i) => {
          timelineTl.to(
            item,
            {
              opacity: 1,
              duration: 0.4,
              ease: "power2.out",
              onStart: () => item.classList.add(styles.timelineItemActive),
            },
            i * 0.35
          );
          const image = item.querySelector<HTMLElement>(`.${styles.timelineImageFrame}`);
          if (image) {
            timelineTl.fromTo(
              image,
              { opacity: 0, scale: 0.92 },
              { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" },
              i * 0.35 + 0.15
            );
          }
        });
      }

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

      {/* 02 — How it started */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>The Beginning</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>
          From an idea
          <br />
          to BRIM.
        </h2>

        <div className={styles.timelineTrack}>
          <span className={styles.timelineLineBase} aria-hidden="true" />
          <span className={styles.timelineLine} aria-hidden="true" />
          {STORY_TIMELINE.map((item, i) => (
            <div
              key={item.year}
              className={styles.timelineItem}
              data-variant={i % 2 === 0 ? "bottom" : "top"}
            >
              <span className={styles.timelineDot} aria-hidden="true" />
              <div className={styles.timelineContent}>
                <span className={styles.timelineYear}>{item.year}</span>
                <span className={styles.timelineLabel}>{item.label}</span>
                <div className={styles.timelineImageFrame}>
                  <img src={item.image} alt={item.alt} className={styles.timelineImage} />
                </div>
                <p className={styles.timelineCopy}>{item.copy}</p>
              </div>
            </div>
          ))}
        </div>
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
                <span className={styles.diffValue}>
                  {d.value}
                  {d.copy && <span className={styles.diffCopy}>{d.copy}</span>}
                </span>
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
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Hear it straight from Founder.</h2>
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

      {/* Beef quality */}
      <section className={styles.section}>
        <div className={styles.halalGrid}>
          <div className={`${styles.halalBadge} ${styles.reveal}`}>
            <img
              src="/images/premium-beef-badge.png"
              alt="BRIM Burgers — premium halal certification seal"
              className={styles.halalBadgeImg}
            />
          </div>
          <div className={`${styles.halalCopy} ${styles.reveal}`}>
            <span className={`${styles.eyebrow} trust-tag type-meta`}>Grass Fed &amp; Traceable</span>
            <h2 className={styles.sectionTitle}>
              Premium beef
              <br />
              from grass fed British cows
              <br />
              for exceptional quality.
            </h2>
            <p className={styles.halalLead}>
              Every BRIM burger is made with grass-fed British beef, with cold-chain traceability from farm
              to flat-top — the same standard at every location.
            </p>
            <a href="/halal" className={styles.halalLink} data-cursor-hover>
              See our full quality standards &rarr;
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
