"use client";

import React, { useEffect, useRef, useState } from "react";
import { getWhatsAppNumber } from "@/lib/whatsapp";
import FranchiseHero from "./FranchiseHero";
import FranchiseVideo from "./FranchiseVideo";
import WhatAreYouBuying from "./WhatAreYouBuying";
import WhyBrim from "./WhyBrim";
import StoreFormats from "./StoreFormats";
import InvestmentFlow from "./InvestmentFlow";
import FranchiseModel from "./FranchiseModel";
import ScrollPlayVideo from "./ScrollPlayVideo";
import StoreDevelopmentTimeline from "./StoreDevelopmentTimeline";
import UKLocations from "./UKLocations";
import GlobalExpansion from "./GlobalExpansion";
import TerritorySection from "./TerritorySection";
import WhyPartner from "./WhyPartner";
import FAQSection from "./FAQSection";
import BrandMoment from "./BrandMoment";
import FranchiseApplication from "./FranchiseApplication";
import WhatsAppCTA from "./WhatsAppCTA";
import FinalCTA from "./FinalCTA";
import styles from "./FranchisePage.module.css";

const WHATSAPP_MESSAGE = encodeURIComponent("Hi BRIM, I'm interested in becoming a franchisee.");
const WHATSAPP_HREF = `https://wa.me/${getWhatsAppNumber()}?text=${WHATSAPP_MESSAGE}`;

/**
 * Composes the rebuilt Franchise page from its section components (see
 * ./shared.module.css for the shared editorial primitives, and
 * src/lib/franchise/content.ts for the data every section reads from).
 *
 * No genuine testimonial/franchisee-partner material was supplied, so a
 * Testimonial/Proof section is intentionally not rendered here rather than
 * displaying a fabricated quote — see the implementation report for the
 * full list of sourcing decisions.
 */
export default function FranchisePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  // Floating sticky WhatsApp CTA — visible once the hero has scrolled past.
  useEffect(() => {
    const hero = rootRef.current?.querySelector("#hero");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => setShowSticky(!entry.isIntersecting), {
      rootMargin: "-10% 0px 0px 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <main ref={rootRef} className={styles.page}>
      <FranchiseHero />
      <FranchiseVideo />
      <WhatAreYouBuying />
      <WhyBrim />
      <StoreFormats />
      <InvestmentFlow />
      <FranchiseModel />
      <ScrollPlayVideo
        webmSrc="/videos/836886219646533_1786454349.webm"
        mp4Src="/videos/836886219646533_1786454349.mp4"
        webmSrcMobile="/videos/836886219646533_1786454349-720.webm"
        mp4SrcMobile="/videos/836886219646533_1786454349-720.mp4"
        poster="/videos/836886219646533_1786454349-poster.webp"
        ariaLabel="The BRIM franchise support system"
      />
      <StoreDevelopmentTimeline />
      <UKLocations />
      <GlobalExpansion />
      <TerritorySection />
      <WhyPartner />
      <FAQSection />
      <BrandMoment />
      <FranchiseApplication />
      <WhatsAppCTA />
      <FinalCTA />

      {/* Floating sticky WhatsApp CTA */}
      <div className={`${styles.stickyCta} ${showSticky ? styles.stickyCtaVisible : ""}`}>
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.stickyCtaButton}
          aria-label="Chat with BRIM on WhatsApp"
          data-cursor-hover
        >
          <span className={styles.stickyCtaIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 3.5a8.5 8.5 0 0 0-7.35 12.77L3.5 20.5l4.36-1.13A8.5 8.5 0 1 0 12 3.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M8.7 8.4c.2-.45.4-.46.6-.47h.5c.16 0 .38-.06.6.46.22.53.75 1.83.82 1.96.07.14.11.3.02.48-.09.18-.14.3-.28.46-.14.16-.29.36-.42.48-.14.14-.28.28-.12.55.16.28.72 1.19 1.55 1.93 1.06.95 1.96 1.24 2.24 1.38.28.14.44.12.6-.07.16-.19.7-.81.88-1.09.18-.28.36-.23.6-.14.25.09 1.58.75 1.85.88.27.14.45.2.52.32.07.12.07.68-.16 1.34-.23.66-1.33 1.26-1.85 1.34-.47.07-1.06.1-1.72-.11a15.6 15.6 0 0 1-1.56-.58c-2.75-1.19-4.55-3.95-4.69-4.13-.14-.18-1.12-1.49-1.12-2.84 0-1.35.71-2.01.96-2.29Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className={styles.stickyCtaLabel}>Chat with BRIM</span>
        </a>
      </div>
    </main>
  );
}
