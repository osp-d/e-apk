import { Header } from "@/src/app/{components}/Header";
import { HeroSection } from "@/src/app/(landing)/{components}/HeroSection";
import { ProblemSolutionSection } from "@/src/app/(landing)/{components}/ProblemSolutionSection";
import { ProductsSection } from "@/src/app/(landing)/{components}/ProductsSection";
import { TechnologySection } from "@/src/app/(landing)/{components}/TechnologySection";
import { DocumentationSection } from "@/src/app/(landing)/{components}/DocumentationSection";
import { IntegrationsSection } from "@/src/app/(landing)/{components}/IntegrationsSection";
import { ScaleSection } from "@/src/app/(landing)/{components}/ScaleSection";
import { BenefitsSection } from "@/src/app/(landing)/{components}/BenefitsSection";
import { CaseStudySection } from "@/src/app/(landing)/{components}/CaseStudySection";
import { HowToConnectSection } from "@/src/app/(landing)/{components}/HowToConnectSection";
import { FAQSection } from "@/src/app/(landing)/{components}/FaqSection";
import { ContactsSection } from "@/src/app/(landing)/{components}/ContactsSection";
import { Footer } from "@/src/app/{components}/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ProblemSolutionSection />
        <ProductsSection />
        <TechnologySection />
        <DocumentationSection />
        <IntegrationsSection />
        <ScaleSection />
        <BenefitsSection />
        <CaseStudySection />
        <HowToConnectSection />
        <FAQSection />
        <ContactsSection />
      </main>
      <Footer />
    </div>
  );
}
