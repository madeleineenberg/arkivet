import { NextResponse, type NextRequest } from 'next/server';
import { VISITOR_COOKIE, visitorCookieToSet } from '@/lib/visitor/visitor-id';

// Next.js 16: filen heter proxy.ts (tidigare middleware.ts) och funktionen proxy.
// Den gör bara en sak: ser till att varje webbläsare har ett anonymt besökar-id
// innan första API-anropet. Logiken ligger i lib/visitor så den kan testas.
export function proxy(req: NextRequest) {
  const res = NextResponse.next();
  const cookie = visitorCookieToSet(req.cookies.get(VISITOR_COOKIE)?.value, {
    newId: () => crypto.randomUUID(),
    production: process.env.NODE_ENV === 'production',
  });
  if (cookie) res.cookies.set(cookie);
  return res;
}

export const config = {
  // Kör bara på sidor. Inte på /api (där betyder saknad cookie "inte appen"),
  // inte på Next.js egna filer och inte på filer med filändelse (bilder, ikoner).
  matcher: ['/((?!api|_next/static|_next/image|.*\\..*).*)'],
};
