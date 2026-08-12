import { UNIT_OPTIONS } from "./content";
import { getTerritoryLocationById } from "./territoryLocations";

/**
 * The lightweight, top-of-funnel "Territory" lead — deliberately just
 * territory + units (+ optional map selection), not the full applicant
 * contact details captured later by /api/franchise-enquiry. Units stays a
 * string (not 1|2|3|4) to match the "4+" option already used by
 * UNIT_OPTIONS and the full franchise application form — narrowing it to
 * a plain number would silently drop that option.
 */
export interface TerritoryEnquiry {
  territory: string;
  units: string;
  locationId: string | null;
  locationName: string | null;
}

export type TerritoryEnquiryInput = Partial<{
  territory: unknown;
  units: unknown;
  locationId: unknown;
}>;

export interface TerritoryValidationResult {
  ok: true;
  data: TerritoryEnquiry;
}

export interface TerritoryValidationError {
  ok: false;
  errors: string[];
}

const MAX_TERRITORY_LENGTH = 200;

function asTrimmedString(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return "";
}

/**
 * Server-side source of truth for the Territory step — the frontend
 * already checks required fields, but malformed/missing/out-of-range data
 * is never accepted here regardless of what the client sent.
 */
export function validateTerritoryEnquiry(input: TerritoryEnquiryInput): TerritoryValidationResult | TerritoryValidationError {
  const errors: string[] = [];

  const territory = asTrimmedString(input.territory);
  const units = asTrimmedString(input.units);
  const rawLocationId = asTrimmedString(input.locationId);

  if (!territory) errors.push("Territory (city or town) is required.");
  else if (territory.length > MAX_TERRITORY_LENGTH) {
    errors.push(`Territory is too long (max ${MAX_TERRITORY_LENGTH} characters).`);
  }

  if (!units) errors.push("Number of units is required.");
  else if (!UNIT_OPTIONS.includes(units)) {
    errors.push(`Number of units must be one of: ${UNIT_OPTIONS.join(", ")}.`);
  }

  let locationId: string | null = null;
  let locationName: string | null = null;
  if (rawLocationId) {
    const match = getTerritoryLocationById(rawLocationId);
    if (!match) {
      errors.push("Selected location is not recognised.");
    } else {
      locationId = match.id;
      locationName = match.name;
    }
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, data: { territory, units, locationId, locationName } };
}
