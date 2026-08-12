import { sendMail } from "./mailer";
import type { FranchiseSubmission } from "@/lib/franchise/types";
import type { TerritoryEnquiry } from "@/lib/franchise/territoryTypes";

function fullName(submission: FranchiseSubmission): string {
  return `${submission.firstName} ${submission.lastName}`.trim();
}

/** Notifies the BRIM franchise team, with the completed application PDF attached. */
export async function sendClientNotification(
  submission: FranchiseSubmission,
  pdf: { filename: string; bytes: Uint8Array }
): Promise<void> {
  const recipient = process.env.BRIM_FRANCHISE_EMAIL;
  if (!recipient) {
    throw new Error("BRIM_FRANCHISE_EMAIL is not configured.");
  }

  const name = fullName(submission);
  const text = [
    "New franchise enquiry received from:",
    "",
    `Name: ${name}`,
    `Email: ${submission.email}`,
    `Phone: ${submission.phone}`,
    `Territory: ${submission.territory || "—"}`,
    `Units: ${submission.units || "—"}`,
    `Investment: ${submission.investment || "—"}`,
    "",
    "The completed franchise application PDF is attached.",
  ].join("\n");

  await sendMail({
    to: recipient,
    subject: `New BRIM Franchise Enquiry - ${name}`,
    text,
    attachment: {
      filename: pdf.filename,
      content: Buffer.from(pdf.bytes),
      contentType: "application/pdf",
    },
  });
}

/** Best-effort acknowledgement sent back to the applicant. Never promises approval or a timeline. */
export async function sendApplicantConfirmation(submission: FranchiseSubmission): Promise<void> {
  const name = fullName(submission);
  const text = [
    `Hi ${submission.firstName || name},`,
    "",
    "Thanks for your interest in the BRIM Burgers franchise. We've received your enquiry and our franchise team will review it.",
    "",
    "If it looks like a good fit, someone from our team will be in touch for an informal chat.",
    "",
    "— BRIM Burgers",
  ].join("\n");

  await sendMail({
    to: submission.email,
    subject: "BRIM Burgers Franchise Enquiry Received",
    text,
  });
}

/**
 * Notifies the BRIM franchise team of a quick Territory-step lead — no
 * applicant contact details exist yet at this point, so there is nothing
 * to send back to the applicant; this is purely an internal heads-up so
 * the team can see interest building even if someone doesn't complete the
 * full application below.
 */
export async function sendTerritoryEnquiryNotification(enquiry: TerritoryEnquiry): Promise<void> {
  const recipient = process.env.BRIM_FRANCHISE_EMAIL;
  if (!recipient) {
    throw new Error("BRIM_FRANCHISE_EMAIL is not configured.");
  }

  const text = [
    "New BRIM territory enquiry (quick lead — no contact details yet):",
    "",
    `Territory: ${enquiry.territory}`,
    `Units interested: ${enquiry.units}`,
    `Map location selected: ${enquiry.locationName || "—"}`,
    "",
    "This came from the Territory section's quick-capture form. If the",
    "applicant continues to the full application below, a second, complete",
    "enquiry email will follow with their contact details.",
  ].join("\n");

  await sendMail({
    to: recipient,
    subject: `New BRIM Territory Enquiry - ${enquiry.territory}`,
    text,
  });
}
