import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const principles = [
  { number: "01", label: "Análise criteriosa" },
  { number: "02", label: "Comunicação clara" },
  { number: "03", label: "Atuação responsável" },
] as const;

export function PrinciplesSection() {
  return (
    <section
      aria-labelledby="principios-titulo"
      className="border-b border-[var(--border-on-dark)] bg-background-dark text-text-on-dark"
    >
      <Container size="wide">
        <h2 id="principios-titulo" className="sr-only">
          Princípios institucionais
        </h2>
        <Reveal delay={0.08} distance={12}>
          <ul className="divide-y divide-[var(--border-on-dark)] md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
            {principles.map((principle) => (
              <li
                key={principle.number}
                className="flex min-h-20 items-center gap-5 py-5 md:min-h-28 md:px-8 md:py-7 md:first:pl-0 md:last:pr-0 lg:gap-6"
              >
                <span aria-hidden="true" className="font-sans text-xs font-semibold tracking-[0.16em] text-accent">
                  {principle.number}
                </span>
                <span className="font-serif text-xl font-medium tracking-[-0.01em] text-text-on-dark lg:text-2xl">
                  {principle.label}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
