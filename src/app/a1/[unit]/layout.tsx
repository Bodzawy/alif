import type { ReactNode } from "react";

import { Locked } from "@/components/billing/locked";
import { currentUser } from "@/lib/server/auth";
import { canOpen } from "@/lib/server/billing";

// A1 is a paid level (src/lib/billing.ts); the list of lessons (/a1) stays open.
export default async function A1Gate({ children }: { children: ReactNode }) {
  return canOpen(await currentUser(), { level: "a1" }) ? children : <Locked level="a1" />;
}
