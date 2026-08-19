import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { EditorialImage } from "@/components/visuals/editorial-image";
import { insights } from "@/data/insights";

export function InsightsSection() {
  return (
    <section
      id="conteudos"
      className="border-b border-[var(--border-on-light)] bg-background-light-soft py-18 md:py-24 lg:py-32 2xl:py-40"
    >
      <Container size="wide">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
            <SectionHeading
              className="lg:col-span-7"
              eyebrow="Conteúdos"
              title="Informação jurídica para decisões mais conscientes."
            />
            <p className="max-w-[56ch] font-sans text-[length:var(--text-lead)] leading-relaxed text-text-muted-light lg:col-span-4 lg:col-start-9">
              Análises introdutórias sobre temas empresariais, contratuais e civis relevantes para a rotina de empresas e profissionais.
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-px border-y border-[var(--border-on-light)] bg-[var(--border-on-light)] md:mt-16 md:grid-cols-2 lg:mt-20 lg:grid-cols-12">
          {insights.map((insight, index) => {
            const number = String(index + 1).padStart(2, "0");
            const isFeatured = index === 0;

            return (
              <Reveal
                as="li"
                delay={index * 0.06}
                key={insight.id}
                className={isFeatured
                  ? "bg-background-light-soft py-8 md:col-span-2 md:p-8 lg:col-span-7 lg:row-span-2 lg:p-10 xl:p-12"
                  : "flex flex-col justify-center bg-background-light-soft py-8 md:p-8 lg:col-span-5 lg:min-h-72 lg:p-10 xl:p-12"}
              >
                {isFeatured || insight.image ? (
                  <EditorialImage insight={insight} />
                ) : null}

                <div className={isFeatured ? "mt-8" : undefined}>
                  <div className="flex items-center gap-4 font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[0.16em] text-text-muted-light">
                    <span aria-hidden="true">{number}</span>
                    <span aria-hidden="true" className="h-px w-6 bg-accent-dark" />
                    <p>{insight.category}</p>
                  </div>
                  <h3 className="mt-5 max-w-[22ch] font-serif text-[length:var(--text-h3)] font-medium tracking-[-0.02em] text-text-on-light">
                    {insight.href ? (
                      <a
                        className="underline decoration-[var(--border-on-light)] underline-offset-4 transition-colors duration-150 hover:decoration-accent-dark focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-on-light)]"
                        href={insight.href}
                      >
                        {insight.title}
                      </a>
                    ) : insight.title}
                  </h3>
                  <p className="mt-4 max-w-[60ch] font-sans leading-relaxed text-text-muted-light">
                    {insight.excerpt}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ul>

        <p className="mt-8 max-w-[70ch] border-l border-accent-dark pl-4 font-sans text-sm leading-relaxed text-text-muted-light">
          Conteúdo de caráter informativo. Situações concretas exigem análise individualizada.
        </p>
      </Container>
    </section>
  );
}
