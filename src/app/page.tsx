import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Marquee } from "@/components/landing/Marquee";
import { Pillars } from "@/components/landing/Pillars";
import { FlowSection } from "@/components/landing/FlowSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { DashboardSection } from "@/components/landing/DashboardSection";
import { ProfitSection } from "@/components/landing/ProfitSection";
import { AbcSection } from "@/components/landing/AbcSection";
import { AgendaSection } from "@/components/landing/AgendaSection";
import { CommissionsSection } from "@/components/landing/CommissionsSection";
import { CrmSection } from "@/components/landing/CrmSection";
import { WhatsappSection } from "@/components/landing/WhatsappSection";
import { KanbanSection } from "@/components/landing/KanbanSection";
import { SettingsSection } from "@/components/landing/SettingsSection";
import { ModularSection } from "@/components/landing/ModularSection";
import { ControlSection } from "@/components/landing/ControlSection";
import { OpsSection } from "@/components/landing/OpsSection";
import { ReportsSection } from "@/components/landing/ReportsSection";
import { UseCases } from "@/components/landing/UseCases";
import { StatsBand } from "@/components/landing/StatsBand";
import { Plans } from "@/components/landing/Plans";
import { Faq } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";
import { MobileBar } from "@/components/landing/MobileBar";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Pillars />
        <FlowSection />
        <PricingSection />
        <DashboardSection />
        <ProfitSection />
        <AbcSection />
        <AgendaSection />
        <CommissionsSection />
        <CrmSection />
        <WhatsappSection />
        <KanbanSection />
        <ControlSection />
        <OpsSection />
        <SettingsSection />
        <ReportsSection />
        <UseCases />
        <ModularSection />
        <StatsBand />
        <Plans />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
