"use client";

import React from "react";
import styles from "./ProgressSteps.module.css";

const STEPS = ["Territory", "Details", "Investment"];

interface ProgressStepsProps {
  /** 1-based index of the current step. */
  activeStep: number;
}

/** Purely a visual preview of the fuller flow ahead (see FranchiseApplication further down the page) — only step 1 is actually implemented here. */
export default function ProgressSteps({ activeStep }: ProgressStepsProps) {
  return (
    <ol className={styles.steps} aria-label="Application progress">
      {STEPS.map((label, i) => {
        const num = i + 1;
        const isActive = num === activeStep;
        const isDone = num < activeStep;
        return (
          <React.Fragment key={label}>
            {i > 0 && <span className={styles.divider} aria-hidden="true" />}
            <li
              className={`${styles.step} ${isActive ? styles.stepActive : ""} ${isDone ? styles.stepDone : ""}`}
              aria-current={isActive ? "step" : undefined}
            >
              <span className={styles.stepNumber}>{String(num).padStart(2, "0")}</span>
              <span className={styles.stepLabel}>{label}</span>
            </li>
          </React.Fragment>
        );
      })}
    </ol>
  );
}
