import { T } from "@/i18n/use-locale";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary pt-1.5 font-arabic text-xl font-bold leading-none text-primary-foreground shadow-sm",
        className
      )}
    >
      أ
    </span>
  );
}

/** The site's name as the learner reads it (Arabic in the Arabic interface), under the Alif of the logo. */
export function BrandName({ className }: { className?: string }) {
  return (
    <span className={cn("block whitespace-nowrap font-bold leading-tight tracking-tight", className)} data-testid="brand-name">
      <T>Arabisan</T>
    </span>
  );
}
