import type { PDFFont } from "pdf-lib";

/**
 * Standard fonts (Helvetica here) can only encode WinAnsi — most emoji,
 * many symbols, and non-Latin scripts aren't representable and make
 * pdf-lib throw. Replacing unencodable characters with "?" keeps a
 * submission with one odd character from failing PDF generation entirely.
 */
export function sanitizeForFont(font: PDFFont, text: string): string {
  let result = "";
  for (const ch of text) {
    try {
      font.widthOfTextAtSize(ch, 10);
      result += ch;
    } catch {
      result += "?";
    }
  }
  return result;
}

/**
 * Shrinks font size until `text` fits within `maxWidth` at `font`, down to
 * `minFontSize`. Returns the largest size that fits (or `minFontSize` if
 * even that overflows — callers that can't wrap must truncate separately).
 */
export function fitSingleLineFontSize(
  font: PDFFont,
  text: string,
  maxWidth: number,
  maxFontSize: number,
  minFontSize: number
): number {
  let size = maxFontSize;
  while (size > minFontSize && font.widthOfTextAtSize(text, size) > maxWidth) {
    size -= 0.5;
  }
  return Math.max(size, minFontSize);
}

/** Greedy word-wrap of `text` into lines that each fit within `maxWidth` at `fontSize`. */
export function wrapText(font: PDFFont, text: string, maxWidth: number, fontSize: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Wraps `text` into a block that fits within `maxWidth` x `maxHeight`,
 * shrinking font size (down to `minFontSize`) until it fits, then truncates
 * the last visible line with an ellipsis if it still overflows vertically.
 */
export function fitMultilineText(
  font: PDFFont,
  text: string,
  maxWidth: number,
  maxHeight: number,
  maxFontSize: number,
  minFontSize: number,
  lineHeightRatio = 1.28
): { lines: string[]; fontSize: number; truncated: boolean } {
  let fontSize = maxFontSize;
  let lines = wrapText(font, text, maxWidth, fontSize);

  while (fontSize > minFontSize && lines.length * fontSize * lineHeightRatio > maxHeight) {
    fontSize -= 0.5;
    lines = wrapText(font, text, maxWidth, fontSize);
  }

  const maxLines = Math.max(1, Math.floor(maxHeight / (fontSize * lineHeightRatio)));
  let truncated = false;

  if (lines.length > maxLines) {
    lines = lines.slice(0, maxLines);
    truncated = true;
    const last = lines[maxLines - 1];
    let withEllipsis = `${last}…`;
    while (withEllipsis.length > 1 && font.widthOfTextAtSize(withEllipsis, fontSize) > maxWidth) {
      withEllipsis = `${withEllipsis.slice(0, -2)}…`;
    }
    lines[maxLines - 1] = withEllipsis;
  }

  return { lines, fontSize, truncated };
}

/** Baseline y (PDF bottom-up coords) that visually centers one line of text within [yBottom, yTop]. */
export function centeredBaseline(yBottom: number, yTop: number, fontSize: number, font: PDFFont): number {
  const rowHeight = yTop - yBottom;
  const capHeight = font.heightAtSize(fontSize, { descender: false });
  return yBottom + (rowHeight - capHeight) / 2 + capHeight * 0.08;
}
