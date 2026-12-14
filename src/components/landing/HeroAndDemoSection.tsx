"use client";

import React, { useState } from "react";
import styled from "styled-components";
import { APP_REGISTER_URL, LUMOS_METRICS } from "@/data/lumosData";
import {
  PageContainer,
  PrimaryCtaButton,
  SecondaryCtaButton,
} from "./LandingStyles";

type DemoTab = "pdv" | "catalogo" | "agenda";

const HeroWrapper = styled.section`
  padding: 44px 0 72px;
  background: radial-gradient(
    circle at 50% 0%,
    rgba(91, 70, 232, 0.22) 0%,
    rgba(4, 8, 26, 0) 65%
  );

  @media (min-width: 768px) {
    padding: 64px 0 88px;
  }
`;

const HeroCentered = styled.div`
  max-width: 880px;
  margin: 0 auto;
  text-align: center;
`;

const HeroBrandBanner = styled.div`
  max-width: 440px;
  margin: 0 auto 24px;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid rgba(251, 191, 36, 0.28);
  box-shadow: 0 22px 50px -15px rgba(91, 70, 232, 0.45);
`;

const HeroBrandImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
`;

const PillBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  background-color: rgba(91, 70, 232, 0.2);
  border: 1px solid rgba(251, 191, 36, 0.4);
  color: #fde68a;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin-bottom: 20px;
`;

const HeroHeadline = styled.h1`
  margin: 0 0 18px;
  font-size: 34px;
  line-height: 1.12;
  font-weight: 900;
  letter-spacing: -0.03em;
  color: #ffffff;

  span {
    color: #fbbf24;
  }

  @media (min-width: 768px) {
    font-size: 52px;
  }
`;

const HeroLead = styled.p`
  margin: 0 auto 30px;
  max-width: 720px;
  font-size: 17px;
  line-height: 1.62;
  color: #cbd5e1;

  @media (min-width: 768px) {
    font-size: 19px;
  }
`;

const HeroButtonsRow = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  max-width: 520px;
  margin: 0 auto 14px;

  @media (min-width: 560px) {
    flex-direction: row;
    align-items: center;
    justify-content: center;
    max-width: none;
  }
`;

const TrustNote = styled.p`
  margin: 0 0 44px;
  font-size: 13px;
  color: #94a3b8;
`;

const AppWindow = styled.div`
  border-radius: 16px;
  background-color: #09102b;
  border: 1px solid rgba(129, 140, 248, 0.25);
  box-shadow: 0 28px 70px -18px rgba(91, 70, 232, 0.35);
  overflow: hidden;
`;

const WindowTopBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  background-color: #0f1840;
  border-bottom: 1px solid rgba(129, 140, 248, 0.18);
`;

const TabSwitcher = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const TabButton = styled.button<{ $active: boolean }>`
  min-height: 36px;
  padding: 0 14px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid
    ${(props) =>
      props.$active ? "rgba(251, 191, 36, 0.7)" : "rgba(129, 140, 248, 0.24)"};
  background-color: ${(props) =>
    props.$active ? "rgba(245, 158, 11, 0.2)" : "rgba(4, 8, 26, 0.7)"};
  color: ${(props) => (props.$active ? "#fde68a" : "#cbd5e1")};
  transition: all 0.15s ease;
`;

const StatusTag = styled.span`
  font-size: 12px;
  font-weight: 700;
  color: #34d399;
`;

const WindowBody = styled.div`
  padding: 20px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;

  @media (min-width: 860px) {
    padding: 24px;
    grid-template-columns: 1.4fr 1fr;
  }
`;

const PanelCard = styled.div`
  background-color: #0f1840;
  border: 1px solid rgba(129, 140, 248, 0.18);
  border-radius: 12px;
  padding: 18px;
`;

const PanelTitle = styled.h3`
  margin: 0 0 12px;
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
`;

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
`;

const MiniActionButton = styled.button`
  min-height: 36px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid rgba(251, 191, 36, 0.45);
  background-color: rgba(245, 158, 11, 0.16);
  color: #fef3c7;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background-color: rgba(245, 158, 11, 0.28);
  }
`;

const StatGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;

const StatBox = styled.div`
  background-color: #050a1f;
  border: 1px solid rgba(129, 140, 248, 0.16);
  border-radius: 10px;
  padding: 14px;
`;

const StatLabel = styled.div`
  font-size: 12px;
  color: #94a3b8;
  margin-bottom: 6px;
`;

const StatValue = styled.div`
  font-size: 20px;
  font-weight: 800;
  color: #ffffff;
