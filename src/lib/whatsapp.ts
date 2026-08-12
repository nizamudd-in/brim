// BRIM's production WhatsApp line — the permanent fallback used whenever
// NEXT_PUBLIC_BRIM_WHATSAPP_NUMBER isn't set, so unsetting/removing that
// env var restores production behavior with no code change.
const DEFAULT_WHATSAPP_NUMBER = "441234567890";

/**
 * Returns the WhatsApp destination number for all click-to-chat links,
 * sanitized to the digits-only format wa.me requires (no "+", spaces, or
 * punctuation) regardless of how the env var is formatted.
 *
 * Must be NEXT_PUBLIC_-prefixed: this is read from client components
 * (WhatsAppButton, FranchisePage) building an href in the browser, and
 * Next.js only inlines NEXT_PUBLIC_ vars into client bundles. This is fine
 * — the number ends up in a public wa.me link either way, so it was never
 * a secret.
 */
export function getWhatsAppNumber(): string {
  const raw = process.env.NEXT_PUBLIC_BRIM_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER;
  return raw.replace(/\D/g, "");
}
