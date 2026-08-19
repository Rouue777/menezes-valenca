import { cn } from "@/lib/utils";
import type { ContactChannel } from "@/types/content";

type ContactLinkProps = {
  channel: ContactChannel;
  className?: string;
  variant?: "light" | "dark";
};

export function ContactLink({ channel, className, variant = "light" }: ContactLinkProps) {
  const labelColor = variant === "light" ? "text-text-muted-light" : "text-text-subtle-dark";
  const valueColor = variant === "light" ? "text-text-on-light" : "text-text-on-dark";
  const interactionColor = variant === "light"
    ? "hover:text-background-dark-soft focus-visible:outline-[var(--focus-on-light)]"
    : "hover:text-accent-light focus-visible:outline-[var(--focus-on-dark)]";
  const isExternal = channel.href?.startsWith("http") ?? false;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <dt className={cn("font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[0.14em]", labelColor)}>
        {channel.label}
      </dt>
      <dd>
        {channel.value && channel.href ? (
          <a
            aria-label={`${channel.label}: ${channel.value}`}
            className={cn(
              "group inline-flex items-center gap-2 font-sans font-medium underline decoration-current/30 underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-3",
              valueColor,
              interactionColor,
            )}
            href={channel.href}
            rel={isExternal ? "noopener noreferrer" : undefined}
            target={isExternal ? "_blank" : undefined}
          >
            <span>{channel.value}</span>
            <span aria-hidden="true" className="transition-transform duration-150 motion-safe:group-hover:translate-x-0.5">↗</span>
          </a>
        ) : (
          <span className={cn("font-sans text-sm", variant === "light" ? "text-text-muted-light" : "text-text-muted-dark")}>
            A definir
          </span>
        )}
      </dd>
    </div>
  );
}
