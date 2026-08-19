import { cn } from "@/lib/utils";

type DividerProps = {
  className?: string;
  variant?: "light" | "dark";
  accent?: boolean;
  "aria-hidden"?: boolean;
};

export function Divider({ accent = false, className, variant = "light", "aria-hidden": ariaHidden = true }: DividerProps) {
  return (
    <div
      aria-hidden={ariaHidden}
      className={cn(
        "relative h-px w-full",
        variant === "light" ? "bg-[var(--border-on-light)]" : "bg-[var(--border-on-dark)]",
        className,
      )}
      role="separator"
    >
      {accent ? <span className="absolute inset-y-0 left-0 w-12 bg-accent-dark" /> : null}
    </div>
  );
}
