import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import { HeroVisual } from "@/components/visuals/hero-visual";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-clip border-b border-[var(--border-on-dark)] bg-background-dark-soft text-text-on-dark"
    >
      <div aria-hidden="true" className="absolute inset-y-0 right-[8%] hidden w-px bg-[var(--border-on-dark)] lg:block" />
      <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[32%] border-l border-[var(--border-on-dark)] bg-surface-dark/10" />

      <Container
        size="wide"
        className="relative grid gap-12 py-16 sm:py-20 md:py-24 lg:min-h-[640px] lg:grid-cols-12 lg:items-center lg:gap-6 lg:py-12 2xl:min-h-[720px] 2xl:py-20"
      >
        <div className="flex max-w-3xl flex-col items-start lg:col-span-6">
          <Reveal mode="mount">
            <Eyebrow variant="dark">Advocacia empresarial e cível</Eyebrow>
          </Reveal>
          <Reveal delay={0.05} mode="mount">
            <h1 className="mt-6 max-w-[12ch] font-serif text-[length:var(--text-display)] font-medium leading-[0.94] tracking-[-0.035em] text-text-on-dark">
              Clareza jurídica para decisões que exigem <span className="text-accent-light">segurança.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1} mode="mount">
            <p className="mt-7 max-w-[56ch] font-sans text-[length:var(--text-lead)] leading-relaxed text-text-muted-dark">
              Atuação consultiva e contenciosa conduzida com análise técnica, comunicação transparente e atenção às particularidades de cada demanda.
            </p>
          </Reveal>
          <Reveal className="w-full sm:w-auto" delay={0.15} mode="mount">
            <div className="mt-8 flex w-full flex-col items-start gap-5 sm:w-auto sm:flex-row sm:items-center">
              <ButtonLink className="w-full sm:w-auto" href="#atuacao" size="lg" variant="gold">
                Conheça nossa atuação
              </ButtonLink>
              <TextLink href="#escritorio" showArrow variant="light">
                Sobre o escritório
              </TextLink>
            </div>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.2} distance={16} mode="mount">
          <HeroVisual />
        </Reveal>
      </Container>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-[var(--border-on-dark)]" />
    </section>
  );
}
