// Reservomslag från skissen: en färgtoning som räknas fram ur en text
// (t.ex. titel + Discogs-id). Samma text ger alltid samma färger.
function hash(text: string): number {
  // FNV-1a, en enkel och snabb hashfunktion. ">>> 0" gör talet positivt.
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function coverGradient(seed: string): string {
  const h = hash(seed);
  const hue1 = h % 360;
  const hue2 = (hue1 + 30 + ((h >>> 8) % 90)) % 360;
  const angle = 100 + ((h >>> 4) % 140);
  return (
    `radial-gradient(circle at 28% 22%, hsl(${hue2} 70% 78% / 0.55), transparent 58%), ` +
    `linear-gradient(${angle}deg, hsl(${hue1} 42% 30%), hsl(${hue2} 48% 56%))`
  );
}
