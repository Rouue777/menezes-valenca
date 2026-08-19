import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function EditorialStatement() {
  return (
    <section
      aria-labelledby="declaracao-editorial-titulo"
      className="border-b border-[var(--border-on-dark)] bg-background-dark py-18 md:py-24 lg:py-32 2xl:py-40"
    >
      <h2 id="declaracao-editorial-titulo" className="sr-only">
        Declaração editorial
      </h2>

      <Container size="wide">
        <div className="grid overflow-hidden border border-[var(--border-on-dark)] lg:grid-cols-12">
          <Reveal
            aria-hidden={true}
            className="relative aspect-[4/3] overflow-hidden bg-surface-dark sm:aspect-[3/2] lg:col-span-5 lg:min-h-[32rem] lg:aspect-auto"
          >
            <div className="absolute inset-y-0 left-[18%] w-px bg-[var(--border-on-dark)]" />
            <div className="absolute inset-y-0 right-[16%] w-px bg-accent-dark" />
            <div className="absolute bottom-0 left-0 h-[74%] w-[42%] border-r border-t border-[var(--border-on-dark)] bg-background-dark-soft" />
            <div className="absolute -bottom-[18%] left-[12%] h-[86%] w-[52%] rounded-t-full border border-[var(--border-on-dark)]" />
            <div className="absolute -bottom-[12%] left-[30%] h-[70%] w-[58%] rounded-t-full border border-[var(--border-on-dark)] bg-background-dark/35" />
            <div className="absolute right-[16%] top-[18%] h-px w-[28%] bg-accent" />
            <div className="absolute right-[16%] top-[18%] h-[28%] w-px bg-accent" />
            <div className="absolute bottom-[12%] right-[8%] h-[22%] w-[32%] border border-[var(--border-on-dark)] bg-background-dark-soft/70" />
          </Reveal>

          <Reveal className="flex flex-col justify-center bg-accent px-8 py-12 text-background-dark sm:px-12 sm:py-16 lg:col-span-7 lg:px-16 lg:py-20 xl:px-20" delay={0.06}>
            <p className="font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[0.18em] text-background-dark-soft">
              Ordem, clareza e responsabilidade
            </p>
            <span aria-hidden="true" className="mt-6 h-px w-12 bg-background-dark" />
            <blockquote className="mt-8 max-w-[15ch] font-serif text-[length:var(--text-h2)] font-medium leading-[1.02] tracking-[-0.025em] text-background-dark">
              <p>Decisões jurídicas responsáveis começam com informação clara.</p>
            </blockquote>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
