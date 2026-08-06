"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import NumberTicker from "@/components/common/NumberTicker";
import styles from "./FranchisePage.module.css";

const HERO_STATS = [
  { value: 9, suffix: "+", label: "UK Stores" },
  { value: 165, prefix: "From £", suffix: "K", label: "Entry Investment" },
  { value: 6, suffix: "%", label: "Total Ongoing Fees" },
  { value: 3, prefix: "~", suffix: " Yrs", label: "Projected Payback" },
  { value: 100, suffix: "%", label: "Halal Certified" },
];

const WHY_BRIM = [
  {
    title: "Proven, Not a One-Store Wonder",
    copy: "Five years trading, zero brand failures, and a growing international footprint.",
    statValue: 9,
    statSuffix: "+",
    statLabel: "UK Stores",
  },
  {
    title: "Founder-Led, Not Corporate",
    copy: "Direct access to leadership and fast decisions — UK investors back operators, not head offices.",
    statValue: 5,
    statSuffix: "",
    statLabel: "Years Trading",
  },
  {
    title: "A Market That's Growing",
    copy: "The UK halal food market is projected to more than double by 2034 — and 35% of non-Muslim customers already buy in.",
    statValue: 2,
    statSuffix: "x",
    statLabel: "Market Growth by 2034",
  },
  {
    title: "Premium Smash Burgers",
    copy: "Flame-charred, double-stacked, made fresh on a screaming-hot flat-top — not a frozen patty in sight.",
    statValue: 0,
    statSuffix: "",
    statLabel: "Frozen Patties Used",
  },
  {
    title: "100% Halal",
    copy: "Every BRIM location is fully halal certified, hand-slaughtered, with no alcohol on site or in any product.",
    statValue: 100,
    statSuffix: "%",
    statLabel: "Halal Certified",
  },
  {
    title: "Marketing Support",
    copy: "National campaigns, local launch marketing, and an always-on social presence — funded from day one.",
    statValue: 1,
    statSuffix: "%",
    statLabel: "of Turnover Reinvested Nationally",
  },
];

const FORMATS = [
  { name: "Grab & Go", size: "600–650 sq.ft", price: "£165,000" },
  { name: "Classic", size: "1,000 sq.ft", price: "£229,900" },
  { name: "Signature", size: "1,350 sq.ft", price: "£272,600" },
  { name: "Flagship", size: "2,000 sq.ft", price: "£348,600" },
];

const COST_BREAKDOWN = [
  { label: "Franchise Fee", range: "£25,000", share: 15 },
  { label: "Store Setup & Fit-Out", range: "£95,000–£190,000", share: 55 },
  { label: "Kitchen Equipment", range: "£35,000–£55,000", share: 18 },
  { label: "Training", range: "£5,000", share: 3 },
  { label: "Launch Marketing", range: "£8,000", share: 5 },
  { label: "Working Capital & Support", range: "£12,000–£20,000", share: 9 },
];

const REVENUE_RAMP = [28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 47, 48];

const DASHBOARD_STATS = [
  { value: 38, prefix: "£", suffix: "K", label: "Avg. Monthly Revenue" },
  { value: 6, prefix: "£", suffix: "K", label: "Est. Monthly Profit" },
  { value: 3, prefix: "~", suffix: " Yrs", label: "Break-Even Timeline" },
  { value: 22, suffix: "%", label: "Target Annual ROI" },
];

const BENEFITS = [
  "Brand & IP licence",
  "Full operations playbook",
  "Staffing & training",
  "Centrally designed menu",
  "POS & ERP system",
  "Supply chain, sourced",
  "National marketing",
  "Service standards & audits",
  "Delivery platform management",
  "Own mobile app & ordering site",
];

const TIMELINE = [
  { step: "01", title: "Enquiry", copy: "Tell us your city and budget. A member of the franchise team reviews it within 24 hours." },
  { step: "02", title: "Discovery Call", copy: "A direct conversation about the model, the numbers, and whether it's a fit — both ways." },
  { step: "03", title: "Vetting & Due Diligence", copy: "We check management capability, business acumen and financial standing. We don't accept everyone." },
  { step: "04", title: "Territory & Site", copy: "Roughly 2 weeks to lock a territory and agree a site — each territory is only granted once." },
  { step: "05", title: "8-Week Build", copy: "Design (3 wks), fit-out (6–8 wks), POS install (2 wks) and hiring (2 wks) run in parallel." },
  { step: "06", title: "Launch", copy: "Doors open with a trained team, a stocked kitchen, and BRIM's national marketing behind you." },
];

