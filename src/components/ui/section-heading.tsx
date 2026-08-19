import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
  as?: "h2" | "h3";
  className?: string;
};

export function SectionHeading({
  align = "left",
  as = "h2",
  className,
  description,
  eyebrow,
  theme = "light",
  title,
}: SectionHeadingProps) {
  const Heading = as;

  return (
    <header
      className={cn(
        "flex max-w-3xl flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
        theme === "dark" ? "text-text-on-dark" : "text-text-on-light",
        className,
      )}
    >
      {eyebrow ? <Eyebrow variant={theme}>{eyebrow}</Eyebrow> : null}
      <Heading
        className={cn(
          "max-w-[18ch] font-serif font-medium tracking-[-0.02em]",
          as === "h2" ? "text-[length:var(--text-h2)]" : "text-[length:var(--text-h3)]",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={cn(
            "max-w-[65ch] font-sans text-[length:var(--text-lead)] leading-relaxed",
            theme === "dark" ? "text-text-muted-dark" : "text-text-muted-light",
          )}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
