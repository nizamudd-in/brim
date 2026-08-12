import { NextResponse } from "next/server";
import { sendTerritoryEnquiryNotification } from "@/lib/email/franchiseEmails";
import { validateTerritoryEnquiry, type TerritoryEnquiryInput } from "@/lib/franchise/territoryTypes";

// nodemailer needs the Node.js runtime — must not run on the Edge runtime.
export const runtime = "nodejs";

/**
 * Quick Territory-step lead capture: validate -> email BRIM -> respond.
 * Deliberately lighter than /api/franchise-enquiry (no PDF, no applicant
 * contact details exist yet at this point) — this exists so interest is
 * captured even if the visitor never reaches the full application form
 * further down the page. Nothing is persisted beyond the notification
 * email; this project has no database, matching the same architecture
 * /api/franchise-enquiry already uses.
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

  const validation = validateTerritoryEnquiry(body as TerritoryEnquiryInput);
  if (!validation.ok) {
    return NextResponse.json({ ok: false, error: "Validation failed.", details: validation.errors }, { status: 400 });
  }

  const enquiry = validation.data;
  const createdAt = new Date().toISOString();

  try {
    await sendTerritoryEnquiryNotification(enquiry);
  } catch (err) {
    console.error("[franchise/territory] Notification email failed:", err);
    return NextResponse.json(
      { ok: false, error: "We couldn't process your enquiry right now. Please try again shortly." },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    data: {
      territory: enquiry.territory,
      units: enquiry.units,
      locationId: enquiry.locationId,
      status: "new",
      createdAt,
    },
  });
}