`;

const formatBrl = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const HeroAndDemoSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DemoTab>("pdv");
  const [saleTotal, setSaleTotal] = useState<number>(169.9);
  const [cashTotal, setCashTotal] = useState<number>(
    LUMOS_METRICS.cashRegisterTotal
  );
  const [receiptStatus, setReceiptStatus] = useState<string>(
    "Pronto para registrar venda e emitir cupom no LumosPDV"
  );

  const handleAddSampleItem = (price: number, label: string) => {
    setSaleTotal((prev) => Number((prev + price).toFixed(2)));
    setReceiptStatus(`${label} adicionado à venda`);
  };

  const handleFinalizeSampleSale = () => {
    setCashTotal((prev) => Number((prev + saleTotal).toFixed(2)));
    setReceiptStatus(
      `Venda de ${formatBrl(saleTotal)} concluída com atualização de caixa e estoque`
    );
    setSaleTotal(79.0);
  };

  return (
    <HeroWrapper>
      <PageContainer>
        <HeroCentered>
          <HeroBrandBanner>
            <HeroBrandImage
              src="/lumos-logo-full.png"
              alt="LumosPDV - Sua gestão, tudo em um só lugar: PDV, ERP e CRM"
            />
          </HeroBrandBanner>

          <PillBadge>PDV • ERP • CRM • Sua gestão, tudo em um só lugar</PillBadge>
          <HeroHeadline>
            Pare de perder dinheiro no <span>caixa, no estoque</span> e nas faltas
          </HeroHeadline>
          <HeroLead>
            Feche o caixa com precisão, dê baixa automática em insumos e kits, receba sinal via PIX na agenda e veja o lucro real do negócio com o LumosPDV.
          </HeroLead>
          <HeroButtonsRow>
            <PrimaryCtaButton href={APP_REGISTER_URL} $size="lg">
              Testar Grátis por 14 Dias
            </PrimaryCtaButton>
            <SecondaryCtaButton href="#demonstracao" $size="lg">
              Simular Caixa Agora
            </SecondaryCtaButton>
          </HeroButtonsRow>
          <TrustNote>
            Sem cartão de crédito no teste • Ativação rápida • Feito para varejo e serviços
          </TrustNote>
        </HeroCentered>

        <AppWindow id="demonstracao">
          <WindowTopBar>
            <TabSwitcher>
              <TabButton
                type="button"
                $active={activeTab === "pdv"}
                onClick={() => setActiveTab("pdv")}
              >
                PDV & Caixa
              </TabButton>
              <TabButton
                type="button"
                $active={activeTab === "catalogo"}
                onClick={() => setActiveTab("catalogo")}
              >
                Catálogo Online
              </TabButton>
              <TabButton
                type="button"
                $active={activeTab === "agenda"}
                onClick={() => setActiveTab("agenda")}
              >
                Agenda & Sinal PIX
              </TabButton>
            </TabSwitcher>
            <StatusTag>Caixa Aberto • Tempo Real</StatusTag>
          </WindowTopBar>

          <WindowBody>
            {activeTab === "pdv" && (
              <PanelCard>
                <PanelTitle>Simulação Rápida no Balcão</PanelTitle>
                <StatLabel>Total da venda atual</StatLabel>
                <StatValue style={{ fontSize: "28px", marginBottom: "8px" }}>
                  {formatBrl(saleTotal)}
                </StatValue>
                <TrustNote style={{ margin: 0 }}>{receiptStatus}</TrustNote>
                <ActionRow>
                  <MiniActionButton
                    type="button"
                    onClick={() => handleAddSampleItem(49.0, "Kit Promocional")}
                  >
                    + Kit (+R$ 49,00)
                  </MiniActionButton>
                  <MiniActionButton
                    type="button"
                    onClick={() => handleAddSampleItem(19.9, "Insumo Extra")}
                  >
                    + Adicional (+R$ 19,90)
                  </MiniActionButton>
                  <MiniActionButton type="button" onClick={handleFinalizeSampleSale}>
                    Finalizar no Caixa
                  </MiniActionButton>
                </ActionRow>
              </PanelCard>
            )}

            {activeTab === "catalogo" && (
              <PanelCard>
                <PanelTitle>Catálogo Público Integrado ao PDV</PanelTitle>
                <TrustNote style={{ margin: "0 0 12px" }}>
                  Pedidos online reservam o estoque e seguem direto para a fila do caixa para aceite e impressão.
                </TrustNote>
                <StatValue style={{ fontSize: "22px" }}>
                  {LUMOS_METRICS.catalogOrdersQueue} pedidos na fila do balcão
                </StatValue>
              </PanelCard>
            )}

            {activeTab === "agenda" && (
              <PanelCard>
                <PanelTitle>Agenda com Sinal via PIX</PanelTitle>
                <TrustNote style={{ margin: "0 0 12px" }}>
                  Agendamentos confirmados após pagamento do sinal via Mercado Pago, com integração ao Google Agenda.
                </TrustNote>
                <StatValue style={{ fontSize: "22px" }}>
                  {LUMOS_METRICS.pixAppointmentsCount} horários garantidos com sinal
                </StatValue>
              </PanelCard>
            )}

            <StatGrid>
              <StatBox>
                <StatLabel>Saldo em Caixa</StatLabel>
                <StatValue>{formatBrl(cashTotal)}</StatValue>
              </StatBox>
              <StatBox>
                <StatLabel>Margem Líquida</StatLabel>
                <StatValue>{LUMOS_METRICS.netMarginPercent.toFixed(1)}%</StatValue>
              </StatBox>
              <StatBox>
                <StatLabel>Insumos & Kits</StatLabel>
                <StatValue>Baixa Automática</StatValue>
              </StatBox>
              <StatBox>
                <StatLabel>Segurança</StatLabel>
                <StatValue>RBAC + Auditoria</StatValue>
              </StatBox>
            </StatGrid>
          </WindowBody>
        </AppWindow>
      </PageContainer>
    </HeroWrapper>
  );
};
