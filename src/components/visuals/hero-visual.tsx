export function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[34rem] pb-12 lg:pb-8">
      <div className="relative aspect-[4/3] overflow-hidden border border-[var(--border-on-dark)] bg-background-dark shadow-[var(--shadow-dark)] lg:aspect-[4/5]">
        <div className="absolute inset-4 border border-[var(--border-on-dark)] sm:inset-6" />
        <div className="absolute inset-y-0 left-[13%] w-px bg-accent-dark" />
        <div className="absolute inset-y-0 right-[13%] w-px bg-[var(--border-on-dark)]" />

        <div className="absolute inset-x-0 bottom-0 h-[48%] bg-surface-dark/55 lg:h-[54%]" />
        <div className="absolute bottom-0 left-[9%] h-[68%] w-[30%] rounded-t-full border border-[var(--border-on-dark)] bg-background-dark-soft" />
        <div className="absolute bottom-0 left-[34%] h-[84%] w-[36%] rounded-t-full border border-accent-dark/60 bg-surface-dark" />
        <div className="absolute bottom-0 right-[6%] h-[62%] w-[28%] rounded-t-full border border-[var(--border-on-dark)] bg-background-dark-soft" />

        <div className="absolute inset-x-0 top-[16%] flex items-center justify-center">
          <span className="border-y border-[var(--border-on-dark)] px-4 py-2 font-sans text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-text-subtle-dark">
            Fotografia institucional
          </span>
        </div>

        <div className="absolute bottom-[12%] left-[13%] h-px w-[28%] bg-accent-dark" />
        <div className="absolute bottom-[12%] left-[43%] size-1 bg-accent" />
      </div>

      <div className="absolute bottom-0 right-3 w-[min(15rem,calc(100%-1.5rem))] border border-accent-light/40 bg-accent px-5 py-4 text-background-dark sm:right-6 lg:-right-5">
        <p className="font-sans text-[0.625rem] font-semibold uppercase leading-none tracking-[0.18em] text-background-dark/70">
          Atendimento
        </p>
        <p className="mt-2 font-serif text-xl font-semibold leading-tight">
          Consultivo e contencioso
        </p>
      </div>
    </div>
  );
}
