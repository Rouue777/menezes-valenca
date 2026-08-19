"use client";

import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { BrandMark } from "@/components/visuals/brand-mark";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

const desktopQuery = "(min-width: 1280px)";
const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const menuTitleId = useId();

  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const mediaQuery = window.matchMedia(desktopQuery);
    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu();
    };

    mediaQuery.addEventListener("change", handleDesktopChange);
    return () => mediaQuery.removeEventListener("change", handleDesktopChange);
  }, [closeMenu]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    document.body.style.overflow = "hidden";

    const focusFrame = window.requestAnimationFrame(() => {
      const firstControl = panelRef.current?.querySelector<HTMLElement>(focusableSelector);
      (firstControl ?? panelRef.current)?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusableElements = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter((element) => element.tabIndex >= 0);

      if (focusableElements.length === 0) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [closeMenu, isOpen]);

  return (
    <div className="xl:hidden">
      <button
        ref={triggerRef}
        aria-controls={menuId}
        aria-expanded={isOpen}
        aria-label="Abrir menu de navegação"
        className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-on-dark)] text-text-on-dark transition-colors duration-150 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus)]"
        onClick={() => setIsOpen(true)}
        type="button"
      >
        <Menu aria-hidden="true" size={22} strokeWidth={1.7} />
      </button>

      <div
        aria-hidden={!isOpen}
        className={cn(
          "fixed inset-0 z-50 transition-[opacity,visibility] duration-[var(--duration-default)]",
          isOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0",
        )}
        inert={!isOpen}
      >
        <button
          aria-label="Fechar menu de navegação"
          className="absolute inset-0 cursor-default bg-black/55 backdrop-blur-[2px]"
          onClick={closeMenu}
          tabIndex={-1}
          type="button"
        />

        <div
          ref={panelRef}
          aria-labelledby={menuTitleId}
          aria-modal="true"
          className={cn(
            "absolute inset-y-0 right-0 flex h-dvh w-[min(90vw,26rem)] flex-col overflow-y-auto border-l border-[var(--border-on-dark)] bg-background-dark px-5 pb-8 pt-5 text-text-on-dark shadow-[var(--shadow-dark)] transition-transform duration-[var(--duration-default)] sm:px-6",
            isOpen ? "translate-x-0" : "translate-x-full",
          )}
          id={menuId}
          role="dialog"
          tabIndex={-1}
        >
          <div className="flex items-start justify-between gap-4">
            <BrandMark variant="compact" />
            <button
              aria-label="Fechar menu de navegação"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-on-dark)] text-text-on-dark transition-colors duration-150 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus)]"
              onClick={closeMenu}
              type="button"
            >
              <X aria-hidden="true" size={22} strokeWidth={1.7} />
            </button>
          </div>

          <p id={menuTitleId} className="mt-12 font-sans text-[var(--text-label)] font-semibold uppercase tracking-[0.18em] text-text-subtle-dark">
            Navegação
          </p>
          <nav aria-label="Navegação móvel" className="mt-4">
            <ul className="divide-y divide-[var(--border-on-dark)] border-y border-[var(--border-on-dark)]">
              {navigation.map((item, index) => (
                <li key={item.href}>
                  <a
                    className="group flex min-h-14 items-center justify-between gap-4 py-3 font-serif text-2xl font-medium text-text-on-dark transition-colors duration-150 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
                    href={item.href}
                    onClick={closeMenu}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="font-sans text-xs text-text-subtle-dark">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            className="mt-auto inline-flex min-h-12 items-center justify-between border-b border-accent-dark pt-8 pb-2 font-sans text-sm font-semibold text-accent-light focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus)]"
            href="#contato"
            onClick={closeMenu}
          >
            Informações de contato
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
