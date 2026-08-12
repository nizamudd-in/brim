import { readFile } from "fs/promises";
import path from "path";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { centeredBaseline, fitMultilineText, fitSingleLineFontSize, sanitizeForFont, wrapText } from "./textFit";
import type { FranchiseSubmission } from "@/lib/franchise/types";

const TEMPLATE_PATH = path.join(process.cwd(), "src/lib/pdf/templates/brim-franchise-form-template.pdf");

// Page is US Letter, 612 x 792pt. All rects below were measured directly off
// the supplied master template (pdf-lib/PyMuPDF coordinate extraction — see
// PR notes) rather than eyeballed, so the overlay lands exactly inside the
// template's existing white fields instead of drifting off them.
const PAGE_HEIGHT = 792;

interface FieldRect {
  /** left/right edges of the field's white box, in PDF points from page left */
  xStart: number;
  xEnd: number;
  /** bottom-up (pdf-lib) y coordinates of the box */
  yBottom: number;
  yTop: number;
}

function topDownRowToRect(xStart: number, xEnd: number, topY: number, bottomY: number): FieldRect {
  return { xStart, xEnd, yTop: PAGE_HEIGHT - topY, yBottom: PAGE_HEIGHT - bottomY };
}

// Page 1 — "Dear {name}," greeting line (ArialMT 12pt in the source PDF;
// Helvetica is used here as the closest standard, non-embedded equivalent).
const GREETING = {
  x: 72,
  // Baseline in the original PDF, converted from PyMuPDF's top-down origin
  // (72.0, 163.70468) to pdf-lib's bottom-up coordinate space.
  baselineY: PAGE_HEIGHT - 163.70468,
  fontSize: 12,
  // Covers the full original line ("Dear Khurram Shahzad, ") plus generous
  // headroom for longer names, without touching the paragraph below it.
  clearRect: { x: 70, y: PAGE_HEIGHT - 168, width: 472, height: 18 },
};

// Page 2 — six fields are real vector table cells; Investment and Comments
// are a pasted-in raster image in the source template (confirmed via
// pixel-boundary analysis of the embedded image), so their value columns
// start a few points further right/left than the vector rows.
const FIELDS = {
  firstName: topDownRowToRect(186, 535, 203.9945, 229.4945),
  lastName: topDownRowToRect(186, 535, 229.4945, 254.9945),
  email: topDownRowToRect(186, 535, 289.7926, 315.2926),
  phone: topDownRowToRect(186, 535, 315.2926, 340.7926),
  territory: topDownRowToRect(291, 535, 376.5896, 402.0896),
  units: topDownRowToRect(291, 535, 402.0896, 427.5896),
  investment: topDownRowToRect(292, 535, 462.3386, 489.3386),
  comments: topDownRowToRect(283, 535, 506.5886, 608.5886),
} as const;

const FIELD_PADDING_X = 8;
const MAX_FONT_SIZE = 11;
const MIN_FONT_SIZE = 7;

function drawFittedSingleLine(page: PDFPage, font: PDFFont, text: string, rect: FieldRect) {
  if (!text) return;
  const maxWidth = rect.xEnd - rect.xStart - FIELD_PADDING_X * 2;
  const fontSize = fitSingleLineFontSize(font, text, maxWidth, MAX_FONT_SIZE, MIN_FONT_SIZE);
  const y = centeredBaseline(rect.yBottom, rect.yTop, fontSize, font);
  page.drawText(text, { x: rect.xStart + FIELD_PADDING_X, y, size: fontSize, font, color: rgb(0, 0, 0) });
}

/** Territory can run long — wraps up to 2 lines before shrinking further. */
function drawFittedTerritory(page: PDFPage, font: PDFFont, text: string, rect: FieldRect) {
  if (!text) return;
  const maxWidth = rect.xEnd - rect.xStart - FIELD_PADDING_X * 2;
  const rowHeight = rect.yTop - rect.yBottom;

  let fontSize = MAX_FONT_SIZE;
  let lines = wrapText(font, text, maxWidth, fontSize);
  while (fontSize > MIN_FONT_SIZE && (lines.length > 2 || lines.length * fontSize * 1.15 > rowHeight)) {
    fontSize -= 0.5;
    lines = wrapText(font, text, maxWidth, fontSize);
  }

  const lineHeight = fontSize * 1.15;
  const blockHeight = lines.length * lineHeight;
  let y = rect.yBottom + (rowHeight - blockHeight) / 2 + blockHeight - lineHeight + fontSize * 0.08;
  for (const line of lines) {
    page.drawText(line, { x: rect.xStart + FIELD_PADDING_X, y, size: fontSize, font, color: rgb(0, 0, 0) });
    y -= lineHeight;
  }
}

