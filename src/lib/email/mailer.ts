import nodemailer, { type Transporter } from "nodemailer";

let cachedTransporter: Transporter | null = null;

/**
 * Generic SMTP transport, configured entirely from environment variables —
 * this project has no existing email infrastructure, so this is the
 * smallest, provider-agnostic choice (works with SES, Gmail, Postmark's
 * SMTP endpoint, etc. without a vendor-specific SDK).
 */
function getTransporter(): Transporter {
  if (cachedTransporter) return cachedTransporter;

  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;

  if (!host || !port || !user || !pass) {
    throw new Error(
      "Email is not configured: SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASSWORD must all be set."
    );
  }

  cachedTransporter = nodemailer.createTransport({
    host,
    port: Number(port),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user, pass },
  });

  return cachedTransporter;
}

export function getEmailFrom(): string {
  return process.env.EMAIL_FROM || process.env.SMTP_USER || "no-reply@brimburgers.com";
}

export interface SendMailInput {
  to: string;
  subject: string;
  text: string;
  attachment?: { filename: string; content: Buffer; contentType: string };
}

export async function sendMail({ to, subject, text, attachment }: SendMailInput): Promise<void> {
  const transporter = getTransporter();
  await transporter.sendMail({
    from: getEmailFrom(),
    to,
    subject,
    text,
    attachments: attachment
      ? [{ filename: attachment.filename, content: attachment.content, contentType: attachment.contentType }]
      : undefined,
  });
}
