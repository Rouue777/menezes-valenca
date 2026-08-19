import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export type BrandMarkVariant = "full" | "compact";
export type BrandMarkTheme = "light" | "dark";

type BrandMarkProps = {
  variant?: BrandMarkVariant;
  theme?: BrandMarkTheme;
  className?: string;
};

export function BrandMark({ className, theme = "dark", variant = "full" }: BrandMarkProps) {
  const isCompact = variant === "compact";

  return (
    <span
      aria-label={`${siteConfig.name}, Advocacia Empresarial`}
      className={cn("inline-flex min-w-0 items-center gap-3", className)}
      role="img"
    >
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border border-accent-dark font-serif text-lg font-semibold leading-none tracking-[-0.05em] text-accent"
      >
        MV
      </span>
      <span aria-hidden="true" className={cn("min-w-0 flex-col", isCompact ? "hidden sm:flex" : "flex")}>
        <span
          className={cn(
            "truncate font-serif text-xl font-semibold leading-none tracking-[-0.02em]",
            theme === "dark" ? "text-text-on-dark" : "text-text-on-light",
          )}
        >
          {siteConfig.name}
        </span>
        <span
          className={cn(
            "mt-1.5 font-sans text-[0.625rem] font-semibold uppercase leading-none tracking-[0.16em]",
            theme === "dark" ? "text-text-muted-dark" : "text-text-muted-light",
            isCompact && "hidden",
          )}
        >
          Advocacia Empresarial
        </span>
      </span>
    </span>
  );
}
