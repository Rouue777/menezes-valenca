"use client";

import { useEffect, useState } from "react";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { BrandMark } from "@/components/visuals/brand-mark";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

const scrollThreshold = 24;

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => {
      const nextState = window.scrollY > scrollThreshold;
      setIsScrolled((currentState) => currentState === nextState ? currentState : nextState);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b text-text-on-dark transition-[background-color,border-color,box-shadow,backdrop-filter] duration-[var(--duration-default)]",
        isScrolled
          ? "border-[var(--border-on-dark)] bg-background-dark/95 shadow-[0_8px_24px_rgba(0,0,0,0.08)] backdrop-blur-md"
          : "border-transparent bg-background-dark",
      )}
    >
      <Container size="wide">
        <div className="flex min-h-18 items-center justify-between gap-4 xl:grid xl:min-h-20 xl:grid-cols-[auto_1fr_auto] xl:gap-8">
          <a
            aria-label="Menezes & Valença — ir para o início"
            className="inline-flex shrink-0 rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus)]"
            href="#inicio"
          >
            <BrandMark variant="compact" />
          </a>

          <nav aria-label="Navegação principal" className="hidden justify-self-center xl:block">
            <ul className="flex items-center gap-1">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    className="group relative inline-flex min-h-11 items-center px-3 font-sans text-[0.8125rem] font-medium text-text-muted-dark transition-colors duration-150 hover:text-text-on-dark focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus)]"
                    href={item.href}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-1.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-150 motion-safe:group-hover:scale-x-100 motion-safe:group-focus-visible:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden justify-self-end xl:block">
            <TextLink href="#contato" showArrow>
              Informações de contato
            </TextLink>
          </div>

          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
