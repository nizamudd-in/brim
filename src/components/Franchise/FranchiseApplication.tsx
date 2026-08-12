"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONTACT_TIME_OPTIONS, CONTACT_METHOD_OPTIONS, UNIT_OPTIONS } from "@/lib/franchise/content";
import { TERRITORY_PREFILL_KEY } from "./TerritorySection";
import shared from "./shared.module.css";
import styles from "./FranchiseApplication.module.css";

/**
 * Field names posted to the API are unchanged from the previous form
 * (firstName/lastName/email/phone/territory/units/investment/comments) —
 * the backend PDF/email generation (see src/lib/franchise/types.ts and
 * src/app/api/franchise-enquiry/route.ts) depends on that exact shape, so
 * this rebuild keeps it wire-compatible rather than inventing a new one.
 */
export default function FranchiseApplication() {
  const rootRef = useRef<HTMLElement>(null);
  const formStepRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState(1);
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [territory, setTerritory] = useState("");
  const [units, setUnits] = useState<string>("");
  const [investment, setInvestment] = useState("");
  const [comments, setComments] = useState("");
  const [contactTime, setContactTime] = useState<string>("");
  const [contactMethod, setContactMethod] = useState<string>("");
  const [consent, setConsent] = useState(false);

  // If the visitor already told us their territory/units in the Territory
  // section above, don't make them type it again — this only ever fills
  // blank fields, so it can't clobber anything they've already entered on
  // this form directly.
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(TERRITORY_PREFILL_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { territory?: string; units?: string };
      if (parsed.territory) setTerritory((prev) => prev || parsed.territory!);
      if (parsed.units) setUnits((prev) => prev || parsed.units!);
    } catch {
      // Malformed/inaccessible sessionStorage — just skip the prefill.
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(`.${shared.reveal}`, { opacity: 1, y: 0 });
        return;
      }
      gsap.utils.toArray<HTMLElement>(`.${shared.reveal}`, root).forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = formStepRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    gsap.fromTo(el, { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" });
  }, [step]);

  const canProceed = () => {
    if (step === 1) return firstName.trim() !== "" && lastName.trim() !== "" && phone.trim() !== "" && email.trim() !== "";
    if (step === 2) return territory.trim() !== "" && units !== "";
    return true;
  };

  const handleNext = (e?: React.MouseEvent<HTMLButtonElement>) => {
    e?.preventDefault();
    if (!canProceed()) {
      setFormError("Please fill in every required field before continuing.");
      return;
    }
    setFormError("");
    setStep((s) => Math.min(3, s + 1));
  };

  const handleBack = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setFormError("");
    setStep((s) => Math.max(1, s - 1));
  };

  const handleFormKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Enter" && step < 3) {
      e.preventDefault();
      handleNext();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;

    if (!contactTime || !contactMethod || !consent) {
      setFormError("Please choose a preferred contact time, contact method, and accept the consent checkbox.");
      return;
    }
    setFormError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/franchise-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          territory,
          units,
          investment,
          comments,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.ok) {
        setFormError(data?.error || "Something went wrong sending your enquiry. Please try again in a moment.");
        setIsSubmitting(false);
        return;
      }

      ScrollTrigger.getAll().forEach((st) => {
        const trigger = st.trigger as Node | null;
        if (trigger && form.contains(trigger)) {
          st.kill();
        }
      });

      setSubmitted(true);
    } catch {
      setFormError("Something went wrong sending your enquiry. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section ref={rootRef} id="enquire" className={shared.section}>
      <span className={`${shared.eyebrow} trust-tag type-meta ${shared.reveal}`}>Apply</span>
      <h2 className={`${shared.sectionTitle} ${shared.reveal}`}>
        Start your
        <br />
        BRIM enquiry.
      </h2>

      {submitted ? (
        <div className={`${styles.successBox} ${shared.reveal}`}>
          <span className={styles.successCheck} aria-hidden="true">
            ✓
          </span>
          <h3 className={styles.successTitle}>Thank you.</h3>
          <p className={styles.successLead}>Your BRIM enquiry has been received.</p>
          <p className={styles.successCopy}>
            Our franchise team will review your enquiry and contact you to begin the conversation.
          </p>
        </div>
      ) : (
        <form
          className={`${styles.form} ${shared.reveal}`}
          onSubmit={handleSubmit}
          onKeyDown={handleFormKeyDown}
          noValidate
        >
          <div className={styles.progress}>
            <div className={styles.progressTrack}>
              <div className={styles.progressFill} style={{ width: `${(step / 3) * 100}%` }} />
            </div>
            <span className={styles.progressLabel}>{String(step).padStart(2, "0")} / 03</span>
          </div>

          <div ref={formStepRef} className={styles.formStep}>
            {step === 1 && (
              <>
                <h3 className={styles.stepHeading}>Personal Details</h3>
                <div className={styles.formRow}>
                  <label className={styles.formField}>
                    <span>First name *</span>
                    <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                  </label>
                  <label className={styles.formField}>
                    <span>Last name *</span>
                    <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                  </label>
                </div>
                <div className={styles.formRow}>
                  <label className={styles.formField}>
                    <span>Email *</span>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  </label>
                  <label className={styles.formField}>
                    <span>Phone *</span>
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                  </label>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h3 className={styles.stepHeading}>Franchise Opportunity</h3>
                <label className={styles.formField}>
                  <span>Territory / interested territories *</span>
                  <input
                    type="text"
                    placeholder="City or town"
                    value={territory}
                    onChange={(e) => setTerritory(e.target.value)}
                    required
                  />
                </label>

                <div className={styles.formField}>
                  <span>Number of units *</span>
                  <div className={styles.pillGroup}>
                    {UNIT_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`${styles.pillOption} ${units === opt ? styles.pillOptionActive : ""}`}
                        onClick={() => setUnits(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <label className={styles.formField}>
                  <span>Total cash available for investment</span>
                  <input
                    type="text"
                    placeholder="e.g. £150,000"
                    value={investment}
                    onChange={(e) => setInvestment(e.target.value)}
                  />
                </label>

                <label className={styles.formField}>
                  <span>Comments</span>
                  <textarea value={comments} onChange={(e) => setComments(e.target.value)} rows={3} />
                </label>
              </>
            )}

            {step === 3 && (
              <>
                <h3 className={styles.stepHeading}>Contact Preferences</h3>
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
              <button type="button" className={styles.backButton} onClick={handleBack} data-cursor-hover>
                Back
              </button>
            )}
            {step < 3 ? (
              <button type="button" className={styles.submitButton} onClick={handleNext} data-cursor-hover>
                Continue →
              </button>
            ) : (
              <button type="submit" className={styles.submitButton} disabled={isSubmitting} data-cursor-hover>
                {isSubmitting ? "Sending…" : "Submit Your Enquiry →"}
              </button>
            )}
          </div>
        </form>
      )}
    </section>
  );
}
