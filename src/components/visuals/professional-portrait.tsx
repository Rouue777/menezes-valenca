import Image from "next/image";
import type { Professional } from "@/types/content";

type ProfessionalPortraitProps = {
  number: string;
  professional: Professional;
};

export function ProfessionalPortrait({ number, professional }: ProfessionalPortraitProps) {
  if (professional.image && professional.imageAlt) {
    return (
      <figure className="relative aspect-4/5 overflow-hidden bg-surface-dark">
        <Image
          fill
          alt={professional.imageAlt}
          className="object-cover"
          sizes="(min-width: 1440px) 620px, (min-width: 768px) calc(50vw - 64px), calc(100vw - 40px)"
          src={professional.image}
        />
      </figure>
    );
  }

  return (
    <figure
      aria-hidden="true"
      className="relative aspect-4/5 overflow-hidden bg-background-dark-soft"
    >
      <div className="absolute inset-y-0 left-[18%] w-px bg-[var(--border-on-dark)]" />
      <div className="absolute inset-y-[12%] right-[14%] w-px bg-accent-dark" />
      <div className="absolute bottom-0 left-0 h-[68%] w-[58%] border-r border-t border-[var(--border-on-dark)] bg-surface-dark" />
      <div className="absolute -bottom-[10%] left-[14%] h-[74%] w-[68%] rounded-t-full border border-[var(--border-on-dark)]" />
      <div className="absolute right-[14%] top-[12%] h-px w-[34%] bg-accent" />
      <span className="absolute bottom-6 right-6 font-serif text-[clamp(3rem,7vw,5rem)] font-medium leading-none text-text-on-dark/20 md:bottom-8 md:right-8">
        {number}
      </span>
    </figure>
  );
}
