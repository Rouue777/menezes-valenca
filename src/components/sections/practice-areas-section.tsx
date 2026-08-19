import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { practiceAreas } from "@/data/practice-areas";

export function PracticeAreasSection() {
  return (
    <section
      id="atuacao"
      className="border-b border-[var(--border-on-light)] bg-background-light-soft py-18 md:py-24 lg:py-32 2xl:py-40"
    >
      <Container size="wide">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-6">
            <SectionHeading
              className="lg:col-span-7"
              eyebrow="Áreas de atuação"
              title="Assessoria jurídica para relações empresariais e patrimoniais."
            />
            <p className="max-w-[52ch] font-sans text-[length:var(--text-lead)] leading-relaxed text-text-muted-light lg:col-span-4 lg:col-start-9">
              Soluções orientadas à compreensão do contexto, prevenção de riscos e condução responsável de demandas.
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 divide-y divide-[var(--border-on-light)] border-y border-[var(--border-on-light)] md:mt-16 lg:mt-20">
          {practiceAreas.map((area, index) => (
            <Reveal
              as="li"
              delay={index * 0.06}
              key={area.id}
              className="grid gap-5 py-10 md:grid-cols-[3rem_1fr] md:gap-x-6 md:py-12 lg:grid-cols-12 lg:gap-6 lg:py-14"
            >
              <span className="font-sans text-xs font-semibold tracking-[0.16em] text-text-muted-light lg:col-span-1">
                {area.number}
              </span>

              <div className="md:col-start-2 lg:col-span-5 lg:col-start-auto">
                <h3 className="max-w-[18ch] font-serif text-[length:var(--text-h3)] font-medium tracking-[-0.02em] text-text-on-light">
                  {area.title}
                </h3>
                <p className="mt-4 max-w-[60ch] font-sans leading-relaxed text-text-muted-light">
                  {area.description}
                </p>
              </div>

              <ul className="grid gap-x-8 gap-y-3 md:col-start-2 md:grid-cols-2 lg:col-span-5 lg:col-start-8 lg:grid-cols-1 xl:grid-cols-2">
                {area.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-3 font-sans text-sm leading-relaxed text-text-muted-light">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent-dark" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
