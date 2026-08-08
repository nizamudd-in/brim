"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import MagneticButton from "@/components/common/MagneticButton";
import styles from "./FranchisePage.module.css";

const WHATSAPP_NUMBER = "441234567890";
const WHATSAPP_MESSAGE = encodeURIComponent("Hi BRIM, I'm interested in becoming a franchisee.");
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

const WHY_BRIM = [
  {
    title: "Premium Brand",
    copy: "A flame-charred, double-stacked smash burger built on an editorial, premium identity — not a generic takeaway.",
  },
  {
    title: "100% Halal",
    copy: "Every BRIM location is fully halal certified, hand-slaughtered, with no alcohol on site or in any product.",
  },
  {
    title: "Proven Operations",
    copy: "A tested playbook covering kitchen flow, service standards and the day-to-day running of a BRIM store.",
  },
  {
    title: "Training & Support",
    copy: "Hands-on training for you and your team, from opening week through ongoing operation.",
  },
  {
    title: "Marketing Support",
    copy: "National brand campaigns and local launch marketing to bring customers through your doors.",
  },
  {
    title: "Store Launch Support",
    copy: "Guidance through design, fit-out and opening, so your launch matches the BRIM standard from day one.",
  },
];

const INVESTMENT_CATEGORIES = ["Franchise Fee", "Store Setup", "Equipment", "Training", "Marketing", "Opening Support"];

const WHAT_YOU_GET = [
  "BRIM brand assets",
  "Store design guidance",
  "Operations support",
  "Training",
  "Supplier guidance",
  "Marketing support",
  "Launch support",
  "Ongoing guidance",
];

const PROCESS = [
  { step: "01", title: "Enquire", copy: "Submit your franchise enquiry and tell us where you want to open BRIM." },
  { step: "02", title: "Approve", copy: "Our team reviews the opportunity and discusses the next steps." },
  { step: "03", title: "Launch", copy: "Work with the BRIM team to prepare, train and launch your location." },
];

const REQUIREMENTS = [
  {
    title: "Management Capability",
    copy: "You don't need restaurant experience — we train you from day one. What we do need is someone who can run a team and hold a standard.",
  },
  {
    title: "Business Acumen",
    copy: "A track record of making sound commercial decisions, whatever industry it was in.",
  },
  {
    title: "Financial Standing",
    copy: "Capital to match your chosen format, plus working capital. Full investment details are available on enquiry.",
  },
];

const BUDGET_OPTIONS = ["Under £150K", "£150K–£300K", "£300K+", "Need funding guidance"];
const CONTACT_TIME_OPTIONS = ["Morning (9am–12pm)", "Afternoon (12pm–5pm)", "Evening (5pm–8pm)"];
const CONTACT_METHOD_OPTIONS = ["Phone", "Email", "WhatsApp"];

