"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { getWhatsAppNumber } from "@/lib/whatsapp";
import styles from "./WhatsAppButton.module.css";

const MESSAGE = encodeURIComponent("Hi BRIM! I'd like to know more.");

export default function WhatsAppButton() {
  const pathname = usePathname();
  const WHATSAPP_NUMBER = getWhatsAppNumber();

  // The Franchise page has its own richer sticky CTA cluster that already
  // includes a WhatsApp entry — avoid stacking two floating widgets in
  // the same corner there.
  if (pathname === "/franchise") return null;

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.button}
      aria-label="Chat with BRIM on WhatsApp"
      data-cursor-hover
    >
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.icon}>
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
    </a>
  );
}
