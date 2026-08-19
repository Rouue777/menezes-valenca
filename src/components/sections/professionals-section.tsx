import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProfessionalPortrait } from "@/components/visuals/professional-portrait";
import { professionals } from "@/data/professionals";

export function ProfessionalsSection() {
  return (
    <section
      id="profissionais"
      className="border-b border-[var(--border-on-light)] bg-background py-18 md:py-24 lg:py-32 2xl:py-40"
    >
      <Container size="wide">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
            <SectionHeading
              className="lg:col-span-6"
              eyebrow="Profissionais"
              title="Atuação técnica com visão próxima do contexto de cada cliente."
            />
            <p className="max-w-[56ch] font-sans text-[length:var(--text-lead)] leading-relaxed text-text-muted-light lg:col-span-4 lg:col-start-9">
              O atendimento é conduzido com análise criteriosa, comunicação objetiva e acompanhamento responsável em cada etapa da demanda.
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-12 md:mt-16 md:grid-cols-2 md:gap-8 lg:mt-20 lg:gap-12 xl:gap-16">
          {professionals.map((professional, index) => {
            const number = String(index + 1).padStart(2, "0");

            return (
              <Reveal as="li" delay={index * 0.06} key={professional.id}>
                <ProfessionalPortrait number={number} professional={professional} />
                <div className="mt-6 border-t border-[var(--border-on-light)] pt-6 md:mt-8">
                  <p className="font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[0.18em] text-text-muted-light">
                    {number} — Perfil profissional
                  </p>
                  <h3 className="mt-4 font-serif text-[length:var(--text-h3)] font-medium tracking-[-0.02em] text-text-on-light">
                    {professional.name ?? "Informações em atualização"}
                  </h3>
                  {professional.role ? (
                    <p className="mt-3 font-sans text-sm leading-relaxed text-text-muted-light">
                      {professional.role}
                    </p>
                  ) : null}
                  {professional.registration ? (
                    <p className="mt-2 font-sans text-sm leading-relaxed text-text-muted-light">
                      {professional.registration}
                    </p>
                  ) : null}
                  {professional.bio ? (
                    <p className="mt-4 max-w-[60ch] font-sans leading-relaxed text-text-muted-light">
                      {professional.bio}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
