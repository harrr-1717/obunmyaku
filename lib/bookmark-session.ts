import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";

export const BOOKMARK_AUTH_COOKIE = "bookmark_auth";
const SESSION_MAX_AGE = 60 * 60 * 24; // 24時間

function getSecret(): string {
  return process.env.SESSION_SECRET ?? "dev-secret-change-in-production";
}

function sign(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("hex");
}

export function createSessionToken(bookmarkId: string): string {
  const payload = JSON.stringify({
    bookmarkId,
    exp: Date.now() + SESSION_MAX_AGE * 1000,
  });
  const signature = sign(payload);
  return Buffer.from(`${payload}.${signature}`).toString("base64url");
}

export function verifySessionToken(
  token: string,
  bookmarkId: string,
): boolean {
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const separatorIndex = decoded.lastIndexOf(".");
    if (separatorIndex === -1) return false;

    const payload = decoded.slice(0, separatorIndex);
    const signature = decoded.slice(separatorIndex + 1);
    const expected = sign(payload);

    const sigBuffer = Buffer.from(signature, "utf8");
    const expectedBuffer = Buffer.from(expected, "utf8");
    if (
      sigBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(sigBuffer, expectedBuffer)
    ) {
      return false;
    }

    const data = JSON.parse(payload) as { bookmarkId: string; exp: number };
    if (data.bookmarkId !== bookmarkId) return false;
    if (Date.now() > data.exp) return false;

    return true;
  } catch {
    return false;
  }
}

function parseCookieValue(
  cookieHeader: string,
  name: string,
): string | undefined {
  for (const part of cookieHeader.split(";")) {
    const [key, ...valueParts] = part.trim().split("=");
    if (key === name) {
      return decodeURIComponent(valueParts.join("="));
    }
  }
  return undefined;
}

export function isAuthenticated(
  request: Request,
  bookmarkId: string,
): boolean {
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) return false;

  const token = parseCookieValue(cookieHeader, BOOKMARK_AUTH_COOKIE);
  if (!token) return false;

  return verifySessionToken(token, bookmarkId);
}

export function setSessionCookie(
  response: NextResponse,
  bookmarkId: string,
): NextResponse {
  const token = createSessionToken(bookmarkId);
  response.cookies.set(BOOKMARK_AUTH_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE,
    path: "/",
  });
  return response;
}
