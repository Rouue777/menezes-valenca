import { ContactLink } from "@/components/ui/contact-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { contact } from "@/data/contact";

export function ContactSection() {
  const channels = [contact.whatsapp, contact.phone, contact.email, contact.address];

  return (
    <section
      id="contato"
      className="relative isolate overflow-clip bg-background-dark py-18 text-text-on-dark md:py-24 lg:py-32 2xl:py-40"
    >
      <div aria-hidden="true" className="absolute inset-y-0 right-[8%] hidden w-px bg-[var(--border-on-dark)] lg:block" />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-12 size-80 rounded-full border border-[var(--border-on-dark)] opacity-70 md:size-112 lg:-bottom-40 lg:right-[4%]"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-0 right-[4%] hidden font-serif text-[clamp(10rem,22vw,22rem)] font-medium leading-[0.68] tracking-[-0.08em] text-text-on-dark/3 lg:block"
      >
        MV
      </span>

      <Container size="wide" className="relative">
        <div aria-hidden="true" className="mb-12 h-px w-full bg-[var(--border-on-dark)] md:mb-16 lg:mb-20">
          <span className="block h-px w-16 bg-accent" />
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              description="Entre em contato para apresentar sua necessidade e receber informações iniciais sobre disponibilidade e formas de atendimento."
              eyebrow="Contato"
              theme="dark"
              title="Vamos compreender o contexto da sua demanda."
            />
            <p className="mt-8 max-w-[62ch] border-l border-accent pl-5 font-sans text-sm leading-relaxed text-text-muted-dark md:mt-10">
              O envio de uma mensagem não estabelece automaticamente uma relação profissional. Informações sensíveis devem ser compartilhadas somente após orientação.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.06}>
            <dl className="divide-y divide-[var(--border-on-dark)] border-y border-[var(--border-on-dark)]">
              {channels.map((channel) => (
                <ContactLink
                  key={channel.id}
                  channel={channel}
                  className="py-5 md:py-6"
                  variant="dark"
                />
              ))}
              <div className="grid gap-5 py-5 sm:grid-cols-2 md:py-6 lg:grid-cols-1 xl:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <dt className="font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[0.14em] text-text-subtle-dark">
                    Cidade e estado
                  </dt>
                  <dd className="font-sans text-sm text-text-muted-dark">
                    {contact.cityState ?? "A definir"}
                  </dd>
                </div>
                <div className="flex flex-col gap-2">
                  <dt className="font-sans text-[length:var(--text-label)] font-semibold uppercase tracking-[0.14em] text-text-subtle-dark">
                    Horário
                  </dt>
                  <dd className="font-sans text-sm text-text-muted-dark">
                    {contact.schedule ?? "A definir"}
                  </dd>
                </div>
              </div>
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
