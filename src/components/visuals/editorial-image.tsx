import Image from "next/image";
import type { Insight } from "@/types/content";

export function EditorialImage({ insight }: { insight: Insight }) {
  if (insight.image && insight.imageAlt) {
    return (
      <figure className="relative aspect-16/10 overflow-hidden bg-surface-dark">
        <Image
          fill
          alt={insight.imageAlt}
          className="object-cover"
          sizes="(min-width: 1024px) 56vw, calc(100vw - 48px)"
          src={insight.image}
        />
      </figure>
    );
  }

  return (
    <figure
      aria-hidden="true"
      className="relative aspect-16/10 overflow-hidden bg-background-dark-soft"
    >
      <div className="absolute inset-y-0 left-[16%] w-px bg-[var(--border-on-dark)]" />
      <div className="absolute inset-x-0 top-[24%] h-px bg-[var(--border-on-dark)]" />
      <div className="absolute bottom-0 left-0 h-[54%] w-[42%] bg-surface-dark" />
      <div className="absolute bottom-[16%] left-[16%] h-[36%] w-[34%] border border-[var(--border-on-dark)] bg-background-dark" />
      <div className="absolute bottom-0 left-[42%] h-[38%] w-[24%] border-l border-t border-[var(--border-on-dark)] bg-surface-dark/70" />
      <div className="absolute right-[14%] top-[24%] h-[38%] w-px bg-accent-dark" />
      <div className="absolute right-[14%] top-[24%] h-px w-[28%] bg-accent" />
      <div className="absolute bottom-[14%] right-[8%] h-[22%] w-[26%] border border-[var(--border-on-dark)] bg-background-dark" />
    </figure>
  );
}
