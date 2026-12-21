import "server-only";

import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

import { cookies, headers } from "next/headers";

import { isCountryCode } from "@/lib/countries";
import { makeSessionCookie, readSessionCookie, SESSION_COOKIE, SESSION_DAYS } from "@/lib/session-token";

import { getDb, nowIso } from "./db";

const scrypt = promisify(scryptCallback) as (password: string, salt: Buffer, keylen: number) => Promise<Buffer>;

export type Role = "user" | "admin";

export type User = {
  id: number;
  email: string;
  name: string;
  phone: string | null;
  age: number | null;
  gender: "male" | "female" | null;
  country: string | null;
  role: Role;
  emailVerified: boolean;
  plan: string;
  planExpiresAt: string | null;
  createdAt: string;
  lastLoginAt: string | null;
  lastSeenAt: string | null;
  lastPath: string | null;
};

type UserRow = {
  id: number; email: string; name: string; password_hash: string | null; phone: string | null; age: number | null; gender: string | null;
  country: string | null; role: string; email_verified_at: string | null; plan: string; plan_expires_at: string | null; created_at: string;
  last_login_at: string | null; last_seen_at: string | null; last_path: string | null;
};

export function toUser(row: UserRow): User {
  return {
    id: row.id, email: row.email, name: row.name, phone: row.phone, age: row.age, gender: row.gender === "male" || row.gender === "female" ? row.gender : null,
    country: row.country, role: row.role === "admin" ? "admin" : "user", emailVerified: Boolean(row.email_verified_at), plan: row.plan, planExpiresAt: row.plan_expires_at,
    createdAt: row.created_at, lastLoginAt: row.last_login_at, lastSeenAt: row.last_seen_at, lastPath: row.last_path,
  };
}

