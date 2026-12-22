// The plans (shared by the server, the pricing page and the tests). Prices in euro cents, VAT included.
// Each level is a single payment that opens the level for ACCESS_MONTHS months.

export type PaidLevel = "a0" | "a1";

export const PLANS: Record<PaidLevel, { name: string; title: string; cents: number }> = {
  a0: { name: "A0", title: "Buchstaben & erste Wörter", cents: 2000 },
  a1: { name: "A1", title: "Lektionen", cents: 4000 },
};

export const ACCESS_MONTHS = 2;
export const CURRENCY = "eur";

/** The letters of A0 open to everybody with an account: Alif and Ba (the ids of src/lib/pronunciation/letters.ts). */
export const FREE_LETTERS: readonly string[] = ["alif", "baa"];

/** Free accounts: spoken-word evaluations and spoken texts for the whole time (not per day); the environment can change them. */
export const FREE_LIMITS = { speech: 30, tts: 100 } as const;
/** Paying learners: a daily limit that only stops misuse. */
export const PAID_DAILY_LIMIT = 300;

export const isPaidLevel = (value: unknown): value is PaidLevel => value === "a0" || value === "a1";

export const formatPrice = (cents: number) => `${(cents / 100).toLocaleString("de-DE", { minimumFractionDigits: 0 })} €`;
