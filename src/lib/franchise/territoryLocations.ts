/**
 * Reusable location data for the Territory globe — kept separate from the
 * UK_STORE_LOCATIONS in src/data/locations.ts (the real source of truth,
 * merged from the supplied CSVs) purely because the globe needs real
 * lat/lng coordinates to plot markers, and the CSVs don't supply any.
 *
 * Only UK stores whose coordinates were already verified here are kept —
 * "Barnet" reuses the existing "High Barnet" coordinate (same place) and
 * "Luton"/"Dalston" match directly. "Hemel Hempstead" and "Westfield
 * Stratford" are intentionally left off the globe: no verified coordinate
 * exists for them yet, and inventing one isn't acceptable. The other
 * pre-existing entries (Edinburgh, Leicester, Edgware Road, Ilford,
 * Hammersmith) aren't among the 21 confirmed locations and have been
 * removed.
 */

export interface TerritoryLocation {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

export const TERRITORY_LOCATIONS: TerritoryLocation[] = [
  { id: "luton", name: "Luton", lat: 51.8787, lng: -0.42 },
  { id: "barnet", name: "Barnet", lat: 51.6503, lng: -0.1961 },
  { id: "dalston", name: "Dalston", lat: 51.5461, lng: -0.0754 },
];

export function getTerritoryLocationById(id: string | null): TerritoryLocation | undefined {
  if (!id) return undefined;
  return TERRITORY_LOCATIONS.find((loc) => loc.id === id);
}

/** Centre the globe roughly over the UK/Europe on first paint. */
export const TERRITORY_GLOBE_INITIAL_VIEW = {
  // phi/theta in radians. Empirically calibrated against cobe 2.x (it has
  // no documented lat/lng<->phi/theta formula) using reference markers at
  // known coordinates: phi=0 centres roughly on lng -90°, so
  // phi=-PI/2 brings lng 0 (Greenwich) to the front; theta=0.4 then tilts
  // that view up enough to bring the ~51-56°N UK cluster comfortably
  // toward the centre of the visible disc rather than crowding the rim.
  phi: -1.5708,
  theta: 0.4,
};