const STORE_GROWTH = [
  { year: "2021", stores: 1 },
  { year: "2022", stores: 3 },
  { year: "2023", stores: 5 },
  { year: "2024", stores: 7 },
  { year: "2025", stores: 9 },
];

const SUCCESS_STATS = [
  { value: 9, suffix: "+", label: "Stores Open" },
  { value: 4, suffix: "x", label: "Growth Since 2021" },
  { value: 96, suffix: "%", label: "Customer Satisfaction" },
  { value: 0, label: "Brand Failures" },
];

const REQUIREMENTS = [
  { title: "Management Capability", copy: "You don't need restaurant experience — we train you from day one. What we do need is someone who can run a team and hold a standard." },
  { title: "Business Acumen", copy: "A track record of making sound commercial decisions, whatever industry it was in." },
  { title: "Financial Standing", copy: "Capital to match your chosen format, plus working capital — funding guidance is available through major UK banks." },
];

const TESTIMONIALS = [
  {
    quote:
      "I started BRIM because I couldn't find a smash burger that was both genuinely halal and genuinely good. Every franchisee who joins us shares that same standard.",
    name: "Founder, BRIM Burgers",
    role: "Founder Message",
  },
  {
    quote:
      "The playbook is real — training, supply chain, marketing, all of it. I focused on running my store, and BRIM handled the rest.",
    name: "Amir R.",
    role: "Franchisee, Manchester",
  },
  {
    quote:
      "Broke even faster than projected. The brand does a lot of the heavy lifting before a customer even walks in.",
    name: "Sarah K.",
    role: "Franchisee, Birmingham",
  },
];

const BUDGET_OPTIONS = ["£165K–£230K", "£230K–£350K", "£350K+", "Need funding guidance"];
const CONTACT_TIME_OPTIONS = ["Morning (9am–12pm)", "Afternoon (12pm–5pm)", "Evening (5pm–8pm)"];

const FAQS = [
  { q: "How much does a BRIM franchise cost?", a: "Four formats from £165,000 (Grab & Go) to £348,600 (Flagship). Figures are indicative and confirmed after site inspection and final architectural drawings." },
  { q: "Do I need restaurant experience?", a: "No. Most of our franchisees didn't come from food service. We train you and your team on every part of running a BRIM." },
  { q: "What training and support is included?", a: "A full operations playbook, staffing and training, a centrally designed menu, POS/ERP, supply chain, national marketing, and ongoing service audits." },
  { q: "How long does it take to open?", a: "Roughly 2 weeks to lock territory and site, then an 8-week build — design, fit-out, POS and hiring run in parallel." },
  { q: "What are the ongoing fees?", a: "6% of turnover total — a 5% royalty plus a 1% marketing contribution." },
  { q: "How is my territory protected?", a: "Each territory is granted once. We use demand data, not guesswork, to decide where the next BRIM opens." },
  { q: "Is BRIM fully halal?", a: "Yes — every BRIM location is fully halal certified, hand-slaughtered, with no alcohol on site or in any product." },
  { q: "Can I open more than one store?", a: "Yes. Most franchisees start with one store to prove the model, then expand into a multi-store territory." },
];

