"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import MagneticButton from "@/components/common/MagneticButton";
import { PRODUCTS } from "@/lib/products";
import styles from "./MenuFinale.module.css";

gsap.registerPlugin(ScrollTrigger);

const GALLERY_IDS = [
  "brim-burger",
  "curly-fries",
  "classic-shakes",
  "big-juicy-sando",
  "brim-brownie-special",
  "classic-hot-dog",
  "cheesy-tots",
  "brim-maniac",
];

const gallery = GALLERY_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
  (p): p is (typeof PRODUCTS)[number] => Boolean(p)
);

const FOOTER_LINKS = [
  { label: "Menu", href: "/menu" },
  { label: "Halal", href: "/halal" },
  { label: "Restaurant Locator", href: "/locations" },
  { label: "Franchising", href: "/franchise" },
];

const SOCIALS = [
  {
    label: "Instagram",
    icon: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="17" cy="7" r="1" fill="currentColor" />
      </>
    ),
  },
  {
    label: "TikTok",
    icon: (
      <path
        d="M14 3.5c.4 2.1 1.9 3.6 4 3.9v2.7c-1.5 0-2.9-.5-4-1.3v6.1a5.1 5.1 0 1 1-4.4-5.1v2.7a2.4 2.4 0 1 0 1.8 2.4V3.5H14Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: "Facebook",
    icon: (
      <path
        d="M14.5 8.5h2V5.8h-2.2c-2 0-3.3 1.3-3.3 3.4v1.8H9v2.7h2v6.8h2.7v-6.8h2.2l.4-2.7h-2.6V9.4c0-.6.3-.9.8-.9Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    ),
  },
];

export default function MenuFinale() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        `.${styles.galleryItem}`,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.05,
          clearProps: "transform",
          scrollTrigger: { trigger: root, start: "top 90%" },
        }
      );

      gsap.fromTo(
        `.${styles.reveal}`,
        { opacity: 0, y: 24, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: root, start: "top 80%" },
        }
      );

      gsap.fromTo(
        `.${styles.footerCol}`,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: `.${styles.footerMain}`, start: "top 92%" },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="menu-finale" className={styles.finale}>
      <div className={styles.gallery} aria-hidden="true">
        {gallery.map((p) => (
          <div key={p.id} className={styles.galleryItem}>
            <Image src={p.image} alt="" fill sizes="180px" className={styles.galleryImage} />
          </div>
        ))}
      </div>

      <div className={styles.inner}>
        <span className={`${styles.eyebrow} ${styles.reveal}`}>Craving More?</span>
        <h2 className={`${styles.heading} ${styles.reveal}`}>Still Hungry?</h2>
        <p className={`${styles.copy} ${styles.reveal}`}>
          Every burger, smashed fresh and made to order — 100% halal, every single time.
          Find your nearest BRIM or start your order now.
        </p>

        <div className={`${styles.ctaRow} ${styles.reveal}`}>
          <MagneticButton
            className={styles.primaryCta}
            ariaLabel="Order now"
            strength={0.4}
            onClick={() => document.getElementById("menu-hero")?.scrollIntoView({ behavior: "smooth" })}
          >
            Order Now
            <span className={styles.ctaArrow} aria-hidden="true">&rarr;</span>
          </MagneticButton>
          <MagneticButton
            className={styles.secondaryCta}
            as="a"
            href="/locations"
            ariaLabel="Find your nearest BRIM"
            strength={0.4}
          >
            Find Nearest BRIM
            <span className={styles.ctaArrow} aria-hidden="true">&rarr;</span>
          </MagneticButton>
        </div>

        <p className={`${styles.franchiseTeaser} ${styles.reveal}`}>
          Interested in bringing BRIM to your area?{" "}
          <Link href="/franchise" className={styles.franchiseTeaserLink} data-cursor-hover>
            Explore Franchise Opportunity &rarr;
          </Link>
        </p>
      </div>

      {/* ---------------------------------------------------------- */}
      {/* Full footer: branding, hours, quick links, socials          */}
      {/* ---------------------------------------------------------- */}
      <div className={styles.footer}>
        <span className={styles.footerBgWord} aria-hidden="true">BRIM</span>
        <div className={styles.stripes} aria-hidden="true" />

        <div className={styles.smoke} aria-hidden="true">
          <span className={styles.smokeBlob} />
        </div>

        <div className={styles.footerMain}>
          <div className={`${styles.footerCol} ${styles.footerBrandCol}`}>
            <span className={styles.footerWordmark}>BRIM</span>
            <p className={styles.footerTagline}>
              Smash burgers, done right — flame-charred flat-top flavour, 100% halal, every
              single time.
            </p>
            <span className={`trust-tag ${styles.halalCert}`}>Halal Certified</span>

            <div className={styles.socialRow}>
              {SOCIALS.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  className={styles.socialButton}
                  aria-label={s.label}
                  data-cursor-hover
                >
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.socialIcon}>
                    {s.icon}
                  </svg>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.footerCol}>
            <h3 className={styles.footerColTitle}>Quick Links</h3>
            <ul className={styles.footerLinks}>
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`${styles.footerLink} link-underline`} data-cursor-hover>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footerCol}>
            <h3 className={styles.footerColTitle}>Opening Hours</h3>
            <p className={styles.footerText}>
              Monday &ndash; Sunday
              <br />
              11:00 &ndash; 23:00
            </p>
          </div>

          <div className={styles.footerCol}>
            <h3 className={styles.footerColTitle}>Visit Us</h3>
            <p className={styles.footerText}>Locations across the UK.</p>
            <Link href="/locations" className={`${styles.footerLink} link-underline`} data-cursor-hover>
              Find your nearest BRIM &rarr;
            </Link>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span className={styles.footerCopy}>
            &copy; {new Date().getFullYear()} BRIM Burgers. All rights reserved.
          </span>
        </div>
      </div>
    </section>
  );
}
