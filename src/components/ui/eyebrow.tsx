import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = ComponentPropsWithoutRef<"p"> & {
  variant?: "light" | "dark";
};

export function Eyebrow({ children, className, variant = "light", ...props }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-sans text-[var(--text-label)] font-semibold uppercase leading-none tracking-[0.18em]",
        variant === "light" ? "text-text-muted-light" : "text-accent-light",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-px w-8 shrink-0",
          variant === "light" ? "bg-accent-dark" : "bg-current",
        )}
      />
      <span>{children}</span>
    </p>
  );
}
