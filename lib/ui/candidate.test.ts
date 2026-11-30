import { describe, expect, it } from 'vitest';
import { splitDiscogsTitle, toCandidateView } from './candidate';
import type { Candidate } from '@/lib/discogs';

describe('splitDiscogsTitle', () => {
  it("delar 'Artist - Titel'", () => {
    expect(splitDiscogsTitle('Joni Mitchell - Blue')).toEqual({
      artist: 'Joni Mitchell',
      title: 'Blue',
    });
  });

  it('delar bara vid första bindestrecket, resten hör till titeln', () => {
    expect(splitDiscogsTitle('Kent - Isola - Live')).toEqual({
      artist: 'Kent',
      title: 'Isola - Live',
    });
  });

  it('tar bort Discogs nummer för samma namn', () => {
    expect(splitDiscogsTitle('Nirvana (2) - Local Anaesthetic')).toEqual({
      artist: 'Nirvana',
      title: 'Local Anaesthetic',
    });
  });

  it('tar bort Discogs asterisk för namnvariant', () => {
    expect(splitDiscogsTitle('Prince* - Purple Rain')).toEqual({
      artist: 'Prince',
      title: 'Purple Rain',
    });
  });

  it('behåller bindestreck utan mellanslag i namn', () => {
    expect(splitDiscogsTitle('Jay-Z - The Blueprint')).toEqual({
      artist: 'Jay-Z',
      title: 'The Blueprint',
    });
  });

  it('ger artist null när avskiljaren saknas', () => {
    expect(splitDiscogsTitle('Okänd utgåva')).toEqual({
      artist: null,
      title: 'Okänd utgåva',
    });
  });

  it('faller tillbaka på hela texten om titeln blir tom', () => {
    expect(splitDiscogsTitle('Kent - ')).toEqual({
      artist: null,
      title: 'Kent -',
    });
  });
});

const base: Candidate = {
  discogsId: 1,
  title: 'Joni Mitchell - Blue',
  year: '1971',
  formats: ['Vinyl', 'LP'],
  label: 'Reprise Records',
  thumb: null,
};

describe('toCandidateView', () => {
  it('bygger metaraden och skärmläsartexten', () => {
    expect(toCandidateView(base)).toEqual({
      artist: 'Joni Mitchell',
      title: 'Blue',
      meta: '1971 · Vinyl, LP · Reprise Records',
      ariaLabel: 'Välj Blue av Joni Mitchell, 1971, Vinyl, LP, Reprise Records',
    });
  });

  it('hoppar över uppgifter som saknas', () => {
    const v = toCandidateView({
      ...base,
      year: null,
      formats: [],
      label: null,
    });
    expect(v.meta).toBe('');
    expect(v.ariaLabel).toBe('Välj Blue av Joni Mitchell');
  });

  it('klarar en titel utan artist', () => {
    expect(toCandidateView({ ...base, title: 'Blue' }).ariaLabel).toBe(
      'Välj Blue, 1971, Vinyl, LP, Reprise Records',
    );
  });
});