// ---------- passwords ----------

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = await scrypt(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string | null): Promise<boolean> {
  if (!stored) return false;
  const [kind, saltHex, hashHex] = stored.split("$");
  if (kind !== "scrypt" || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  const actual = await scrypt(password, Buffer.from(saltHex, "hex"), expected.length);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

// ---------- registration data ----------

export type RegistrationInput = { name?: unknown; email?: unknown; password?: unknown; phone?: unknown; age?: unknown; gender?: unknown; country?: unknown; consent?: unknown };

export type CleanRegistration = { name: string; email: string; password: string; phone: string; age: number; gender: "male" | "female"; country: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** The checked data, or the German message of the first problem (shown to the learner as it is). */
export function checkRegistration(input: RegistrationInput): { ok: true; data: CleanRegistration } | { ok: false; field: string; error: string } {
  const fail = (field: string, error: string) => ({ ok: false as const, field, error });
  const name = typeof input.name === "string" ? input.name.trim().replace(/\s+/g, " ") : "";
  if (name.length < 2 || name.length > 80) return fail("name", "Bitte gib deinen Namen ein.");
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  if (!EMAIL.test(email) || email.length > 160) return fail("email", "Bitte gib eine gültige E-Mail-Adresse ein.");
  const password = typeof input.password === "string" ? input.password : "";
  if (password.length < 8) return fail("password", "Das Passwort braucht mindestens 8 Zeichen.");
  if (password.length > 200) return fail("password", "Das Passwort ist zu lang.");
  const phone = typeof input.phone === "string" ? input.phone.trim() : "";
  if (!/^\+?[0-9 ()/.-]{6,24}$/.test(phone)) return fail("phone", "Bitte gib eine gültige Telefonnummer ein.");
  const age = typeof input.age === "number" ? input.age : typeof input.age === "string" && input.age.trim() ? Number(input.age) : NaN;
  if (!Number.isInteger(age) || age < 1 || age > 120) return fail("age", "Bitte gib dein Alter ein (Zahl).");
  const gender = input.gender === "male" || input.gender === "female" ? input.gender : null;
  if (!gender) return fail("gender", "Bitte wähle männlich oder weiblich.");
  if (!isCountryCode(input.country)) return fail("country", "Bitte wähle dein Land.");
  if (input.consent !== true) return fail("consent", "Bitte stimme der Datenschutzerklärung zu.");
  return { ok: true, data: { name, email, password, phone, age, gender, country: input.country } };
}

/** Who is an administrator: the addresses in ADMIN_EMAILS (comma separated) – once the address is confirmed. */
export function isAdminEmail(email: string): boolean {
  return (process.env.ADMIN_EMAILS ?? "").split(",").map((item) => item.trim().toLowerCase()).filter(Boolean).includes(email.toLowerCase());
}

/** A confirmed address in ADMIN_EMAILS makes an administrator. */
export function promoteIfAdmin(userId: number): void {
  const db = getDb();
  const row = db.prepare("SELECT email, role, email_verified_at FROM users WHERE id = ?").get(userId) as { email: string; role: string; email_verified_at: string | null } | undefined;
  if (row && row.role !== "admin" && row.email_verified_at && isAdminEmail(row.email)) db.prepare("UPDATE users SET role = 'admin' WHERE id = ?").run(userId);
}

export function findUserByEmail(email: string): (UserRow & { password_hash: string | null }) | undefined {
  return getDb().prepare("SELECT * FROM users WHERE email = ?").get(email.trim().toLowerCase()) as UserRow | undefined;
}

export async function createUser(data: CleanRegistration): Promise<number> {
  const passwordHash = await hashPassword(data.password);
  const now = nowIso();
  const result = getDb()
    .prepare("INSERT INTO users (email, name, password_hash, phone, age, gender, country, consent_at, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .run(data.email, data.name, passwordHash, data.phone, data.age, data.gender, data.country, now, now);
  return Number(result.lastInsertRowid);
}

// ---------- one-time tokens (email confirmation, password reset) ----------

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

export function createToken(userId: number, kind: "verify" | "reset", hours: number): string {
  const token = randomBytes(32).toString("base64url");
  getDb().prepare("INSERT INTO tokens (token_hash, user_id, kind, expires_at) VALUES (?, ?, ?, ?)").run(hashToken(token), userId, kind, Math.floor(Date.now() / 1000) + hours * 3600);
  return token;
}

/** The user the token belongs to; the token is used up. */
export function consumeToken(token: string, kind: "verify" | "reset"): number | null {
  const db = getDb();
  const row = db.prepare("SELECT user_id, expires_at, used_at FROM tokens WHERE token_hash = ? AND kind = ?").get(hashToken(token), kind) as { user_id: number; expires_at: number; used_at: string | null } | undefined;
  if (!row || row.used_at || row.expires_at < Math.floor(Date.now() / 1000)) return null;
  db.prepare("UPDATE tokens SET used_at = ? WHERE token_hash = ?").run(nowIso(), hashToken(token));
  return row.user_id;
}

export async function appUrl(): Promise<string> {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/$/, "");
  const list = await headers();
  const host = list.get("x-forwarded-host") ?? list.get("host") ?? "localhost:3000";
  const proto = list.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

// ---------- sessions ----------

export async function startSession(userId: number): Promise<void> {
  const id = randomBytes(24).toString("base64url");
  const expires = Math.floor(Date.now() / 1000) + SESSION_DAYS * 86400;
  const list = await headers();
  const ip = list.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  const db = getDb();
  db.prepare("INSERT INTO sessions (id, user_id, created_at, expires_at, ip, user_agent) VALUES (?, ?, ?, ?, ?, ?)").run(id, userId, nowIso(), expires, ip, list.get("user-agent")?.slice(0, 200) ?? null);
  db.prepare("UPDATE users SET last_login_at = ?, last_seen_at = ? WHERE id = ?").run(nowIso(), nowIso(), userId);
  db.prepare("DELETE FROM sessions WHERE expires_at < ?").run(Math.floor(Date.now() / 1000));
  (await cookies()).set(SESSION_COOKIE, await makeSessionCookie(id, expires), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
}

export async function endSession(): Promise<void> {
  const store = await cookies();
  const id = await readSessionCookie(store.get(SESSION_COOKIE)?.value);
  if (id) getDb().prepare("DELETE FROM sessions WHERE id = ?").run(id);
  store.delete(SESSION_COOKIE);
}

/** The logged-in user of this request, or null. */
export async function currentUser(): Promise<User | null> {
  const id = await readSessionCookie((await cookies()).get(SESSION_COOKIE)?.value);
  if (!id) return null;
  const db = getDb();
  const row = db
    .prepare("SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.id = ? AND sessions.expires_at >= ?")
    .get(id, Math.floor(Date.now() / 1000)) as UserRow | undefined;
  if (!row) return null;
  const now = Date.now();
  if (!row.last_seen_at || now - Date.parse(row.last_seen_at) > 60_000) db.prepare("UPDATE users SET last_seen_at = ? WHERE id = ?").run(nowIso(), row.id);
  return toUser(row);
}

export async function dropOtherSessions(userId: number): Promise<void> {
  getDb().prepare("DELETE FROM sessions WHERE user_id = ?").run(userId);
}
