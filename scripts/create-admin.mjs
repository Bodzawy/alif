// Creates (or updates) an administrator account directly in the accounts database.
//   node scripts/create-admin.mjs <email> <name> <country code>      (the password comes from the first line of stdin or ADMIN_PASSWORD)
// On the server it reads ALIF_DB_PATH from .env.production. The account is confirmed and has the role "admin".
import { randomBytes, scryptSync } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

import Database from "better-sqlite3";

const [email, name = "Admin", country = "DE"] = process.argv.slice(2);
if (!email) {
  console.error("usage: node scripts/create-admin.mjs <email> <name> <country>");
  process.exit(1);
}
let password = process.env.ADMIN_PASSWORD;
if (!password) password = fs.readFileSync(0, "utf8").split(/\r?\n/)[0];
if (!password || password.length < 8) {
  console.error("The password needs at least 8 characters.");
  process.exit(1);
}

let file = process.env.ALIF_DB_PATH;
if (!file && fs.existsSync(".env.production")) {
  const line = fs
    .readFileSync(".env.production", "utf8")
    .split(/\r?\n/)
    .find((l) => l.startsWith("ALIF_DB_PATH="));
  if (line) file = line.slice("ALIF_DB_PATH=".length).trim();
}
file ??= path.join(process.cwd(), "data", "alif.db");
fs.mkdirSync(path.dirname(file), { recursive: true });
const db = new Database(file);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

if (!db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'users'").get()) {
  console.error(`The accounts database ${file} has no tables yet: open the website once (for example the log-in page) and run this again.`);
  process.exit(1);
}

const salt = randomBytes(16);
const hash = `scrypt$${salt.toString("hex")}$${scryptSync(password, salt, 64).toString("hex")}`;
const now = new Date().toISOString();
const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email.toLowerCase());
if (existing) {
  db.prepare("UPDATE users SET name = ?, password_hash = ?, country = ?, role = 'admin', email_verified_at = COALESCE(email_verified_at, ?), consent_at = COALESCE(consent_at, ?) WHERE id = ?").run(name, hash, country, now, now, existing.id);
  // The old log-ins of this account end: the new password counts from now on.
  db.prepare("DELETE FROM sessions WHERE user_id = ?").run(existing.id);
  console.log(`Updated ${email.toLowerCase()} (administrator, password set).`);
} else {
  db.prepare("INSERT INTO users (email, name, password_hash, country, role, email_verified_at, consent_at, created_at) VALUES (?, ?, ?, ?, 'admin', ?, ?, ?)").run(email.toLowerCase(), name, hash, country, now, now, now);
  console.log(`Created ${email.toLowerCase()} (administrator).`);
}
