export type PremiumBand = { ageMin: number; ageMax: number; sumInsured: number; premium: number };

export function matchingPremium(bands: unknown, age: number, sum: number): number | null {
  if (!Array.isArray(bands) || !Number.isInteger(age) || !Number.isInteger(sum)) return null;
  for (const band of bands) {
    if (!band || typeof band !== "object") continue;
    const range = typeof band.ageBand === "string" ? /^(\d+)-(\d+)$/.exec(band.ageBand) : null;
    const min = range ? Number(range[1]) : band.ageMin;
    const max = range ? Number(range[2]) : band.ageMax;
    if (Number.isInteger(min) && Number.isInteger(max) && age >= min && age <= max &&
      band.sumInsured === sum && Number.isInteger(band.premium) && band.premium > 0) return band.premium;
  }
  return null;
}
