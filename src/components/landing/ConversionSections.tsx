"use client";

import React, { useState } from "react";
import styled from "styled-components";
import {
  APP_REGISTER_URL,
  COMPARISON_ROWS,
  FAQ_ITEMS,
  FEATURE_MODULES,
  PAIN_SOLUTIONS,
  PRICING_PLANS,
} from "@/data/lumosData";
import {
  PageContainer,
  PrimaryCtaButton,
  SecondaryCtaButton,
  SectionBlock,
  SectionEyebrow,
  SectionHeadingGroup,
  SectionSubtitle,
  SectionTitle,
} from "./LandingStyles";

const PainGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;

  @media (min-width: 820px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const PainCard = styled.article`
  padding: 24px;
  border-radius: 16px;
  background-color: #09102b;
  border: 1px solid rgba(129, 140, 248, 0.2);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
`;

const PainHeading = styled.h3`
  margin: 0 0 8px;
  font-size: 19px;
  font-weight: 800;
  color: #ffffff;
`;

const PainText = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 1.58;
  color: #cbd5e1;
`;

const FixBox = styled.div`
  padding: 14px;
  border-radius: 10px;
  background-color: rgba(16, 185, 129, 0.09);
  border: 1px solid rgba(52, 211, 153, 0.28);
  font-size: 14px;
  line-height: 1.55;
  color: #d1fae5;
`;

const ProofPill = styled.span`
  align-self: flex-start;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: #fde68a;
  background-color: rgba(245, 158, 11, 0.16);
  border: 1px solid rgba(251, 191, 36, 0.35);
  padding: 5px 10px;
  border-radius: 999px;
`;

const ComparisonTableWrap = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
`;

const ComparisonRowCard = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  padding: 18px;
  border-radius: 12px;
  background-color: #09102b;
  border: 1px solid rgba(129, 140, 248, 0.18);

  @media (min-width: 820px) {
    grid-template-columns: 190px 1fr 1fr;
    align-items: center;
    gap: 20px;
  }
`;

const AreaLabel = styled.div`
  font-weight: 800;
  font-size: 14px;
  color: #ffffff;
`;

const LegacyCell = styled.div`
  font-size: 14px;
  line-height: 1.5;
  color: #fca5a5;
  padding: 10px 12px;
  border-radius: 8px;
  background-color: rgba(127, 29, 29, 0.22);
`;

const WinCell = styled.div`
  font-size: 14px;
  line-height: 1.5;
  color: #6ee7b7;
  padding: 10px 12px;
  border-radius: 8px;
  background-color: rgba(6, 78, 59, 0.28);
`;

const BentoLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;

  @media (min-width: 820px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const BentoBox = styled.article<{ $wide?: boolean }>`
  padding: 24px;
  border-radius: 14px;
  background-color: #09102b;
  border: 1px solid rgba(129, 140, 248, 0.2);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;

  @media (min-width: 820px) {
    grid-column: ${(props) => (props.$wide ? "span 2" : "span 1")};
  }
`;

const ModuleBadge = styled.span`
  align-self: flex-start;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #fbbf24;
  background-color: rgba(245, 158, 11, 0.14);
  padding: 4px 10px;
  border-radius: 6px;
`;

const ModuleTitle = styled.h3`
  margin: 0;
  font-size: 20px;
  font-weight: 800;
  color: #ffffff;
`;

const ModuleDesc = styled.p`
  margin: 0;
  font-size: 15px;
  line-height: 1.58;
  color: #cbd5e1;
`;

const BulletRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const BulletChip = styled.span`
  font-size: 12px;
  font-weight: 600;
  color: #e2e8f0;
  background-color: #131e4d;
  padding: 6px 10px;
  border-radius: 999px;
`;

const CalculatorCard = styled.div`
  max-width: 780px;
  margin: 0 auto;
  padding: 28px;
  border-radius: 16px;
  background-color: #09102b;
  border: 1px solid rgba(251, 191, 36, 0.35);
`;

const RangeInput = styled.input`
  width: 100%;
  accent-color: #fbbf24;
  margin: 14px 0 20px;
  cursor: pointer;
`;

const SavingsHighlight = styled.div`
  font-size: 28px;
  font-weight: 900;
  color: #34d399;
  margin-top: 8px;
`;

const BillingToggleRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 32px;
`;

const ToggleBtn = styled.button<{ $active: boolean }>`
  min-height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid
    ${(props) => (props.$active ? "#fbbf24" : "rgba(129, 140, 248, 0.28)")};
  background-color: ${(props) =>
    props.$active ? "rgba(245, 158, 11, 0.22)" : "transparent"};
  color: #ffffff;
`;

const PlansGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;

  @media (min-width: 900px) {
    grid-template-columns: repeat(3, 1fr);
    align-items: stretch;
  }
`;

const PlanCard = styled.div<{ $featured?: boolean }>`
  padding: 28px;
  border-radius: 16px;
  background-color: ${(props) => (props.$featured ? "#111b47" : "#09102b")};
  border: 1px solid
    ${(props) =>
      props.$featured ? "rgba(251, 191, 36, 0.75)" : "rgba(129, 140, 248, 0.2)"};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
`;

const PriceText = styled.div`
  font-size: 36px;
  font-weight: 900;
  color: #ffffff;

  span {
    font-size: 14px;
    font-weight: 500;
    color: #94a3b8;
  }
`;

const PlanFeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const PlanFeatureItem = styled.li`
  font-size: 14px;
  color: #e2e8f0;
`;

const PlanCtaSlot = styled.div`
  width: 100%;
  display: flex;
`;

const FaqList = styled.div`
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const FaqItemCard = styled.div`
  border-radius: 12px;
  background-color: #09102b;
  border: 1px solid rgba(129, 140, 248, 0.2);
  overflow: hidden;
`;

const FaqTrigger = styled.button`
  width: 100%;
  padding: 18px 20px;
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  text-align: left;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  cursor: pointer;
`;

const FaqBody = styled.div`
  padding: 0 20px 18px;
  font-size: 14px;
  line-height: 1.6;
  color: #cbd5e1;
`;

const FinalCtaBox = styled.div`
  text-align: center;
  padding: 48px 24px;
  border-radius: 20px;
  background: linear-gradient(
    135deg,
    rgba(91, 70, 232, 0.28) 0%,
    rgba(245, 158, 11, 0.16) 100%
  );
  border: 1px solid rgba(251, 191, 36, 0.4);
`;

const FooterWrap = styled.footer`
  padding: 36px 0 96px;
  border-top: 1px solid rgba(129, 140, 248, 0.16);
  text-align: center;
  color: #94a3b8;
  font-size: 13px;

  @media (min-width: 768px) {
    padding-bottom: 44px;
  }
`;

const FooterLogo = styled.img`
  height: 44px;
  width: auto;
  margin: 0 auto 12px;
  display: block;
`;

const MobileStickyBar = styled.div`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 40;
  padding: 10px 16px;
  background-color: rgba(4, 8, 26, 0.96);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(251, 191, 36, 0.25);

  @media (min-width: 768px) {
    display: none;
  }
`;

export const ConversionSections: React.FC = () => {
  const [monthlyRevenue, setMonthlyRevenue] = useState<number>(35000);
  const [annualBilling, setAnnualBilling] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const estimatedLeakage = Math.round(monthlyRevenue * 0.04);

  return (
    <>
      <SectionBlock id="dores">
        <PageContainer>
          <SectionHeadingGroup>
            <SectionEyebrow>A DOR REAL DO DIA A DIA</SectionEyebrow>
            <SectionTitle>O que tira o sono de quem toca loja ou atendimento</SectionTitle>
            <SectionSubtitle>
              Não basta vender mais se o caixa não fecha, o estoque estoura e a margem desaparece no meio do caminho.
            </SectionSubtitle>
          </SectionHeadingGroup>

          <PainGrid>
            {PAIN_SOLUTIONS.map((item) => (
              <PainCard key={item.id}>
                <div>
                  <ProofPill style={{ marginBottom: "12px" }}>{item.proofBadge}</ProofPill>
                  <PainHeading>{item.painTitle}</PainHeading>
                  <PainText>{item.painStory}</PainText>
                </div>
                <FixBox>{item.lumosFix}</FixBox>
              </PainCard>
            ))}
          </PainGrid>
        </PageContainer>
      </SectionBlock>

      <SectionBlock id="comparativo">
        <PageContainer>
          <SectionHeadingGroup>
            <SectionEyebrow>ANTES E DEPOIS</SectionEyebrow>
            <SectionTitle>Troque o improviso por controle no LumosPDV</SectionTitle>
            <SectionSubtitle>
              Veja o que muda quando PDV, ERP e CRM trabalham integrados em um só lugar.
            </SectionSubtitle>
          </SectionHeadingGroup>

          <ComparisonTableWrap>
            {COMPARISON_ROWS.map((row) => (
              <ComparisonRowCard key={row.area}>
                <AreaLabel>{row.area}</AreaLabel>
                <LegacyCell>{row.legacy}</LegacyCell>
                <WinCell>{row.lumos}</WinCell>
              </ComparisonRowCard>
            ))}
          </ComparisonTableWrap>
        </PageContainer>
      </SectionBlock>

      <SectionBlock id="modulos">
        <PageContainer>
          <SectionHeadingGroup>
            <SectionEyebrow>PDV • ERP • CRM</SectionEyebrow>
            <SectionTitle>Sua gestão, tudo em um só lugar</SectionTitle>
            <SectionSubtitle>
              Do atendimento rápido no balcão ao controle de insumos, catálogo online, agenda e fidelização.
            </SectionSubtitle>
          </SectionHeadingGroup>

          <BentoLayout>
            {FEATURE_MODULES.map((mod) => (
              <BentoBox key={mod.id} $wide={mod.wide}>
                <div>
                  <ModuleBadge>{mod.badge}</ModuleBadge>
                  <ModuleTitle style={{ marginTop: "12px" }}>{mod.title}</ModuleTitle>
                  <ModuleDesc style={{ marginTop: "8px" }}>{mod.description}</ModuleDesc>
                </div>
                <BulletRow>
                  {mod.highlights.map((item) => (
                    <BulletChip key={item}>{item}</BulletChip>
                  ))}
                </BulletRow>
              </BentoBox>
            ))}
          </BentoLayout>
        </PageContainer>
      </SectionBlock>

      <SectionBlock id="simulador">
        <PageContainer>
          <SectionHeadingGroup>
            <SectionEyebrow>IMPACTO NO CAIXA</SectionEyebrow>
            <SectionTitle>Quanto dinheiro escapa sem controle na operação?</SectionTitle>
            <SectionSubtitle>
              Ajuste o faturamento mensal estimado para simular perdas evitáveis no dia a dia.
            </SectionSubtitle>
          </SectionHeadingGroup>

          <CalculatorCard>
            <div style={{ fontWeight: 700, fontSize: "15px", color: "#e2e8f0" }}>
              Faturamento mensal estimado:{" "}
              <strong style={{ color: "#fbbf24" }}>
                {monthlyRevenue.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                  maximumFractionDigits: 0,
                })}
              </strong>
            </div>
            <RangeInput
              type="range"
              min={10000}
              max={250000}
              step={5000}
              value={monthlyRevenue}
              onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
              aria-label="Faturamento mensal estimado"
            />
            <div style={{ fontSize: "14px", color: "#cbd5e1" }}>
              Estimativa de perdas evitáveis (4% em caixa, insumos, faltas e retrabalho):
            </div>
            <SavingsHighlight>
              {estimatedLeakage.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
                maximumFractionDigits: 0,
              })}{" "}
              / mês
            </SavingsHighlight>
          </CalculatorCard>
        </PageContainer>
      </SectionBlock>

      <SectionBlock id="planos">
        <PageContainer>
          <SectionHeadingGroup>
            <SectionEyebrow>PLANOS LUMOSPDV</SectionEyebrow>
            <SectionTitle>Comece grátis por 14 dias e escolha seu plano</SectionTitle>
            <SectionSubtitle>
              Planos claros para o momento atual do seu negócio.
            </SectionSubtitle>
          </SectionHeadingGroup>

          <BillingToggleRow>
            <ToggleBtn
              type="button"
              $active={!annualBilling}
              onClick={() => setAnnualBilling(false)}
            >
              Cobrança Mensal
            </ToggleBtn>
            <ToggleBtn
              type="button"
              $active={annualBilling}
              onClick={() => setAnnualBilling(true)}
            >
              Cobrança Anual (20% OFF)
            </ToggleBtn>
          </BillingToggleRow>

          <PlansGrid>
            {PRICING_PLANS.map((plan) => {
              const price = annualBilling
                ? plan.annualMonthlyPrice
                : plan.monthlyPrice;

              return (
                <PlanCard key={plan.id} $featured={plan.highlighted}>
                  <div>
                    <ModuleTitle>{plan.name}</ModuleTitle>
                    <ModuleDesc style={{ marginTop: "8px" }}>
                      {plan.description}
                    </ModuleDesc>
                    <PriceText style={{ marginTop: "18px" }}>
                      R$ {price} <span>/mês</span>
                    </PriceText>
                    <PlanFeatureList style={{ marginTop: "20px" }}>
                      {plan.features.map((feat) => (
                        <PlanFeatureItem key={feat}>• {feat}</PlanFeatureItem>
                      ))}
                    </PlanFeatureList>
                  </div>

                  <PlanCtaSlot>
                    {plan.highlighted ? (
                      <PrimaryCtaButton href={APP_REGISTER_URL} $fullWidth>
                        {plan.ctaLabel}
                      </PrimaryCtaButton>
                    ) : (
                      <SecondaryCtaButton href={APP_REGISTER_URL} $fullWidth>
                        {plan.ctaLabel}
                      </SecondaryCtaButton>
                    )}
                  </PlanCtaSlot>
                </PlanCard>
              );
            })}
          </PlansGrid>
        </PageContainer>
      </SectionBlock>

      <SectionBlock id="faq">
        <PageContainer>
          <SectionHeadingGroup>
            <SectionEyebrow>DÚVIDAS FREQUENTES</SectionEyebrow>
            <SectionTitle>Perguntas diretas sobre o LumosPDV</SectionTitle>
          </SectionHeadingGroup>

          <FaqList>
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <FaqItemCard key={item.question}>
                  <FaqTrigger
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span>{isOpen ? "−" : "+"}</span>
                  </FaqTrigger>
                  {isOpen && <FaqBody>{item.answer}</FaqBody>}
                </FaqItemCard>
              );
            })}
          </FaqList>
        </PageContainer>
      </SectionBlock>

      <SectionBlock>
        <PageContainer>
          <FinalCtaBox>
            <SectionTitle>Pronto para colocar sua operação no eixo com o LumosPDV?</SectionTitle>
            <SectionSubtitle style={{ marginBottom: "24px" }}>
              Teste grátis por 14 dias sem cartão de crédito e comece hoje mesmo.
            </SectionSubtitle>
            <PrimaryCtaButton href={APP_REGISTER_URL} $size="lg">
              Criar Conta Grátis no LumosPDV
            </PrimaryCtaButton>
          </FinalCtaBox>
        </PageContainer>
      </SectionBlock>

      <FooterWrap>
        <PageContainer>
          <FooterLogo src="/lumos-logo-header.png" alt="LumosPDV" />
          <div>LumosPDV — Sua gestão, tudo em um só lugar.</div>
        </PageContainer>
      </FooterWrap>

      <MobileStickyBar>
        <PrimaryCtaButton href={APP_REGISTER_URL} $fullWidth>
          Testar LumosPDV Grátis (14 Dias)
        </PrimaryCtaButton>
      </MobileStickyBar>
    </>
  );
};
