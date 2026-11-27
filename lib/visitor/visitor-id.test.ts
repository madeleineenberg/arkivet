import { describe, it, expect } from "vitest";
import { isValidVisitorId, readVisitorId, visitorCookieToSet, VISITOR_COOKIE } from "./visitor-id";

const VALID = "3f2b8c1e-9a4d-4e7b-8c2a-1d5e6f7a8b9c";
const opts = { newId: () => VALID, production: true };

describe("isValidVisitorId", () => {
  it("godkänner ett uuid v4", () => {
    expect(isValidVisitorId(VALID)).toBe(true);
  });

  it.each([
    ["saknas", undefined],
    ["tom", ""],
    ["påhittad", "hacker"],
    ["versaler", VALID.toUpperCase()],
    ["fel version", "3f2b8c1e-9a4d-1e7b-8c2a-1d5e6f7a8b9c"],
    ["med extra text", `${VALID}:x`],
    ["jättelång", "a".repeat(10_000)],
  ])("underkänner %s", (_label, value) => {
    expect(isValidVisitorId(value)).toBe(false);
  });
});

describe("visitorCookieToSet", () => {
  it("rör inte en giltig cookie", () => {
    expect(visitorCookieToSet(VALID, opts)).toBeNull();
  });

  it("skapar en ny cookie när den saknas", () => {
    expect(visitorCookieToSet(undefined, opts)).toEqual({
      name: VISITOR_COOKIE,
      value: VALID,
      httpOnly: true,
      sameSite: "lax",
      secure: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
  });

  it("ersätter ett ogiltigt värde med ett nytt id", () => {
    expect(visitorCookieToSet("hacker", opts)?.value).toBe(VALID);
  });

  it("sätter inte secure i utveckling", () => {
    expect(visitorCookieToSet(undefined, { ...opts, production: false })?.secure).toBe(false);
  });
});

describe("readVisitorId", () => {
  it("hittar id:t bland andra cookies", () => {
    expect(readVisitorId(`tema=mork; ${VISITOR_COOKIE}=${VALID}; annat=1`)).toBe(VALID);
  });

  it.each([
    ["ingen Cookie-header", null],
    ["tom header", ""],
    ["bara andra cookies", "tema=mork"],
    ["ogiltigt värde", `${VISITOR_COOKIE}=hacker`],
    ["liknande namn", `x${VISITOR_COOKIE}=${VALID}`],
  ])("ger null för %s", (_label, header) => {
    expect(readVisitorId(header)).toBeNull();
  });
});
