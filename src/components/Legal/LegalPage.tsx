import React from "react";
import styles from "./LegalPage.module.css";

interface LegalPageProps {
  title: string;
  updated: string;
  children: React.ReactNode;
}

export default function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <span className={`${styles.eyebrow} trust-tag type-meta`}>Legal</span>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.updated}>Last updated {updated}</p>
        <div className={styles.body}>{children}</div>
      </div>
    </main>
  );
}
