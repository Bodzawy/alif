import "server-only";

// Mail through Resend (https://resend.com). RESEND_API_KEY and MAIL_FROM ("Alif <noreply@your-domain>", a domain
// verified at Resend) come from the server's environment. Without a key the mail is written to the server log –
// enough to test, and to confirm the first accounts by hand.

export async function sendMail({ to, subject, text, html }: { to: string; subject: string; text: string; html: string }): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn(`[mail] RESEND_API_KEY is not set – mail to ${to} not sent.\n${subject}\n${text}`);
    return false;
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.MAIL_FROM ?? "Arabisan <onboarding@resend.dev>", to: [to], subject, text, html }),
    });
    if (!response.ok) console.error(`[mail] Resend answered ${response.status}: ${await response.text()}`);
    return response.ok;
  } catch (error) {
    console.error("[mail] sending failed", error);
    return false;
  }
}

const escapeHtml = (value: string) => value.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

function layout(title: string, body: string, buttonLabel: string, url: string) {
  return `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;color:#14213d">
<h2 style="color:#136d76">${escapeHtml(title)}</h2><p>${escapeHtml(body)}</p>
<p><a href="${url}" style="display:inline-block;background:#136d76;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:bold">${escapeHtml(buttonLabel)}</a></p>
<p style="font-size:12px;color:#667">${escapeHtml(url)}</p></div>`;
}

export function sendVerificationMail(to: string, name: string, url: string) {
  const body = `Hallo ${name}, bitte bestätige deine E-Mail-Adresse für Arabisan.`;
  return sendMail({ to, subject: "Arabisan – E-Mail-Adresse bestätigen", text: `${body}\n${url}`, html: layout("E-Mail bestätigen", body, "E-Mail bestätigen", url) });
}

export function sendResetMail(to: string, name: string, url: string) {
  const body = `Hallo ${name}, über diesen Link kannst du ein neues Passwort für Arabisan festlegen. Er gilt eine Stunde. Wenn du das nicht angefordert hast, ignoriere diese Mail.`;
  return sendMail({ to, subject: "Arabisan – Passwort zurücksetzen", text: `${body}\n${url}`, html: layout("Passwort zurücksetzen", body, "Neues Passwort festlegen", url) });
}
