import type { ReactNode } from "react";

import { Locked } from "@/components/billing/locked";
import { currentUser } from "@/lib/server/auth";
import { canOpen } from "@/lib/server/billing";

// Alif and Ba are free; the other letters belong to the paid level A0.
export default async function A0LetterGate({ children, params }: { children: ReactNode; params: Promise<{ letter: string }> }) {
  const { letter } = await params;
  return canOpen(await currentUser(), { level: "a0-letter", letter }) ? children : <Locked level="a0" letter />;
}
