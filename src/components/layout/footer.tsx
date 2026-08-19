import { Container } from "@/components/ui/container";
import { Divider } from "@/components/ui/divider";
import { BrandMark } from "@/components/visuals/brand-mark";
import { contact } from "@/data/contact";
import { navigation } from "@/data/navigation";
import { siteConfig } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-on-dark)] bg-background-dark py-16 text-text-muted-dark lg:py-20">
      <Container size="wide">
        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-[1.25fr_0.85fr_0.9fr] xl:gap-16">
          <div>
            <BrandMark theme="dark" variant="full" />
            <p className="mt-6 max-w-md font-sans text-sm leading-relaxed text-text-muted-dark">
              Atuação jurídica orientada por clareza, estratégia e responsabilidade.
            </p>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h2 className="font-sans text-[var(--text-label)] font-semibold uppercase tracking-[0.16em] text-accent-light">
              Navegação
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1 md:grid-cols-1">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    className="inline-flex min-h-11 items-center font-sans text-sm text-text-muted-dark transition-colors duration-150 hover:text-text-on-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
                    href={item.href}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="dados-profissionais">
            <h2 id="dados-profissionais" className="font-sans text-[var(--text-label)] font-semibold uppercase tracking-[0.16em] text-accent-light">
              Dados profissionais
            </h2>
            <dl className="mt-5 space-y-5 font-sans text-sm">
              <div>
                <dt className="text-text-subtle-dark">OAB/UF</dt>
                <dd className="mt-1 text-text-on-dark">A definir</dd>
              </div>
              <div>
                <dt className="text-text-subtle-dark">Endereço</dt>
                <dd className="mt-1 text-text-on-dark">{contact.address.value ?? "A definir"}</dd>
              </div>
            </dl>
          </section>
        </div>

        <Divider accent className="my-10 lg:my-12" variant="dark" />

        <div className="flex flex-col gap-4 font-sans text-xs leading-relaxed text-text-subtle-dark sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <p>Projeto conceitual com conteúdo demonstrativo.</p>
            <p>Política de privacidade a definir.</p>
          </div>
          <p className="sm:text-right">© {currentYear} Jeferson Paixão DEV.</p>
        </div>
      </Container>
    </footer>
  );
}
