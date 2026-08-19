import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { NavigationItem } from "@/types/content";

type TextLinkProps = Omit<ComponentPropsWithoutRef<"a">, "children" | "href"> & {
  href: NavigationItem["href"];
  children: ReactNode;
  showArrow?: boolean;
  variant?: "light" | "dark";
};

export function TextLink({ children, className, showArrow = false, variant = "light", ...props }: TextLinkProps) {
  return (
    <a
      className={cn(
        "group inline-flex items-center gap-2 border-b pb-0.5 font-sans text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-3",
        variant === "light"
          ? "border-[var(--border-on-dark)] text-text-on-dark hover:border-accent-light hover:text-accent-light focus-visible:outline-[var(--focus-on-dark)]"
          : "border-[var(--border-on-light)] text-text-on-light hover:border-accent-dark hover:text-background-dark-soft focus-visible:outline-[var(--focus-on-light)]",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {showArrow ? <span aria-hidden="true" className="transition-transform duration-150 motion-safe:group-hover:translate-x-1">→</span> : null}
    </a>
  );
}
