import { NextResponse } from "next/server";

import { A2_VISIBLE } from "@/lib/features";
import { currentUser } from "@/lib/server/auth";
import { listLearners } from "@/lib/server/admin";

export const dynamic = "force-dynamic";

const cell = (value: unknown) => {
  const text = String(value ?? "");
  // A cell that starts like a formula is made harmless for spreadsheets.
  const safe = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
};

/** The learners as a CSV file (Excel): the same filter as the list. */
export async function GET(request: Request) {
  const user = await currentUser();
  if (!user || user.role !== "admin") return new NextResponse("Forbidden", { status: 403 });
  const params = new URL(request.url).searchParams;
  const rows = listLearners({ q: params.get("q") ?? undefined, country: params.get("country") ?? undefined, level: params.get("level") ?? undefined });
  const header = ["Name", "E-Mail", "Telefon", "Alter", "Geschlecht", "Land", "Registriert", "Zuletzt aktiv", "A0 fertig", "A1 Lektionen fertig", ...(A2_VISIBLE ? ["A2 Lektionen fertig"] : []), "Durchschnitt Lektion %"];
  const lines = rows.map((r) => [r.name, r.email, r.phone, r.age, r.gender, r.country, r.createdAt, r.lastSeenAt, r.done.a0, r.done.a1, ...(A2_VISIBLE ? [r.done.a2] : []), r.started ? r.average : ""].map(cell).join(","));
  // The BOM makes Excel read the file as UTF-8 (Arabic names).
  return new NextResponse(`\uFEFF${[header.map(cell).join(","), ...lines].join("\r\n")}`, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="alif-lernende.csv"', "Cache-Control": "no-store" },
  });
}
