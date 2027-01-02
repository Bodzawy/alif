import type { Metadata } from "next";

import { AuthCard, RegisterForm } from "@/components/auth/auth-forms";

export const metadata: Metadata = { title: "Registrieren · Arabisan" };

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <AuthCard title="Konto erstellen" intro="Mit einem Konto speichert Arabisan, wo du stehst und wie du bei jeder Übung abgeschnitten hast.">
      <RegisterForm next={next ?? null} />
    </AuthCard>
  );
}
