import { GDP_SOURCE, RAW } from "./fair-price-data";

export { GDP_SOURCE };

/**
 * DRAFT POLICY. The bands below are suggestions for the owner to confirm.
 * While DISCOUNTS_APPROVED is false the page shows "Rate To Be Confirmed" instead of any percentage.
 * Set it to true only after the owner has approved the rates (and the rules text has had legal review).
 */
export const DISCOUNTS_APPROVED = false;

export type TierId = "standard" | "tier-1" | "tier-2" | "tier-3" | "review";

export type Tier = {
  id: TierId;
  label: string;
  /** GDP per capita (US$) lower bound, inclusive. null = no bound / no data. */
  minGdp: number | null;
  /** Upper bound, exclusive. */
  maxGdp: number | null;
  /** Percentage discount. null = not decided (shown as "to be confirmed"/"reviewed individually"). Owner fills these in. */
  discount: number | null;
};

export const TIERS: Tier[] = [
  { id: "standard", label: "Standard", minGdp: 30000, maxGdp: null, discount: 0 },
  { id: "tier-1", label: "Tier 1", minGdp: 12000, maxGdp: 30000, discount: null },
  { id: "tier-2", label: "Tier 2", minGdp: 4000, maxGdp: 12000, discount: null },
  { id: "tier-3", label: "Tier 3", minGdp: null, maxGdp: 4000, discount: null },
  { id: "review", label: "Individual Review", minGdp: null, maxGdp: null, discount: null },
];

export const tierById = (id: TierId) => TIERS.find((t) => t.id === id)!;

export type CountryRow = {
  code: string;
  code3: string;
  name: string;
  region: string;
  gdpPerCapita: number | null;
  year: number | null;
  tier: TierId;
};

export function tierFor(gdp: number | null): TierId {
  if (gdp == null) return "review";
  if (gdp >= 30000) return "standard";
  if (gdp >= 12000) return "tier-1";
  if (gdp >= 4000) return "tier-2";
  return "tier-3";
}

export const COUNTRIES: CountryRow[] = RAW.map(([code, code3, name, region, gdpPerCapita, year]) => ({
  code, code3, name, region, gdpPerCapita, year, tier: tierFor(gdpPerCapita),
}));
