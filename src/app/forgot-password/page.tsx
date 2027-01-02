import type { Metadata } from "next";

import { AuthCard, ForgotForm } from "@/components/auth/auth-forms";

export const metadata: Metadata = { title: "Passwort vergessen · Arabisan" };

export default function ForgotPasswordPage() {
  return (
    <AuthCard title="Passwort vergessen?" intro="Gib deine E-Mail-Adresse ein. Wir schicken dir einen Link, mit dem du ein neues Passwort festlegst.">
      <ForgotForm />
    </AuthCard>
  );
}
