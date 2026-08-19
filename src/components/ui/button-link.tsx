import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { NavigationItem } from "@/types/content";

type ButtonLinkProps = Omit<ComponentPropsWithoutRef<"a">, "children" | "href"> & {
  href: NavigationItem["href"];
  children: ReactNode;
  variant?: "gold" | "dark" | "outline-light" | "outline-dark";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
};

const variants = {
  gold: "bg-accent-dark text-background-dark hover:bg-accent active:bg-accent-light focus-visible:outline-[var(--focus-on-dark)]",
  dark: "bg-background-dark text-text-on-dark hover:bg-surface-dark active:bg-background-dark-soft focus-visible:outline-[var(--focus-on-light)]",
  "outline-light": "border border-[var(--border-on-dark)] text-text-on-dark hover:border-accent-light hover:text-accent-light focus-visible:outline-[var(--focus-on-dark)]",
  "outline-dark": "border border-[var(--border-on-light)] text-text-on-light hover:border-accent-dark hover:text-background-dark-soft focus-visible:outline-[var(--focus-on-light)]",
} as const;

const sizes = {
  sm: "min-h-10 px-4 py-2 text-sm",
  md: "min-h-12 px-5 py-3 text-sm",
  lg: "min-h-13 px-6 py-3 text-base",
} as const;

export function ButtonLink({
  "aria-disabled": ariaDisabled,
  children,
  className,
  href,
  icon,
  iconPosition = "left",
  size = "md",
  tabIndex,
  variant = "gold",
  ...props
}: ButtonLinkProps) {
  const disabled = ariaDisabled === true || ariaDisabled === "true";
  const iconElement = icon ? (
    <span aria-hidden="true" className="inline-flex size-4 shrink-0 items-center justify-center [&>svg]:size-full">
      {icon}
    </span>
  ) : null;

  return (
    <a
      aria-disabled={disabled || undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] font-semibold leading-none transition-[color,background-color,border-color,transform] duration-150 motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-3 aria-disabled:pointer-events-none aria-disabled:opacity-55",
        variants[variant],
        sizes[size],
        className,
      )}
      href={disabled ? undefined : href}
      tabIndex={disabled ? -1 : tabIndex}
      {...props}
    >
      {iconPosition === "left" ? iconElement : null}
      <span>{children}</span>
      {iconPosition === "right" ? iconElement : null}
    </a>
  );
}
