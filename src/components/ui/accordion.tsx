import type { FaqItem } from "@/types/content";

export function Accordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-[var(--border-on-light)] border-y border-[var(--border-on-light)]">
      {items.map((item) => (
        <details key={item.id} className="group">
          <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-5 py-5 font-sans font-semibold leading-snug text-text-on-light focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-on-light)] md:min-h-24 md:gap-8 md:py-6 [&::-webkit-details-marker]:hidden">
            <span className="max-w-[54ch]">{item.question}</span>
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center border border-[var(--border-on-light)] font-sans text-xl font-normal leading-none text-accent-dark transition-[border-color,transform] duration-150 motion-safe:group-open:rotate-180 group-open:border-accent-dark"
            >
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </span>
          </summary>
          <div className="pb-7 pr-12 md:pb-8 md:pr-16">
            <p className="max-w-[62ch] font-sans leading-relaxed text-text-muted-light">
              {item.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