const FAQS = [
  {
    q: "How much does a BRIM franchise cost?",
    a: "Investment details are available on enquiry — full costs are shared after an initial conversation about your goals and location.",
  },
  { q: "Do I need restaurant experience?", a: "No. Most of our franchisees didn't come from food service. We train you and your team on every part of running a BRIM." },
  { q: "What training and support is included?", a: "A full operations playbook, staffing and training, a centrally designed menu, supplier guidance, national marketing, and ongoing support." },
  { q: "How long does it take to open?", a: "Timelines vary by site and location — we'll share a detailed plan once we understand your project." },
  { q: "What are the ongoing fees?", a: "Available on enquiry — ask us on a discovery call." },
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
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState<string>("");
  const [contactTime, setContactTime] = useState<string>("");
  const [contactMethod, setContactMethod] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);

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
        .fromTo(`.${styles.heroLead}`, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.45")
        .fromTo(`.${styles.heroCtaRow}`, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.35")
        .fromTo(
          `.${styles.heroFloatImage}`,
          { opacity: 0, scale: 0.88, filter: "blur(16px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.2, ease: "power3.out" },
          "-=1.1"
        );

      // Hero image + smoke + stripes: slow scroll-tied parallax drift.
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
      gsap.to(`.${styles.heroStripes}`, {
        yPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: `.${styles.hero}`, start: "top top", end: "bottom top", scrub: 1.2 },
      });

      gsap.utils.toArray<HTMLElement>(`.${styles.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });

      const groups = [
        `.${styles.whyCard}`,
        `.${styles.investCard}`,
        `.${styles.getItem}`,
        `.${styles.processStep}`,
        `.${styles.reqCard}`,
      ];
      groups.forEach((sel) => {
        const els = gsap.utils.toArray<HTMLElement>(sel, root);
        if (!els.length) return;
        ScrollTrigger.batch(els, {
          start: "top 88%",
          onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7, ease: "power3.out", stagger: 0.08 }),
          once: true,
        });
      });

      // Process line: grows across the 3-step journey as it scrolls into
      // view. Axis (horizontal desktop / vertical mobile) is decided once
      // at setup from the current viewport — matching this codebase's
      // established fix for matchMedia-driven pin/teardown churn (see
      // DiagonalGallery.tsx), rather than reactively rebuilding the tween
      // on every resize.
      const processLine = root.querySelector<HTMLElement>(`.${styles.processLine}`);
      if (processLine) {
        const horizontal = window.innerWidth >= 900;
        gsap.fromTo(
          processLine,
          horizontal ? { scaleX: 0 } : { scaleY: 0 },
          {
            scaleX: horizontal ? 1 : undefined,
            scaleY: horizontal ? undefined : 1,
            ease: "none",
            scrollTrigger: { trigger: `.${styles.process}`, start: "top 65%", end: "bottom 75%", scrub: 1 },
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  // Floating sticky WhatsApp CTA — visible once the hero has scrolled past.
  useEffect(() => {
    const hero = rootRef.current?.querySelector(`.${styles.hero}`);
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowSticky(!entry.isIntersecting),
      { rootMargin: "-10% 0px 0px 0px" }
    );
    observer.observe(hero);
    return () => observer.disconnect();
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
    if (step === 2) return location.trim() !== "" && budget !== "";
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
    if (!contactTime || !contactMethod || !consent) {
      setFormError("Please choose a preferred contact time, contact method, and accept the consent checkbox.");
      return;
    }
    setFormError("");

    // No backend/email integration exists yet for this form — this only
    // records the enquiry in local component state. Wire this handler up
    // to the project's mail/CRM API once one exists, rather than pretend
    // a submission was sent anywhere.
    const form = e.currentTarget as HTMLFormElement;
    ScrollTrigger.getAll().forEach((st) => {
      const trigger = st.trigger as Node | null;
      if (trigger && form.contains(trigger)) {
        st.kill();
      }
    });

    setSubmitted(true);
  };

  return (
    <main ref={rootRef} className={styles.page}>
      {/* 1. Hero */}
      <section className={styles.hero}>
        <div className={styles.heroStripes} aria-hidden="true" />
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
            <span>Own a BRIM</span>
          </h1>
          <p className={styles.heroSub}>Bring BRIM Burgers to your city.</p>
          <p className={styles.heroLead}>
            Build a premium halal burger business with the BRIM brand, systems, support and experience.
          </p>

          <div className={styles.heroCtaRow}>
            <MagneticButton as="a" href="#enquire" className={styles.heroCta} strength={0.35}>
              Become a Franchisee
            </MagneticButton>
            <MagneticButton as="a" href={WHATSAPP_HREF} className={styles.heroCtaSecondary} strength={0.35}>
              Talk to Us
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* 2. Why BRIM */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>Why BRIM</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>
          A premium brand.
          <br />
          Built to franchise.
        </h2>
        <p className={`${styles.sectionLead} ${styles.reveal}`}>
          BRIM pairs a flame-charred, halal-certified product with a real operating system — brand, training,
          supply and marketing support behind every store.
        </p>
        <div className={styles.whyGrid}>
          {WHY_BRIM.map((w) => (
            <div key={w.title} className={styles.whyCard}>
              <h3 className={styles.whyTitle}>{w.title}</h3>
              <p className={styles.whyCopy}>{w.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Investment */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>Investment</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>What it takes to open a BRIM.</h2>
        <p className={`${styles.sectionLead} ${styles.reveal}`}>
          Every territory and format is different, so we confirm exact figures on a discovery call rather than
          publish a one-size-fits-all number.
        </p>

        <div className={`${styles.investPanel} ${styles.reveal}`}>
          <span className={styles.investPanelLabel}>Total Investment</span>
          <span className={styles.investPanelValue}>Available on enquiry</span>
          <p className={styles.investPanelCopy}>
            Franchise funding guidance is available through major UK banks — ask us on your discovery call.
          </p>
        </div>

        <div className={styles.investGrid}>
          {INVESTMENT_CATEGORIES.map((label) => (
            <div key={label} className={styles.investCard}>
              <h3 className={styles.investCardLabel}>{label}</h3>
              <span className={styles.investCardValue}>Available on enquiry</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. What You Get */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>What You Get</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Everything but the doors.</h2>
        <div className={styles.getGrid}>
          {WHAT_YOU_GET.map((item) => (
            <div key={item} className={styles.getItem}>
              <span className={styles.getIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12.5 9.5 17 19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className={styles.getLabel}>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Franchise Process */}
      <section className={`${styles.section} ${styles.process}`}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>The Process</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Enquiry to launch.</h2>

        <div className={styles.processTrack}>
          <div className={styles.processLine} aria-hidden="true" />
          {PROCESS.map((p) => (
            <div key={p.step} className={styles.processStep}>
              <span className={styles.processDot} aria-hidden="true" />
              <span className={styles.processNumber}>{p.step}</span>
              <h3 className={styles.processTitle}>{p.title}</h3>
              <p className={styles.processCopy}>{p.copy}</p>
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
      </section>

      {/* 6. Credibility / Testimonials */}
      <section className={styles.section}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>In Their Words</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Franchisee stories.</h2>

        <div className={`${styles.testimonialPlaceholder} ${styles.reveal}`}>
          <span className={styles.testimonialPlaceholderTag}>Coming Soon</span>
          <p className={styles.testimonialPlaceholderQuote}>&ldquo;&rdquo;</p>
          <p className={styles.testimonialPlaceholderCopy}>
            Founder and franchisee stories will appear here as the BRIM network grows. Reach out on a discovery
            call to speak directly with the team in the meantime.
          </p>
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

      {/* 7. Application form + 8. WhatsApp CTA */}
      <section id="enquire" className={styles.formSection}>
        <span className={`${styles.eyebrow} trust-tag type-meta ${styles.reveal}`}>Apply</span>
        <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Start your BRIM enquiry.</h2>

        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.whatsappBanner} ${styles.reveal}`}
          data-cursor-hover
        >
          <span className={styles.whatsappBannerIcon} aria-hidden="true">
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
          <span className={styles.whatsappBannerText}>
            <span className={styles.whatsappBannerTitle}>Chat with BRIM</span>
            <span className={styles.whatsappBannerSub}>Skip the form — message us directly on WhatsApp.</span>
          </span>
        </a>

        {submitted ? (
          <div className={styles.successBox}>
            <p>Thanks — your enquiry has been received. Our franchise team will be in touch.</p>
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
              <span className={styles.formProgressLabel}>{String(step).padStart(2, "0")} / 03</span>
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
                      <span>Email</span>
                      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </label>
                    <label className={styles.formField}>
                      <span>Phone</span>
                      <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                    </label>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <label className={styles.formField}>
                    <span>Location interested in</span>
                    <input
                      type="text"
                      placeholder="City or town"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      required
                    />
                  </label>
                  <div className={styles.formField}>
                    <span>Investment budget range</span>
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
                    <span>Availability for a call</span>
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

                  <div className={styles.formField}>
                    <span>Preferred contact method</span>
                    <div className={styles.pillGroup}>
                      {CONTACT_METHOD_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`${styles.pillOption} ${contactMethod === opt ? styles.pillOptionActive : ""}`}
                          onClick={() => setContactMethod(opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className={styles.formField}>
                    <span>Additional message (optional)</span>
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

      {/* 9. Final CTA */}
      <section className={styles.exitCta}>
        <div className={styles.exitStripes} aria-hidden="true" />
        <div className={styles.exitSmoke} aria-hidden="true">
          <span className={styles.exitSmokeBlob} />
        </div>
        <div className={styles.exitInner}>
          <span className={`${styles.exitEyebrow} ${styles.reveal}`}>Ready When You Are</span>
          <h2 className={`${styles.exitTitle} ${styles.reveal}`}>Ready to own a BRIM?</h2>
          <p className={`${styles.exitLead} ${styles.reveal}`}>Start your BRIM franchise journey.</p>
          <div className={`${styles.exitCtaRow} ${styles.reveal}`}>
            <MagneticButton as="a" href="#enquire" className={styles.exitCtaButton} strength={0.35}>
              Become a Franchisee
            </MagneticButton>
            <MagneticButton as="a" href={WHATSAPP_HREF} className={styles.exitCtaWhatsapp} strength={0.35}>
              Chat on WhatsApp
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Floating sticky WhatsApp CTA */}
      <div className={`${styles.stickyCta} ${showSticky ? styles.stickyCtaVisible : ""}`}>
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.stickyCtaButton} ${styles.stickyCtaWhatsapp}`}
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
