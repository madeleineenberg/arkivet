import type { Candidate } from '@/lib/discogs';

export function splitDiscogsTitle(raw: string): {
  artist: string | null;
  title: string;
} {
  const text = raw.trim();
  const i = text.indexOf(' - ');
  if (i === -1) return { artist: null, title: text };

  const artist = text
    .slice(0, i)
    .replace(/\s\(\d+\)$/, '')
    .replace(/\*$/, '')
    .trim();
  const title = text.slice(i + 3).trim();
  return { artist: artist || null, title: title || text };
}

export type CandidateView = {
  artist: string | null;
  title: string;
  meta: string; // "1971 · Vinyl, LP · Reprise Records"
  ariaLabel: string; // det skärmläsaren säger om knappen
};

export function toCandidateView(c: Candidate): CandidateView {
  const { artist, title } = splitDiscogsTitle(c.title);
  const details = [c.year, c.formats.join(', '), c.label].filter(
    (x): x is string => Boolean(x),
  );
  return {
    artist,
    title,
    meta: details.join(' · '),
    ariaLabel: [
      `Välj ${title}${artist ? ` av ${artist}` : ''}`,
      ...details,
    ].join(', '),
  };
}
