import React from "react";
import { APP_LOGIN_URL, APP_REGISTER_URL } from "@/data/lumosData";
import {
  BrandLogoImg,
  BrandLogoLink,
  LandingRoot,
  NavActions,
  Navbar,
  NavItemLink,
  NavMenu,
  PageContainer,
  PrimaryCtaButton,
  SecondaryCtaButton,
  TopAnnouncementBar,
} from "@/components/landing/LandingStyles";
import { HeroAndDemoSection } from "@/components/landing/HeroAndDemoSection";
import { ConversionSections } from "@/components/landing/ConversionSections";

export default function HomePage() {
  return (
    <LandingRoot>
      <TopAnnouncementBar>
        LANÇAMENTO LUMOSPDV: 14 DIAS GRÁTIS SEM CARTÃO + ATÉ 20% NO PLANO ANUAL
      </TopAnnouncementBar>

      <PageContainer>
        <Navbar>
          <BrandLogoLink href="#" aria-label="LumosPDV Início">
            <BrandLogoImg src="/lumos-logo-header.png" alt="LumosPDV" />
          </BrandLogoLink>

          <NavMenu>
            <NavItemLink href="#dores">Dores Reais</NavItemLink>
            <NavItemLink href="#demonstracao">Demonstração</NavItemLink>
            <NavItemLink href="#modulos">Funcionalidades</NavItemLink>
            <NavItemLink href="#planos">Planos</NavItemLink>
            <NavItemLink href="#faq">FAQ</NavItemLink>
          </NavMenu>

          <NavActions>
            <SecondaryCtaButton href={APP_LOGIN_URL} $size="sm">
              Entrar
            </SecondaryCtaButton>
            <PrimaryCtaButton href={APP_REGISTER_URL} $size="sm">
              Começar Grátis
            </PrimaryCtaButton>
          </NavActions>
        </Navbar>
      </PageContainer>

      <main>
        <HeroAndDemoSection />
        <ConversionSections />
      </main>
    </LandingRoot>
  );
}
