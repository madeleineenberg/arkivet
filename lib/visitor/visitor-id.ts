export const VISITOR_COOKIE = "arkivet_vid";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

// Egen typ i stället för Next.js interna ResponseCookie (som inte exporteras publikt).
// Filen blir då fri från Next.js och går att testa som vanlig TypeScript.
export type VisitorCookie = {
  name: string;
  value: string;
  httpOnly: boolean;
  sameSite: "lax";
  secure: boolean;
  path: string;
  maxAge: number;
};

// crypto.randomUUID() ger alltid version 4 med små bokstäver.
// Allt annat (påhittat, för långt, manipulerat) räknas som ogiltigt
// och får aldrig hamna i en Redis-nyckel.
const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

export function isValidVisitorId(value: string | undefined): value is string {
  return value !== undefined && UUID_V4.test(value);
}

/**
 * Avgör om proxy ska sätta en ny besökarcookie.
 * null = befintlig cookie är giltig, rör den inte.
 */
export function visitorCookieToSet(
  existing: string | undefined,
  opts: { newId: () => string; production: boolean },
): VisitorCookie | null {
  if (isValidVisitorId(existing)) return null;
  return {
    name: VISITOR_COOKIE,
    value: opts.newId(),
    httpOnly: true, // klientens JavaScript behöver aldrig läsa den
    sameSite: "lax",
    secure: opts.production, // localhost körs över http i utveckling
    path: "/",
    maxAge: ONE_YEAR_SECONDS,
  };
}

/**
 * Läser besökar-id ur Cookie-headern ("a=1; arkivet_vid=...; b=2").
 * null om cookien saknas eller inte har rätt format.
 */
export function readVisitorId(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name !== VISITOR_COOKIE) continue;
    const value = rest.join("=");
    return isValidVisitorId(value) ? value : null;
  }
  return null;
}
