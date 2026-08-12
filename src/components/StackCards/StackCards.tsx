"use client";

import React, { useEffect, useRef } from "react";
import styles from "./StackCards.module.css";
import gsap from "gsap";

interface StackCardData {
  id: number;
  title: string[];
  description: string[];
  smallLine: string;
  image: string;
  // Scoped to this one scene: a smaller, serif, generously-spaced treatment
  // that sits low in the frame so it never overlaps the BRIM sign baked
  // into this particular photograph. Every other card keeps the default
  // large display-type treatment untouched.
  editorial?: boolean;
}

const STACK_CARDS: StackCardData[] = [
  {
    id: 1,
    title: ["THE BURGER", "DONE DIFFERENT."],
    description: [
      "Forget everything you think you know about burgers.",
      "Smashed fresh to order.\nCrisp edges. Juicy centres.\nPremium ingredients.\nBuilt with purpose.",
    ],
    smallLine: "BIG. JUICY. BURGERS.",
    image: "/images/home/burger-hero.png",
  },
  {
    id: 2,
    title: ["NOTHING BEATS A", "BRIM DINER."],
    description: [
      "Pull up a seat.\nTake your time.\nWatch it being made right in front of you.",
      "A place to eat, pause,\nand enjoy the moment.",
    ],
    smallLine: "COME IN. STAY A WHILE.",
    image: "/images/home/diner-interior.png",
  },
  {
    id: 3,
    title: ["WHY", "HIDE IT?"],
    description: [
      "Our kitchen is right in front of you.",
      "Freshly smashed patties.\nCrisp ingredients.\nMelty cheese.\nSignature sauces.\nMade fresh, every day.",
    ],
    smallLine: "WHAT YOU SEE IS WHAT YOU GET.",
    image: "/images/home/open-kitchen.png",
  },
  {
    id: 4,
    title: ["SMASHED.", "SEARED.", "STACKED."],
    description: [
      "Every patty starts fresh.\nEvery edge gets that perfect sear.\nEvery layer has a purpose.",
      "No shortcuts.\nNo hiding behind the hype.",
    ],
    smallLine: "JUST BIG. JUICY. BURGERS.",
    image: "/images/home/storefront-night.png",
    editorial: true,
  },
  {
    id: 5,
    title: ["MORE THAN", "A BURGER."],
    description: [
      "Dark. Bold. Uncompromising.",
      "A modern take on the classic burger joint—\nbuilt around great food,\ngreat spaces,\nand an experience worth remembering.",
    ],
    smallLine: "WELCOME TO BRIM.",
    image: "/images/home/diner-with-burger.png",
  },
  {
    id: 6,
    title: ["BIG.", "JUICY.", "BRIM."],
    description: ["Made fresh.\nMade bold.\nMade right."],
    smallLine: "YOUR NEXT BURGER STARTS HERE.",
    image: "/images/home/burger-signature.png",
  },
];

export const createTimeline = (
  container: HTMLElement,
  cards: HTMLElement[]
) => {
  // Set initial states for cards after the first one
  cards.slice(1).forEach((card) => {
    gsap.set(card, { yPercent: 100 });
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top top",
      end: `+=${(cards.length - 1) * 100}%`,
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
    },
  });

  cards.forEach((card, idx) => {
    if (idx === 0) return;

    const prevCard = cards[idx - 1];
    const prevOverlay = prevCard.querySelector(`.${styles.cardOverlay}`);
    const timeIndex = idx - 1;

    // Slide up current card
    tl.to(
      card,
      {
        yPercent: 0,
        ease: "none",
      },
      timeIndex
    )
      // Scale down previous card slightly
      .to(
        prevCard,
        {
          scale: 0.9,
          yPercent: -10, // Slight parallax offset
          ease: "none",
        },
        timeIndex
      )
      // Dim previous card
      .to(
        prevOverlay,
        {
          opacity: 0.6,
          ease: "none",
        },
        timeIndex
      );

    // If there is an even older card, scale it down more
    if (idx > 1) {
      const olderCard = cards[idx - 2];
      tl.to(
        olderCard,
        {
          scale: 0.82,
          yPercent: -18,
          ease: "none",
        },
        timeIndex
      );
    }
  });

  return tl;
};

function TextLines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {line}
          {i < lines.length - 1 && <br />}
        </React.Fragment>
      ))}
    </>
  );
}

export default function StackCards() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    const cards = cardsRef.current;

    if (!container || cards.length === 0) return;

    const ctx = gsap.context(() => {
      createTimeline(container, cards);
    }, container);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section id="section-brim-experience" ref={containerRef} className={styles.pinContainer} aria-label="The BRIM experience">
      <div className={styles.cardsWrapper}>
        {STACK_CARDS.map((card, idx) => (
          <div
            key={card.id}
            ref={(el) => {
              if (el) cardsRef.current[idx] = el;
            }}
            className={styles.card}
          >
            <img src={card.image} alt="" className={styles.cardImage} loading="lazy" />
            <div className={styles.cardOverlay} />
            <div className={`${styles.cardContent} ${card.editorial ? styles.cardContentEditorial : ""}`}>
              <h2
                className={
                  card.editorial ? styles.cardTitleEditorial : `${styles.cardTitle} type-heading`
                }
              >
                <TextLines lines={card.title} />
              </h2>
              {card.description.map((paragraph, pi) => (
                <p
                  key={pi}
                  className={
                    card.editorial ? styles.cardDescriptionEditorial : `${styles.cardDescription} type-body`
                  }
                >
                  <TextLines lines={paragraph.split("\n")} />
                </p>
              ))}
              <span
                className={`${styles.cardSmallLine} type-meta ${card.editorial ? styles.cardSmallLineEditorial : ""}`}
              >
                {card.smallLine}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
