"use client";

import React, { useEffect, useRef } from "react";
import styles from "./StackCards.module.css";
import gsap from "gsap";

interface StackCardData {
  id: number;
  tag: string;
  title: string;
  description: string;
  image: string;
  className: string;
}

const STACK_CARDS: StackCardData[] = [
  {
    id: 1,
    tag: "The Signature",
    title: "Barakah Classic",
    description: "Double smashed patties, aged cheddar, pickles, and secret sauce between a toasted brioche bun. The one that started it all.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000",
    className: styles.card1,
  },
  {
    id: 2,
    tag: "For The Bold",
    title: "Smoky Harissa Melt",
    description: "House harissa mayo, caramelized onions, and a blanket of smoked gouda over a charred smash patty.",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=1000",
    className: styles.card2,
  },
  {
    id: 3,
    tag: "Farm Fresh",
    title: "Garden Za'atar Stack",
    description: "Crisp lettuce, heirloom tomato, and a za'atar-spiced patty finished with a lemon-herb drizzle.",
    image: "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?q=80&w=1000",
    className: styles.card3,
  },
  {
    id: 4,
    tag: "The Feast",
    title: "Barakah Stacker Trio",
    description: "Triple smashed patties, triple cheese, crispy onions, and every sauce on the menu. Bring an appetite.",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=1000",
    className: styles.card4,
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
    <section
      ref={containerRef}
      className={styles.pinContainer}
      aria-label="The Barakah Smash Menu"
    >
      <div className={styles.cardsWrapper}>
        {STACK_CARDS.map((card, idx) => (
          <div
            key={card.id}
            ref={(el) => {
              if (el) cardsRef.current[idx] = el;
            }}
            className={`${styles.card} ${card.className}`}
          >
            <img
              src={card.image}
              alt=""
              className={styles.cardImage}
              loading="lazy"
            />
            <div className={styles.cardOverlay} />
            <div className={styles.cardGradient} />
            <div className={styles.cardContent}>
              <span className={styles.cardTag}>{card.tag}</span>
              <h2 className={styles.cardTitle}>{card.title}</h2>
              <p className={styles.cardDescription}>{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
