import type { Metadata } from "next";

import { AuthCard, ResetForm } from "@/components/auth/auth-forms";

export const metadata: Metadata = { title: "Neues Passwort · Arabisan" };

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  return (
    <AuthCard title="Neues Passwort festlegen">
      {token ? <ResetForm token={token} /> : <p>Der Link ist unvollständig. Bitte fordere einen neuen an.</p>}
    </AuthCard>
  );
}
