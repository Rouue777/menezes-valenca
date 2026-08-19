import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { methodSteps } from "@/data/method-steps";

export function MethodSection() {
  return (
    <section
      id="metodologia"
      className="relative isolate overflow-clip border-b border-[var(--border-on-dark)] bg-background-dark-soft py-18 text-text-on-dark md:py-24 lg:py-32 2xl:py-40"
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-[8%] hidden w-px bg-[var(--border-on-dark)] lg:block"
      />
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 h-32 w-[22%] border-b border-l border-[var(--border-on-dark)] bg-surface-dark/20 md:h-48"
      />

      <Container size="wide" className="relative">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
            <SectionHeading
              className="lg:col-span-7"
              eyebrow="Metodologia"
              theme="dark"
              title="Uma condução estruturada, do primeiro contato ao acompanhamento."
            />
            <p className="max-w-[56ch] font-sans text-[length:var(--text-lead)] leading-relaxed text-text-muted-dark lg:col-span-4 lg:col-start-9">
              Cada etapa é conduzida com análise criteriosa, comunicação objetiva e atenção às particularidades da demanda.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid gap-px border-y border-[var(--border-on-dark)] bg-[var(--border-on-dark)] md:mt-16 md:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {methodSteps.map((step, index) => (
            <Reveal
              as="li"
              delay={index * 0.06}
              key={step.number}
              className="flex min-h-64 flex-col bg-background-dark-soft py-10 md:min-h-72 md:px-8 md:py-12 lg:min-h-80 lg:px-8 lg:py-14"
            >
              <span
                aria-hidden="true"
                className="font-serif text-[clamp(3.5rem,6vw,5.5rem)] font-medium leading-none tracking-[-0.04em] text-accent"
              >
                {step.number}
              </span>
              <h3 className="mt-8 max-w-[16ch] font-serif text-[length:var(--text-h3)] font-medium tracking-[-0.02em] text-text-on-dark">
                {step.title}
              </h3>
              <p className="mt-4 max-w-[38ch] font-sans leading-relaxed text-text-muted-dark">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
