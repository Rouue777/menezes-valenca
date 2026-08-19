import { Accordion } from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqItems } from "@/data/faq";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="border-b border-[var(--border-on-light)] bg-background py-18 md:py-24 lg:py-32 2xl:py-40"
    >
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              description="Alguns esclarecimentos sobre as áreas de atuação e a condução do contato inicial."
              eyebrow="Dúvidas frequentes"
              title="Informações iniciais sobre o atendimento."
            />
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6" delay={0.06}>
            <Accordion items={faqItems} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
