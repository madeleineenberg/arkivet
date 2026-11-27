export const DEFAULT_AI_DAILY_LIMIT = 50;
export const DEFAULT_AI_VISITOR_DAILY_LIMIT = 10;

// Läser en gräns ur en miljövariabel. Allt som inte är ett positivt heltal ger
// standardvärdet, så att en felskriven miljövariabel aldrig kan stänga av taket
// (t.ex. NaN, där jämförelsen `used > NaN` alltid är false och allt släpps igenom).
// `fallback` och `name` gör att samma funktion fungerar för flera variabler.
export function parseDailyLimit(
  raw: string | undefined,
  fallback: number = DEFAULT_AI_DAILY_LIMIT,
  name: string = "AI_DAILY_LIMIT",
): number {
  if (raw === undefined || raw.trim() === "") return fallback;

  const n = Number(raw);
  if (Number.isInteger(n) && n > 0) return n;

  console.warn(`${name}="${raw}" är ogiltigt, använder ${fallback}`);
  return fallback;
}
