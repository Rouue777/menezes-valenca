import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { ContactSection } from "@/components/sections/contact-section";
import { EditorialStatement } from "@/components/sections/editorial-statement";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { InsightsSection } from "@/components/sections/insights-section";
import { MethodSection } from "@/components/sections/method-section";
import { OfficeSection } from "@/components/sections/office-section";
import { PracticeAreasSection } from "@/components/sections/practice-areas-section";
import { PrinciplesSection } from "@/components/sections/principles-section";
import { ProfessionalsSection } from "@/components/sections/professionals-section";

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="conteudo-principal">
        <HeroSection />
        <PrinciplesSection />
        <OfficeSection />
        <PracticeAreasSection />
        <MethodSection />
        <EditorialStatement />
        <ProfessionalsSection />
        <InsightsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
