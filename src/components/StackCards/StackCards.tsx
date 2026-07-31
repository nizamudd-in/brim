"use client";

import React, { useEffect, useRef } from "react";
import styles from "./StackCards.module.css";
import gsap from "gsap";

interface StackCardData {
  id: number;
  number: string;
  title: string;
  description: string;
  image: string;
}

const STACK_CARDS: StackCardData[] = [
  {
    id: 1,
    number: "01",
    title: "The BRIM Classic",
    description: "Double smashed patties, aged cheddar, pickles, house sauce, toasted brioche. The one that started it all.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000",
  },
  {
    id: 2,
    number: "02",
    title: "Smoky Harissa Melt",
    description: "House harissa mayo, caramelised onions, and a blanket of smoked gouda over a charred smash patty.",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=1000",
  },
  {
    id: 3,
    number: "03",
    title: "Garden Za'atar Stack",
    description: "Crisp lettuce, heirloom tomato, and a za'atar-spiced patty finished with a lemon-herb drizzle.",
    image: "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?q=80&w=1000",
  },
  {
    id: 4,
    number: "04",
    title: "The BRIM Stacker",
    description: "Triple smashed patties, triple cheese, crispy onions, every sauce on the menu. Bring an appetite.",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=1000",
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
    <section id="section-menu" ref={containerRef} className={styles.pinContainer} aria-label="The BRIM menu">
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
            <div className={styles.cardContent}>
              <div className={styles.cardMeta}>
                <span className="type-meta">{card.number}</span>
                <span className={`${styles.trustTag} trust-tag type-meta`}>100% Halal</span>
              </div>
              <h2 className={`${styles.cardTitle} type-heading`}>{card.title}</h2>
              <p className={`${styles.cardDescription} type-body`}>{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
