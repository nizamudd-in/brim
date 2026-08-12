"use client";

import React, { useId, useState } from "react";
import { UNIT_OPTIONS } from "@/lib/franchise/content";
import ProgressSteps from "./ProgressSteps";
import styles from "./TerritoryForm.module.css";

type FormState = "idle" | "validation-error" | "submitting" | "success" | "backend-error";

interface TerritoryFormProps {
  territory: string;
  onTerritoryChange: (value: string) => void;
  units: string;
  onUnitsChange: (value: string) => void;
  locationId: string | null;
  onSuccess: () => void;
}

/**
 * Owns its own submission lifecycle (idle / validation-error / submitting
 * / success / backend-error) — territory/units themselves stay lifted in
 * TerritorySection since the globe/marker list also need to read and
 * drive them, but everything about *submitting* this specific step is
 * self-contained here.
 */
export default function TerritoryForm({
  territory,
  onTerritoryChange,
  units,
  onUnitsChange,
  locationId,
  onSuccess,
}: TerritoryFormProps) {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<string[]>([]);
  const territoryInputId = useId();
  const errorId = useId();

  const territoryMissing = state === "validation-error" && !territory.trim();
  const unitsMissing = state === "validation-error" && !units;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const fieldErrors: string[] = [];
    if (!territory.trim()) fieldErrors.push("Please enter a city or town.");
    if (!units) fieldErrors.push("Please choose the number of units you're interested in.");

    if (fieldErrors.length > 0) {
      setErrors(fieldErrors);
      setState("validation-error");
      return;
    }

    setErrors([]);
    setState("submitting");

    try {
      const res = await fetch("/api/franchise/territory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ territory, units, locationId }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.ok) {
        setErrors([data?.error || "Something went wrong sending your enquiry. Please try again shortly."]);
        setState("backend-error");
        return;
      }

      setState("success");
      onSuccess();
    } catch {
      setErrors(["Something went wrong. Please check your connection and try again."]);
      setState("backend-error");
    }
  };

  if (state === "success") {
    return (
      <div className={styles.success}>
        <span className={styles.successCheck} aria-hidden="true">
          ✓
        </span>
        <h3 className={styles.successTitle}>Territory enquiry received.</h3>
        <p className={styles.successCopy}>
          Thanks — we&rsquo;ve noted your interest in <strong>{territory}</strong>. Our franchise team will review it
          and get in touch to discuss available territories and next steps.
        </p>
        <a href="#enquire" className={styles.successCta} data-cursor-hover>
          Continue to full application →
        </a>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <ProgressSteps activeStep={1} />

      <h3 className={styles.formHeading}>Your Territory</h3>

      <label className={styles.field} htmlFor={territoryInputId}>
        <span className={styles.fieldLabel}>City or town</span>
        <input
          id={territoryInputId}
          type="text"
          value={territory}
          onChange={(e) => onTerritoryChange(e.target.value)}
          placeholder="City or town"
          aria-required="true"
          aria-invalid={territoryMissing || undefined}
          aria-describedby={errors.length > 0 ? errorId : undefined}
        />
      </label>

      <div className={styles.field}>
        <span className={styles.fieldLabel} id={`${territoryInputId}-units-label`}>
          Number of units you are interested in
        </span>
        <div
          className={`${styles.unitRow} ${unitsMissing ? styles.unitRowInvalid : ""}`}
          role="group"
          aria-labelledby={`${territoryInputId}-units-label`}
        >
          {UNIT_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              className={`${styles.unitOption} ${units === opt ? styles.unitOptionActive : ""}`}
              onClick={() => onUnitsChange(opt)}
              aria-pressed={units === opt}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <p className={styles.infoPanel}>
        Our team will review your interest and get in touch to discuss available territories and next steps.
      </p>

      {errors.length > 0 && (
        <ul className={styles.errorList} id={errorId} role="alert">
          {errors.map((err) => (
            <li key={err}>{err}</li>
          ))}
        </ul>
      )}

      <button type="submit" className={styles.submitButton} disabled={state === "submitting"} data-cursor-hover>
        {state === "submitting" ? "Sending…" : (
          <>
            Continue to Application <span aria-hidden="true">→</span>
          </>
        )}
      </button>
    </form>
  );
}
