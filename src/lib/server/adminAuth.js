import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "mai_admin_session";
const SESSION_DURATION_SECONDS = 8 * 60 * 60;

function getSessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must contain at least 32 characters.");
  }
  return secret;
}

function safeCompare(left, right) {
  const leftHash = createHash("sha256").update(left).digest();
  const rightHash = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

export function isAdminRequest(request) {
  const cookieHeader = request.headers.get("cookie") || "";
  const cookie = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE_NAME}=`));

  if (!cookie) return false;

  try {
    const secret = getSessionSecret();
    const token = cookie.slice(COOKIE_NAME.length + 1);
    const [issuedAt, nonce, signature] = token.split(".");
    if (!issuedAt || !nonce || !signature || !/^[a-f0-9]{32}$/.test(nonce)) {
      return false;
    }

    const issuedAtMs = Number.parseInt(issuedAt, 36);
    const ageSeconds = (Date.now() - issuedAtMs) / 1000;
    if (!Number.isFinite(issuedAtMs) || ageSeconds < 0 || ageSeconds > SESSION_DURATION_SECONDS) {
      return false;
    }

    const expected = createHmac("sha256", secret)
      .update(`${issuedAt}.${nonce}`)
      .digest("base64url");
    return safeCompare(signature, expected);
  } catch {
    return false;
  }
}

export function createAdminSessionCookie() {
  const secret = getSessionSecret();
  const issuedAt = Date.now().toString(36);
  const nonce = randomBytes(16).toString("hex");
  const signature = createHmac("sha256", secret)
    .update(`${issuedAt}.${nonce}`)
    .digest("base64url");
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";

  return `${COOKIE_NAME}=${issuedAt}.${nonce}.${signature}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_DURATION_SECONDS}${secure}`;
}

export function clearAdminSessionCookie() {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secure}`;
}

export function isSameOriginRequest(request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;

  try {
    return new URL(origin).host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

export function isValidAdminPin(pin) {
  const expected = process.env.ADMIN_PIN;
  if (!expected || expected.length < 12 || typeof pin !== "string") {
    return false;
  }
  return safeCompare(pin, expected);
}

export function hasAdminCredentialsConfigured() {
  return Boolean(
    process.env.ADMIN_PIN &&
      process.env.ADMIN_PIN.length >= 12 &&
      process.env.ADMIN_SESSION_SECRET &&
      process.env.ADMIN_SESSION_SECRET.length >= 32
  );
}
