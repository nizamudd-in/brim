"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./FranchisePage.module.css";

const FORMATS = [
  { name: "Grab & Go", size: "600–650 sq.ft", price: "£165,000" },
  { name: "Classic", size: "1,000 sq.ft", price: "£229,900" },
  { name: "Signature", size: "1,350 sq.ft", price: "£272,600" },
  { name: "Flagship", size: "2,000 sq.ft", price: "£348,600" },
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

const REQUIREMENTS = [
  { title: "Management Capability", copy: "You don't need restaurant experience — we train you from day one. What we do need is someone who can run a team and hold a standard." },
  { title: "Business Acumen", copy: "A track record of making sound commercial decisions, whatever industry it was in." },
  { title: "Financial Standing", copy: "Capital to match your chosen format, plus working capital — funding guidance is available through major UK banks." },
];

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
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [budget, setBudget] = useState<string>("");
  const [timeline, setTimeline] = useState<string>("");
  const [experience, setExperience] = useState<string>("");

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
        .fromTo(`.${styles.statItem}`, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 }, "-=0.3");

      gsap.utils.toArray<HTMLElement>(`.${styles.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });

      const groups = [`.${styles.formatCard}`, `.${styles.benefit}`, `.${styles.timelineStep}`, `.${styles.reqCard}`];
      groups.forEach((sel) => {
        const els = gsap.utils.toArray<HTMLElement>(sel, root);
        if (!els.length) return;
        ScrollTrigger.batch(els, {
          start: "top 88%",
          onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.08 }),
          once: true,
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main ref={rootRef} className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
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
          <div className={styles.statItem}>
            <span className={styles.statValue}>9+</span>
            <span className={styles.statLabel}>UK Stores</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>From £165K</span>
            <span className={styles.statLabel}>Entry Investment</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>6%</span>
            <span className={styles.statLabel}>Total Ongoing Fees</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>~3 Yrs</span>
            <span className={styles.statLabel}>Projected Payback</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>100%</span>
            <span className={styles.statLabel}>Halal Certified</span>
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
          <div className={`${styles.whyCard} ${styles.reveal}`}>
            <h3 className={styles.whyTitle}>Proven, Not a One-Store Wonder</h3>
            <p className={styles.whyCopy}>Five years trading, zero brand failures, and a growing international footprint.</p>
          </div>
          <div className={`${styles.whyCard} ${styles.reveal}`}>
            <h3 className={styles.whyTitle}>Founder-Led, Not Corporate</h3>
            <p className={styles.whyCopy}>Direct access to leadership and fast decisions — UK investors back operators, not head offices.</p>
          </div>
          <div className={`${styles.whyCard} ${styles.reveal}`}>
            <h3 className={styles.whyTitle}>A Market That&rsquo;s Growing</h3>
            <p className={styles.whyCopy}>The UK halal food market is projected to more than double by 2034 — and 35% of non-Muslim customers already buy in.</p>
          </div>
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
      </section>

      {/* What BRIM does for you */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>What BRIM Does For You</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Everything but the doors.</h2>
        <div className={styles.benefitGrid}>
          {BENEFITS.map((b) => (
            <div key={b} className={styles.benefit}>
              <span className="trust-tag" />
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
              {openFaq === i && <p className={styles.faqAnswer}>{item.a}</p>}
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
          <form className={`${styles.form} ${styles.reveal}`} onSubmit={handleSubmit}>
            <div className={styles.formRow}>
              <label className={styles.formField}>
                <span>Full name</span>
                <input type="text" name="name" required />
              </label>
              <label className={styles.formField}>
                <span>Preferred city / territory</span>
                <input type="text" name="city" required />
              </label>
            </div>

            <div className={styles.formField}>
              <span>Budget range</span>
              <div className={styles.pillGroup}>
                {["£165K–£230K", "£230K–£350K", "£350K+", "Need funding guidance"].map((opt) => (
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

            <div className={styles.formField}>
              <span>Timeline</span>
              <div className={styles.pillGroup}>
                {["0–3 months", "3–6 months", "6–12 months"].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`${styles.pillOption} ${timeline === opt ? styles.pillOptionActive : ""}`}
                    onClick={() => setTimeline(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.formField}>
              <span>Restaurant experience?</span>
              <div className={styles.pillGroup}>
                {["Yes", "No — that's fine, we train you"].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`${styles.pillOption} ${experience === opt ? styles.pillOptionActive : ""}`}
                    onClick={() => setExperience(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.formRow}>
              <label className={styles.formField}>
                <span>Phone</span>
                <input type="tel" name="phone" required />
              </label>
              <label className={styles.formField}>
                <span>Email</span>
                <input type="email" name="email" required />
              </label>
            </div>

            <label className={styles.formField}>
              <span>Message (optional)</span>
              <textarea name="message" rows={3} />
            </label>

            <label className={styles.consent}>
              <input type="checkbox" required />
              <span>I consent to BRIM Burgers contacting me about franchise opportunities.</span>
            </label>

            <button type="submit" className={styles.submitButton} data-cursor-hover>
              Submit Enquiry
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