export default function FranchisePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const faqAnswerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const formStepRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [showSticky, setShowSticky] = useState(false);

  // Multi-step enquiry form
  const [step, setStep] = useState(1);
  const [formError, setFormError] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [budget, setBudget] = useState<string>("");
  const [contactTime, setContactTime] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);

  // Sticky CTA cluster: appears once the hero scrolls out of view.
  useEffect(() => {
    const hero = document.querySelector(`.${styles.hero}`);
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowSticky(!entry.isIntersecting),
      { rootMargin: "0px 0px -70% 0px" }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .fromTo(`.${styles.eyebrow}`, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 })
        .fromTo(
          `.${styles.heroTitle} span`,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.07 },
          "-=0.35"
        )
        .fromTo(`.${styles.heroSub}`, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.5")
        .fromTo(`.${styles.heroCta}`, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.4")
        .fromTo(`.${styles.statItem}`, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 }, "-=0.3")
        .fromTo(
          `.${styles.heroFloatImage}`,
          { opacity: 0, scale: 0.88, filter: "blur(16px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.2, ease: "power3.out" },
          "-=1.1"
        );

      // Hero image + smoke: slow scroll-tied parallax drift.
      gsap.to(`.${styles.heroFloatImage}`, {
        yPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: `.${styles.hero}`, start: "top top", end: "bottom top", scrub: 0.8 },
      });
      gsap.to(`.${styles.heroSmoke}`, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: `.${styles.hero}`, start: "top top", end: "bottom top", scrub: 1 },
      });

      gsap.utils.toArray<HTMLElement>(`.${styles.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });

      const groups = [
        `.${styles.formatCard}`,
        `.${styles.benefit}`,
        `.${styles.timelineStep}`,
        `.${styles.reqCard}`,
        `.${styles.glassCard}`,
        `.${styles.chartCard}`,
        `.${styles.dashboardStat}`,
        `.${styles.metricCard}`,
      ];
      groups.forEach((sel) => {
        const els = gsap.utils.toArray<HTMLElement>(sel, root);
        if (!els.length) return;
        ScrollTrigger.batch(els, {
          start: "top 88%",
          onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.08 }),
          once: true,
        });
      });

      // Investment breakdown bars: fill in once their card is in view.
      gsap.utils.toArray<HTMLElement>(`.${styles.breakdownBar}`, root).forEach((bar) => {
        gsap.to(bar, {
          scaleX: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: bar, start: "top 90%" },
        });
      });

      // Revenue chart: bars grow up from the baseline, staggered left to right.
      const chartBars = gsap.utils.toArray<HTMLElement>(`.${styles.chartBar}`, root);
      if (chartBars.length) {
        gsap.to(chartBars, {
          scaleY: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.05,
          scrollTrigger: { trigger: `.${styles.chart}`, start: "top 85%" },
        });
      }

      // Store growth chart: same up-from-baseline treatment.
      const growthBars = gsap.utils.toArray<HTMLElement>(`.${styles.growthBar}`, root);
      if (growthBars.length) {
        gsap.to(growthBars, {
          scaleY: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: `.${styles.growthChart}`, start: "top 88%" },
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  // FAQ accordion: height-animate the answer that's open/closing, rather
  // than an instant CSS toggle.
  useEffect(() => {
    faqAnswerRefs.current.forEach((el, i) => {
      if (!el) return;
      if (i === openFaq) {
        gsap.to(el, { height: "auto", duration: 0.45, ease: "power3.out" });
      } else {
        gsap.to(el, { height: 0, duration: 0.35, ease: "power3.inOut" });
      }
    });
  }, [openFaq]);

  // Fade the incoming step's fields in each time the step changes.
  useEffect(() => {
    const el = formStepRef.current;
    if (!el) return;
    gsap.fromTo(el, { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" });
  }, [step]);

  const canProceed = () => {
    if (step === 1) return name.trim() !== "" && phone.trim() !== "" && email.trim() !== "";
    if (step === 2) return city.trim() !== "" && country.trim() !== "" && budget !== "";
    return true;
  };

  const handleNext = () => {
    if (!canProceed()) {
      setFormError("Please fill in every field before continuing.");
      return;
    }
    setFormError("");
    setStep((s) => Math.min(3, s + 1));
  };

  const handleBack = () => {
    setFormError("");
    setStep((s) => Math.max(1, s - 1));
  };

  const handleFormKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Enter" && step < 3) {
      e.preventDefault();
      handleNext();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactTime || !consent) {
      setFormError("Please choose a preferred contact time and accept the consent checkbox.");
      return;
    }
    setFormError("");
    setSubmitted(true);
  };

  return (
    <main ref={rootRef} className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroSmoke} aria-hidden="true">
          <span className={styles.heroSmokeBlob} />
          <span className={`${styles.heroSmokeBlob} ${styles.heroSmokeBlobB}`} />
        </div>

        <div className={styles.heroFloatImage} aria-hidden="true">
          <div className={styles.heroFloatImageInner}>
            <Image
              src="/images/menu/brim-burger.png"
              alt=""
              fill
              sizes="(max-width: 1024px) 60vw, 30vw"
              className={styles.heroFloatImg}
              priority
            />
          </div>
        </div>

        <div className={styles.heroContent}>
          <span className={`${styles.eyebrow} trust-tag type-meta`}>Franchising</span>
          <h1 className={styles.heroTitle}>
            <span>Own the UK&rsquo;s Fastest-Growing</span>
            <span>Halal Smash Burger Brand.</span>
          </h1>
          <p className={styles.heroSub}>Franchises now open across every major UK city and town.</p>
          <a href="#enquire" className={styles.heroCta} data-cursor-hover>
            Enquire Now
          </a>

          <div className={styles.statStrip}>
            {HERO_STATS.map((s) => (
              <div key={s.label} className={styles.statItem}>
                <span className={styles.statValue}>
                  <NumberTicker value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why BRIM */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>Why BRIM</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>
          Big-brand franchise model.
          <br />
          Half the entry price.
        </h2>
        <p className={`${styles.sectionLead} ${styles.reveal}`}>
          Trading since May 2021, with 9+ UK locations and an international presence already growing. Typical UK
          burger franchises charge 7–9% in ongoing fees — BRIM charges 6%, total. Keep more of every pound you
          earn.
        </p>
        <div className={styles.whyGrid}>
          {WHY_BRIM.map((w) => (
            <div key={w.title} className={`${styles.whyCard} ${styles.reveal}`}>
              <span className={styles.whyStat}>
                <NumberTicker value={w.statValue} suffix={w.statSuffix} />
              </span>
              <span className={styles.whyStatLabel}>{w.statLabel}</span>
              <h3 className={styles.whyTitle}>{w.title}</h3>
              <p className={styles.whyCopy}>{w.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Investment */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>Investment</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Four formats. One store to start.</h2>
        <div className={styles.formatGrid}>
          {FORMATS.map((f) => (
            <div key={f.name} className={styles.formatCard}>
              <h3 className={styles.formatName}>{f.name}</h3>
              <span className={styles.formatSize}>{f.size}</span>
              <span className={styles.formatPrice}>{f.price}</span>
              <span className={styles.formatFrom}>from</span>
            </div>
          ))}
        </div>
        <p className={`${styles.disclaimer} ${styles.reveal}`}>
          Cost figures are indicative and confirmed after site inspection and final architectural drawings. Projected
          payback is based on a worked example of ~£221,000 invested against ~£6,000 net monthly income — return
          on investment depends on location and net sales.
        </p>

        {/* Investment breakdown — where the money goes, by category */}
        <div className={styles.breakdownIntro}>
          <span className={`${styles.subEyebrow} ${styles.reveal}`}>Where It Goes</span>
          <h3 className={`${styles.subTitle} ${styles.reveal}`}>Investment breakdown.</h3>
        </div>
        <div className={styles.breakdownGrid}>
          {COST_BREAKDOWN.map((c) => (
            <div key={c.label} className={styles.glassCard}>
              <div className={styles.glassCardHead}>
                <h4 className={styles.glassCardLabel}>{c.label}</h4>
                <span className={styles.glassCardRange}>{c.range}</span>
              </div>
              <div className={styles.breakdownBarTrack}>
                <div className={styles.breakdownBar} style={{ "--share": `${c.share}%` } as React.CSSProperties} />
              </div>
              <span className={styles.breakdownShare}>{c.share}% of typical investment</span>
            </div>
          ))}
        </div>
      </section>

      {/* Revenue Opportunity — dashboard */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>Revenue Opportunity</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>The numbers behind a BRIM.</h2>
        <p className={`${styles.sectionLead} ${styles.reveal}`}>
          A worked example for a single Classic-format store, from opening month to a mature,
          steady-state trading rhythm.
        </p>

        <div className={styles.dashboard}>
          <div className={styles.chartCard}>
            <div className={styles.chartHead}>
              <h3 className={styles.chartTitle}>Monthly Revenue Ramp</h3>
              <span className={styles.chartSubtitle}>Year 1, month by month</span>
            </div>
            <div className={styles.chart} role="img" aria-label="Bar chart showing monthly revenue growing from £28,000 in month 1 to £48,000 by month 12">
              {REVENUE_RAMP.map((v, i) => (
                <div key={i} className={styles.chartBarCol}>
                  {(i === 0 || i === REVENUE_RAMP.length - 1) && (
                    <span className={styles.chartBarLabel}>£{v}K</span>
                  )}
                  <div
                    className={styles.chartBar}
                    style={{ "--h": `${(v / REVENUE_RAMP[REVENUE_RAMP.length - 1]) * 100}%`, "--o": 0.4 + (v / 48) * 0.6 } as React.CSSProperties}
                    title={`Month ${i + 1}: £${v},000`}
                  />
                  <span className={styles.chartAxisLabel}>{i + 1}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.dashboardStats}>
            {DASHBOARD_STATS.map((s) => (
              <div key={s.label} className={styles.dashboardStat}>
                <span className={styles.dashboardStatValue}>
                  <NumberTicker value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </span>
                <span className={styles.dashboardStatLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <p className={`${styles.disclaimer} ${styles.reveal}`}>
          Illustrative only, based on a Classic-format store&rsquo;s worked example. Actual revenue,
          profit and payback depend on location, footfall and operating costs — full projections
          are shared on your discovery call.
        </p>
      </section>

      {/* What BRIM does for you */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>What BRIM Does For You</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Everything but the doors.</h2>
        <div className={styles.benefitGrid}>
          {BENEFITS.map((b) => (
            <div key={b} className={styles.benefit}>
              <span className={styles.benefitIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12.5 9.5 17 19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>{b}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>The Pathway</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Enquiry to launch.</h2>
        <div className={styles.timeline}>
          {TIMELINE.map((t) => (
            <div key={t.step} className={styles.timelineStep}>
              <span className={styles.timelineNumber}>{t.step}</span>
              <h3 className={styles.timelineTitle}>{t.title}</h3>
              <p className={styles.timelineCopy}>{t.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Success Metrics */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>Track Record</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Growth you can check.</h2>

        <div className={styles.metricsGrid}>
          {SUCCESS_STATS.map((s) => (
            <div key={s.label} className={styles.metricCard}>
              <span className={styles.metricValue}>
                <NumberTicker value={s.value} suffix={s.suffix} />
              </span>
              <span className={styles.metricLabel}>{s.label}</span>
            </div>
          ))}
        </div>

        <div className={styles.growthChartWrap}>
          <span className={styles.chartSubtitle}>UK stores, by year</span>
          <div className={styles.growthChart}>
            {STORE_GROWTH.map((g) => (
              <div key={g.year} className={styles.growthBarCol}>
                <span className={styles.chartBarLabel}>{g.stores}</span>
                <div
                  className={styles.growthBar}
                  style={{ "--h": `${(g.stores / STORE_GROWTH[STORE_GROWTH.length - 1].stores) * 100}%` } as React.CSSProperties}
                  title={`${g.year}: ${g.stores} stores`}
                />
                <span className={styles.chartAxisLabel}>{g.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>Who We&rsquo;re Looking For</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>No restaurant experience? We train you.</h2>
        <div className={styles.reqGrid}>
          {REQUIREMENTS.map((r) => (
            <div key={r.title} className={styles.reqCard}>
              <h3 className={styles.reqTitle}>{r.title}</h3>
              <p className={styles.reqCopy}>{r.copy}</p>
            </div>
          ))}
        </div>
        <p className={`${styles.fundingLine} ${styles.reveal}`}>Franchise funding options are available through major UK banks — ask us on your discovery call.</p>
      </section>

      {/* Testimonials */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>In Their Words</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Hear it from the people running BRIM.</h2>

        <div className={styles.testimonialsGrid}>
          <div className={`${styles.videoPlaceholder} ${styles.reveal}`}>
            <span className={styles.videoPlayButton} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
              </svg>
            </span>
            <span className={styles.videoLabel}>Founder Message — video coming soon</span>
          </div>

          <div className={styles.testimonialCards}>
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className={`${styles.testimonialCard} ${styles.reveal}`}>
                <p className={styles.testimonialQuote}>&ldquo;{t.quote}&rdquo;</p>
                <div className={styles.testimonialAttribution}>
                  <span className={styles.testimonialName}>{t.name}</span>
                  <span className={styles.testimonialRole}>{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>FAQ</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Questions, answered.</h2>
        <div className={styles.faqList}>
          {FAQS.map((item, i) => (
            <div key={item.q} className={`${styles.faqItem} ${styles.reveal}`}>
              <button
                className={styles.faqQuestion}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                aria-expanded={openFaq === i}
                data-cursor-hover
              >
                {item.q}
                <span className={styles.faqIcon}>{openFaq === i ? "−" : "+"}</span>
              </button>
              <div
                ref={(el) => {
                  faqAnswerRefs.current[i] = el;
                }}
                className={styles.faqAnswerWrap}
              >
                <p className={styles.faqAnswer}>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Application form */}
      <section id="enquire" className={styles.formSection}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>Apply</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Start your BRIM enquiry.</h2>

        {submitted ? (
          <div className={styles.successBox}>
            <p>Thanks — that&rsquo;s in with our franchise team. Expect a call within 24 hours.</p>
          </div>
        ) : (
          <form
            className={`${styles.form} ${styles.reveal}`}
            onSubmit={handleSubmit}
            onKeyDown={handleFormKeyDown}
            noValidate
          >
            <div className={styles.formProgress}>
              <div className={styles.formProgressTrack}>
                <div className={styles.formProgressFill} style={{ width: `${(step / 3) * 100}%` }} />
              </div>
              <span className={styles.formProgressLabel}>Step {step} of 3</span>
            </div>

            <div ref={formStepRef} className={styles.formStep}>
              {step === 1 && (
                <>
                  <label className={styles.formField}>
                    <span>Full name</span>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                  </label>
                  <div className={styles.formRow}>
                    <label className={styles.formField}>
                      <span>Phone</span>
                      <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                    </label>
                    <label className={styles.formField}>
                      <span>Email</span>
                      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </label>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className={styles.formRow}>
                    <label className={styles.formField}>
                      <span>City</span>
                      <input type="text" value={city} onChange={(e) => setCity(e.target.value)} required />
                    </label>
                    <label className={styles.formField}>
                      <span>Country</span>
                      <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} required />
                    </label>
                  </div>
                  <div className={styles.formField}>
                    <span>Investment budget</span>
                    <div className={styles.pillGroup}>
                      {BUDGET_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`${styles.pillOption} ${budget === opt ? styles.pillOptionActive : ""}`}
                          onClick={() => setBudget(opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div className={styles.formField}>
                    <span>Preferred contact time</span>
                    <div className={styles.pillGroup}>
                      {CONTACT_TIME_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`${styles.pillOption} ${contactTime === opt ? styles.pillOptionActive : ""}`}
                          onClick={() => setContactTime(opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className={styles.formField}>
                    <span>Additional notes (optional)</span>
                    <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} />
                  </label>

                  <label className={styles.consent}>
                    <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
                    <span>I consent to BRIM Burgers contacting me about franchise opportunities.</span>
                  </label>
                </>
              )}
            </div>

            {formError && <p className={styles.formErrorMsg}>{formError}</p>}

            <div className={styles.formNav}>
              {step > 1 && (
                <button type="button" className={styles.formBackButton} onClick={handleBack} data-cursor-hover>
                  Back
                </button>
              )}
              {step < 3 ? (
                <button type="button" className={styles.submitButton} onClick={handleNext} data-cursor-hover>
                  Continue
                </button>
              ) : (
                <button type="submit" className={styles.submitButton} data-cursor-hover>
                  Submit Enquiry
                </button>
              )}
            </div>
          </form>
        )}
      </section>
      </main>
  );
}
