import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = ComponentPropsWithoutRef<"div"> & {
  size?: "default" | "wide" | "narrow";
};

const sizes = {
  default: "max-w-[var(--container-default)]",
  wide: "max-w-[var(--container-wide)]",
  narrow: "max-w-[var(--container-narrow)]",
} as const;

export function Container({ className, size = "default", ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-6 md:px-10 lg:px-16 2xl:px-18",
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
