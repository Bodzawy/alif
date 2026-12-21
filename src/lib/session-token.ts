// The session cookie: "<session id>.<expires (seconds)>.<signature>". The signature (HMAC-SHA256 with
// SESSION_SECRET) lets the middleware – which cannot open the database – tell a real cookie from a made-up one.
// Whether the session still exists is checked against the database (src/lib/server/auth.ts).
// Uses only Web Crypto, so it runs in the middleware as well as in the route handlers.

export const SESSION_COOKIE = "alif_session";
export const SESSION_DAYS = 30;

function secret(): string {
  const value = process.env.SESSION_SECRET;
  if (value) return value;
  if (process.env.NODE_ENV === "production") throw new Error("SESSION_SECRET is not set");
  return "alif-development-secret";
}

const encoder = new TextEncoder();

function toBase64Url(bytes: ArrayBuffer): string {
  let text = "";
  for (const byte of new Uint8Array(bytes)) text += String.fromCharCode(byte);
  return btoa(text).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sign(payload: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return toBase64Url(await crypto.subtle.sign("HMAC", key, encoder.encode(payload)));
}

function sameText(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function makeSessionCookie(sessionId: string, expiresAtSeconds: number): Promise<string> {
  const payload = `${sessionId}.${expiresAtSeconds}`;
  return `${payload}.${await sign(payload)}`;
}

/** The session id of a genuine, unexpired cookie – otherwise null. */
export async function readSessionCookie(value: string | undefined, nowSeconds = Math.floor(Date.now() / 1000)): Promise<string | null> {
  if (!value) return null;
  const parts = value.split(".");
  if (parts.length !== 3) return null;
  const [id, expires, signature] = parts as [string, string, string];
  if (!id || !/^\d+$/.test(expires) || Number(expires) < nowSeconds) return null;
  return sameText(signature, await sign(`${id}.${expires}`)) ? id : null;
}