function drawFittedComments(page: PDFPage, font: PDFFont, text: string, rect: FieldRect) {
  if (!text) return;
  const maxWidth = rect.xEnd - rect.xStart - FIELD_PADDING_X * 2;
  const maxHeight = rect.yTop - rect.yBottom - 10; // small top/bottom padding
  const { lines, fontSize } = fitMultilineText(font, text, maxWidth, maxHeight, MAX_FONT_SIZE, 6.5);

  const lineHeight = fontSize * 1.28;
  let y = rect.yTop - 8 - fontSize * 0.8;
  for (const line of lines) {
    page.drawText(line, { x: rect.xStart + FIELD_PADDING_X, y, size: fontSize, font, color: rgb(0, 0, 0) });
    y -= lineHeight;
  }
}

export interface GeneratedPdf {
  bytes: Uint8Array;
  filename: string;
}

function sanitizeFilenamePart(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "_");
}

export function buildFranchiseFilename(submission: FranchiseSubmission, date = new Date()): string {
  const first = sanitizeFilenamePart(submission.firstName) || "Applicant";
  const last = sanitizeFilenamePart(submission.lastName) || "Unknown";
  const iso = date.toISOString().slice(0, 10); // YYYY-MM-DD
  return `BRIM_Franchise_Application_${first}_${last}_${iso}.pdf`;
}

/**
 * Loads the master BRIM franchise PDF template, overlays the submitted
 * values at their measured positions, and returns the completed PDF as
 * bytes. The original template file and its 2 pages are never modified —
 * this always produces a new in-memory document.
 */
export async function generateFranchisePdf(submission: FranchiseSubmission): Promise<GeneratedPdf> {
  const templateBytes = await readFile(TEMPLATE_PATH);
  const pdfDoc = await PDFDocument.load(templateBytes);

  if (pdfDoc.getPageCount() !== 2) {
    throw new Error(`Expected the BRIM franchise template to have 2 pages, found ${pdfDoc.getPageCount()}`);
  }

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  // Sanitize every field once, up front — Helvetica can only encode WinAnsi,
  // so anything outside that (emoji, most non-Latin scripts, some symbols)
  // gets swapped for "?" here rather than throwing partway through layout.
  const safe: FranchiseSubmission = {
    firstName: sanitizeForFont(font, submission.firstName),
    lastName: sanitizeForFont(font, submission.lastName),
    email: sanitizeForFont(font, submission.email),
    phone: sanitizeForFont(font, submission.phone),
    territory: sanitizeForFont(font, submission.territory),
    units: sanitizeForFont(font, submission.units),
    investment: sanitizeForFont(font, submission.investment),
    comments: sanitizeForFont(font, submission.comments),
  };
  const fullName = `${safe.firstName} ${safe.lastName}`.trim();

  // ---- Page 1: personalize the greeting only ----
  const page1 = pdfDoc.getPage(0);
  const clear = GREETING.clearRect;
  page1.drawRectangle({ x: clear.x, y: clear.y, width: clear.width, height: clear.height, color: rgb(1, 1, 1) });
  const greetingText = `Dear ${fullName},`;
  // Long combined first+last names shouldn't run off the page — shrink to
  // fit the same width the cleared rect gives the line, same as every
  // other field below.
  const greetingFontSize = fitSingleLineFontSize(font, greetingText, clear.width - 4, GREETING.fontSize, 8);
  page1.drawText(greetingText, {
    x: GREETING.x,
    y: GREETING.baselineY,
    size: greetingFontSize,
    font,
    color: rgb(0, 0, 0),
  });

  // ---- Page 2: fill the form fields ----
  const page2 = pdfDoc.getPage(1);
  drawFittedSingleLine(page2, font, safe.firstName, FIELDS.firstName);
  drawFittedSingleLine(page2, font, safe.lastName, FIELDS.lastName);
  drawFittedSingleLine(page2, font, safe.email, FIELDS.email);
  drawFittedSingleLine(page2, font, safe.phone, FIELDS.phone);
  drawFittedTerritory(page2, font, safe.territory, FIELDS.territory);
  drawFittedSingleLine(page2, font, safe.units, FIELDS.units);
  drawFittedSingleLine(page2, font, safe.investment, FIELDS.investment);
  drawFittedComments(page2, font, safe.comments, FIELDS.comments);

  const bytes = await pdfDoc.save();
  return { bytes, filename: buildFranchiseFilename(submission) };
}
