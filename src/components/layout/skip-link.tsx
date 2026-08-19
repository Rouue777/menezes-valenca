export function SkipLink() {
  return (
    <a
      className="fixed left-4 top-4 z-50 -translate-y-24 rounded-[var(--radius-sm)] bg-background-dark px-5 py-3 font-sans text-sm font-semibold text-text-on-dark shadow-[var(--shadow-dark)] transition-transform duration-150 focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus)]"
      href="#conteudo-principal"
    >
      Ir para o conteúdo principal
    </a>
  );
}
