import type { ReactNode } from "react";

import { Locked } from "@/components/billing/locked";
import { currentUser } from "@/lib/server/auth";
import { canOpen } from "@/lib/server/billing";

// The A0 word lessons belong to the paid level A0.
export default async function A0WordsGate({ children }: { children: ReactNode }) {
  return canOpen(await currentUser(), { level: "a0" }) ? children : <Locked level="a0" />;
}
