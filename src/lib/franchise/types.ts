/** Canonical shape passed from validation into PDF generation and email — never build the PDF from raw frontend state directly. */
export interface FranchiseSubmission {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  territory: string;
  units: string;
  investment: string;
  comments: string;
}

export type FranchiseSubmissionInput = Partial<Record<keyof FranchiseSubmission, unknown>>;

export interface ValidationResult {
  ok: true;
  data: FranchiseSubmission;
}

export interface ValidationError {
  ok: false;
  errors: string[];
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// firstName/lastName caps are tighter than the others: both are drawn
// combined on the page-1 greeting line, and 40+40 is the longest combined
// name that still fits that line at a readable minimum font size (see
// generateFranchisePdf.ts) — well beyond any real name ("Bartholomew-
// Alexander Featherstonehaugh-Montgomery" is 51 chars combined and fits
// comfortably before that limit is even approached).
const MAX_LENGTHS: Record<keyof FranchiseSubmission, number> = {
  firstName: 40,
  lastName: 40,
  email: 254,
  phone: 40,
  territory: 200,
  units: 40,
  investment: 120,
  comments: 2000,
};

function asTrimmedString(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return "";
}

/**
 * Server-side validation for the franchise enquiry form. The frontend
 * already validates required fields and email format, but this is the
 * source of truth — malformed or missing data is never silently accepted.
 */
export function validateFranchiseSubmission(input: FranchiseSubmissionInput): ValidationResult | ValidationError {
  const errors: string[] = [];

  const firstName = asTrimmedString(input.firstName);
  const lastName = asTrimmedString(input.lastName);
  const email = asTrimmedString(input.email);
  const phone = asTrimmedString(input.phone);
  const territory = asTrimmedString(input.territory);
  const units = asTrimmedString(input.units);
  const investment = asTrimmedString(input.investment);
  const comments = asTrimmedString(input.comments);

  if (!firstName) errors.push("First name is required.");
  if (!lastName) errors.push("Last name is required.");
  if (!email) errors.push("Email is required.");
  else if (!EMAIL_RE.test(email)) errors.push("Email is not a valid email address.");
  if (!phone) errors.push("Phone number is required.");

  // Units is free text in the form (so "2" or "2-3" are both valid), but if
  // it looks like it's meant to be a plain number, keep it sane rather than
  // silently accepting garbage.
  if (units && /^-?\d+(\.\d+)?$/.test(units)) {
    const n = Number(units);
    if (!Number.isFinite(n) || n < 0 || n > 1000) {
      errors.push("Number of units must be a reasonable positive number.");
    }
  }

  for (const [key, max] of Object.entries(MAX_LENGTHS) as [keyof FranchiseSubmission, number][]) {
    const value = { firstName, lastName, email, phone, territory, units, investment, comments }[key];
    if (value.length > max) {
      errors.push(`${key} is too long (max ${max} characters).`);
    }
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: { firstName, lastName, email, phone, territory, units, investment, comments },
  };
}
