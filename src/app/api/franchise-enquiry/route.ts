import { NextResponse } from "next/server";
import { generateFranchisePdf } from "@/lib/pdf/generateFranchisePdf";
import { sendApplicantConfirmation, sendClientNotification } from "@/lib/email/franchiseEmails";
import { validateFranchiseSubmission, type FranchiseSubmissionInput } from "@/lib/franchise/types";

// pdf-lib, nodemailer and the template file read all need the Node.js
// runtime — this route must not run on the Edge runtime.
export const runtime = "nodejs";

/**
 * Franchise enquiry submission:
 *   validate -> generate PDF -> verify it was created -> email BRIM (with
 *   the PDF attached) -> best-effort applicant confirmation -> respond.
 *
 * The PDF only ever exists in memory for the duration of this request — it
 * is never written to disk or served from a URL, so there's nothing to
 * leak. Do not add persistence here without a clear reason; per the brief,
 * this endpoint stores nothing beyond what's needed to send the emails.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const validation = validateFranchiseSubmission(body as FranchiseSubmissionInput);
  if (!validation.ok) {
    return NextResponse.json({ ok: false, error: "Validation failed.", details: validation.errors }, { status: 400 });
  }

  const submission = validation.data;

  let pdf;
  try {
    pdf = await generateFranchisePdf(submission);
    if (!pdf.bytes || pdf.bytes.length === 0) {
      throw new Error("Generated PDF was empty.");
    }
  } catch (err) {
    // Never log full applicant details (email/phone/comments) alongside a
    // failure — only what's needed to debug the template/generation code.
    console.error("[franchise-enquiry] PDF generation failed:", err);
    return NextResponse.json(
      { ok: false, error: "We couldn't process your enquiry right now. Please try again shortly." },
      { status: 500 }
    );
  }

  try {
    await sendClientNotification(submission, pdf);
  } catch (err) {
    console.error("[franchise-enquiry] Client notification email failed:", err);
    return NextResponse.json(
      { ok: false, error: "We couldn't process your enquiry right now. Please try again shortly." },
      { status: 502 }
    );
  }

  // Best-effort only: the enquiry has already reached BRIM at this point,
  // so a failure here shouldn't turn a successful submission into an error
  // for the applicant — it's just logged for follow-up.
  try {
    await sendApplicantConfirmation(submission);
  } catch (err) {
    console.error("[franchise-enquiry] Applicant confirmation email failed:", err);
  }

  return NextResponse.json({ ok: true });
}
