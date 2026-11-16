import { describe, it, expect } from 'vitest';
import { NextRequest } from 'next/server';
import { proxy, config } from './proxy';
import { VISITOR_COOKIE } from '@/lib/visitor/visitor-id';

const VALID = '3f2b8c1e-9a4d-4e7b-8c2a-1d5e6f7a8b9c';
const page = (cookie?: string) =>
  new NextRequest(
    'http://localhost/',
    cookie ? { headers: { cookie } } : undefined,
  );

describe('proxy', () => {
  it('sätter besökarcookie när den saknas', () => {
    const res = proxy(page());
    const set = res.cookies.get(VISITOR_COOKIE);
    expect(set?.value).toMatch(/^[0-9a-f-]{36}$/);
    expect(res.headers.get('set-cookie')).toContain('HttpOnly');
  });

  it('behåller en giltig cookie och skickar ingen ny', () => {
    const res = proxy(page(`${VISITOR_COOKIE}=${VALID}`));
    expect(res.headers.get('set-cookie')).toBeNull();
  });

  it('ger olika id till olika nya besökare', () => {
    const a = proxy(page()).cookies.get(VISITOR_COOKIE)?.value;
    const b = proxy(page()).cookies.get(VISITOR_COOKIE)?.value;
    expect(a).not.toBe(b);
  });

  it('matcher utesluter api, Next.js-filer och filer med ändelse', () => {
    const re = new RegExp(`^${config.matcher[0]}$`);
    expect(re.test('/')).toBe(true);
    expect(re.test('/samling')).toBe(true);
    expect(re.test('/api/identify')).toBe(false);
    expect(re.test('/_next/static/chunk.js')).toBe(false);
    expect(re.test('/favicon.ico')).toBe(false);
  });
});
