import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { ArchitectureFrame } from "@/components/visuals/architecture-frame";

export function OfficeSection() {
  return (
    <section
      id="escritorio"
      className="relative isolate overflow-clip border-b border-[var(--border-on-light)] bg-background py-18 md:py-24 lg:py-32 2xl:py-40"
    >
      <ArchitectureFrame className="absolute bottom-0 left-0 hidden h-[58%] w-[43%] opacity-80 lg:block" />

      <Container size="wide" className="relative grid gap-10 lg:grid-cols-12 lg:gap-6">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            eyebrow="O escritório"
            title="Rigor técnico com atendimento próximo e transparente."
          />
        </Reveal>

        <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.06}>
          <div className="flex max-w-[65ch] flex-col items-start gap-6 lg:pt-12">
            <p className="font-sans text-[length:var(--text-lead)] leading-relaxed text-text-muted-light">
              Menezes & Valença é um escritório boutique voltado à assessoria de empresários, gestores e profissionais em questões empresariais, cíveis e contratuais.
            </p>
            <p className="font-sans leading-relaxed text-text-muted-light">
              Cada demanda é analisada considerando seu contexto, seus riscos e suas implicações práticas, com comunicação objetiva durante todas as etapas do atendimento.
            </p>
            <TextLink className="mt-2" href="#metodologia" showArrow variant="dark">
              Conheça nossa forma de atuação
            </TextLink>
          </div>
        </Reveal>

        <Reveal className="mt-2 lg:hidden" delay={0.12} distance={12}>
          <ArchitectureFrame />
        </Reveal>
      </Container>
    </section>
  );
}
