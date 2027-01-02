import type { Metadata } from "next";

import { AuthCard, LoginForm } from "@/components/auth/auth-forms";

export const metadata: Metadata = { title: "Anmelden · Arabisan" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <AuthCard title="Anmelden" intro="Melde dich an, um mit Arabisan zu lernen. Dein Fortschritt und deine Ergebnisse werden in deinem Konto gespeichert.">
      <LoginForm next={next ?? null} />
    </AuthCard>
  );
}
