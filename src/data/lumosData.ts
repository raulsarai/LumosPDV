export interface PainSolutionCard {
  id: string;
  painTitle: string;
  painStory: string;
  lumosFix: string;
  proofBadge: string;
}

export interface FeatureModule {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  wide?: boolean;
}

export interface ComparisonRow {
  area: string;
  legacy: string;
  lumos: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  description: string;
  ctaLabel: string;
  highlighted?: boolean;
  features: string[];
}

export interface FaqEntry {
  question: string;
  answer: string;
}

const RAW_APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://app.lumospdv.com.br";

export const APP_BASE_URL = RAW_APP_URL.replace(/\/+$/, "");
export const APP_LOGIN_URL = `${APP_BASE_URL}/login`;
export const APP_REGISTER_URL = `${APP_BASE_URL}/login?mode=signup`;

export const LUMOS_METRICS = {
  cashRegisterTotal: 5420.0,
  netMarginPercent: 39.2,
  catalogOrdersQueue: 9,
  pixAppointmentsCount: 16,
};

export const PAIN_SOLUTIONS: PainSolutionCard[] = [
  {
    id: "caixa-cego",
    painTitle: "O caixa nunca bate no fim do expediente?",
    painStory:
      "Você passa horas somando papel, cartão e PIX, mas sempre aparece diferença sem saber quem aplicou desconto, fez sangria ou cancelou venda.",
    lumosFix:
      "Fechamento cego por forma de pagamento, sangria e suprimento registrados, desconto de funcionário por alçada e cancelamento/reabertura auditados.",
    proofBadge: "Caixa batido + trilha de auditoria",
  },
  {
    id: "estoque-combo",
    painTitle: "Vendeu o que não tinha ou o insumo acabou no pico?",
    painStory:
      "Sem baixa automática de insumos, kits e pedidos online, você perde venda no balcão, estoura o estoque no catálogo ou descobre o prejuízo tarde demais.",
    lumosFix:
      "Baixa de insumos e kits na venda, reserva de estoque no catálogo online, alerta de estoque mínimo, sugestão de reposição e controle de perdas.",
    proofBadge: "Estoque sincronizado balcão + catálogo",
  },
  {
    id: "agenda-no-show",
    painTitle: "Horário vago de última hora e cliente sumindo no WhatsApp?",
    painStory:
      "Quando o cliente agenda sem compromisso financeiro, o profissional fica parado e você perde receita que já estava reservada na agenda.",
    lumosFix:
      "Agendamento online com cobrança de sinal via PIX no Mercado Pago, sincronização com Google Agenda, lembretes no WhatsApp e reagendamento pelo link.",
    proofBadge: "Menos faltas com sinal PIX automático",
  },
  {
    id: "lucro-invisivel",
    painTitle: "A loja vende bem, mas você não vê o lucro de verdade?",
    painStory:
      "Misturar faturamento bruto com custo de mercadoria, perdas, taxas e comissões cria a ilusão de lucro enquanto a margem real encolhe.",
    lumosFix:
      "Cálculo de CMV, relatório de lucro, Curva ABC e comissões automáticas por profissional para você decidir com base em margem real.",
    proofBadge: "CMV, lucro real e comissões claras",
  },
];

export const FEATURE_MODULES: FeatureModule[] = [
  {
    id: "pdv",
    badge: "PDV • FRENTE DE CAIXA",
    title: "LumosPDV no Balcão com Fechamento Cego e Cupom Térmico",
    description:
      "Agilize o atendimento com leitura por SKU/código de barras, impressão térmica, sangria, suprimento, cancelamento/reabertura e desconto de equipe com alçada.",
    highlights: [
      "Fechamento por forma de pagamento",
      "Cancelamento e reabertura auditados",
      "Desconto de funcionário com regra de margem",
    ],
    wide: true,
  },
  {
    id: "estoque",
    badge: "ERP • INSUMOS & KITS",
    title: "Baixa Automática de Insumos, Kits e Controle de Perdas",
    description:
      "Desconte matérias-primas, porções e componentes de kits em tempo real, com alerta de estoque mínimo, sugestão de reposição e registro de perdas/uso interno.",
    highlights: [
      "Ficha técnica e kits de produtos",
      "Reposição inteligente e perdas",
    ],
  },
  {
    id: "catalogo",
    badge: "OMNICHANNEL • CATÁLOGO",
    title: "Vitrine Digital com Reserva de Estoque e Fila no PDV",
    description:
      "Receba pedidos online com reserva automática de estoque e envio direto para a operação do caixa, evitando vendas duplicadas.",
    highlights: [
      "Reserva de estoque por pedido",
      "Aceite e impressão no fluxo do PDV",
    ],
  },
  {
    id: "agenda",
    badge: "SERVIÇOS • AGENDA & PIX",
    title: "Agendamento 24/7 com Sinal via Mercado Pago e Google Agenda",
    description:
      "Reduza faltas exigindo sinal via PIX na confirmação do horário, com sincronização no Google Agenda e reagendamento pelo próprio cliente.",
    highlights: [
      "Confirmação automática via webhook",
      "Gestão de horário pelo cliente",
    ],
    wide: true,
  },
  {
    id: "crm",
    badge: "CRM • FIDELIDADE & WHATSAPP",
    title: "Cashback no PDV, Clientes Inativos e Avisos via WhatsApp",
    description:
      "Aumente a recompra com cashback integrado ao caixa, identificação de clientes inativos, aniversariantes e lembretes automáticos.",
    highlights: [
      "Saldo de cashback no PDV",
      "Recuperação e avisos no WhatsApp",
    ],
  },
  {
    id: "financeiro",
    badge: "ERP • LUCRO REAL & RBAC",
    title: "CMV, Relatório de Lucro, Curva ABC, Comissões e Auditoria",
    description:
      "Acompanhe o lucro líquido real, margem por venda, comissões da equipe e permissões granulares com trilha de auditoria.",
    highlights: [
      "Cálculo de CMV e lucro real",
      "Comissões, Curva ABC e papéis de acesso",
    ],
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    area: "Fechamento de caixa",
    legacy: "Conferência demorada no fim do dia com sobra ou falta sem rastreio",
    lumos: "Fechamento cego por forma de pagamento com sangria, suprimento e auditoria",
  },
  {
    area: "Estoque e insumos",
    legacy: "Planilhas soltas e ruptura inesperada durante o pico de vendas",
    lumos: "Baixa por insumos/kits, reserva no catálogo e alerta de reposição",
  },
  {
    area: "Pedidos e agenda",
    legacy: "Pedidos perdidos no WhatsApp e horários vagos por falta de comparecimento",
    lumos: "Catálogo integrado ao PDV e agenda com cobrança de sinal via PIX",
  },
  {
    area: "Lucro e equipe",
    legacy: "Faturamento aparente sem clareza do lucro real nem controle de descontos",
    lumos: "CMV, relatório de lucro, comissões automáticas e permissões por função",
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "essencial",
    name: "Essencial",
    monthlyPrice: 89,
    annualMonthlyPrice: 71,
    description: "Para quem quer organizar o caixa, produtos e vendas do balcão.",
    ctaLabel: "Testar 14 Dias Grátis",
    features: [
      "1 operador de caixa incluso",
      "LumosPDV com impressão térmica e sangria/suprimento",
      "Cadastro de produtos, categorias e estoque",
      "Relatórios de vendas e fechamento de caixa",
    ],
  },
  {
    id: "pro",
    name: "Pro Multi-Canal",
    monthlyPrice: 149,
    annualMonthlyPrice: 119,
    description: "Para negócios que unem PDV, insumos, catálogo online, agenda e CRM.",
    ctaLabel: "Garantir Plano Pro",
    highlighted: true,
    features: [
      "Até 3 operadores de caixa",
      "Insumos, kits, reposição e controle de perdas",
      "Catálogo público online integrado ao PDV",
      "Agenda online com sinal PIX e Google Agenda",
      "CRM com cashback e avisos via WhatsApp",
    ],
  },
  {
    id: "scale",
    name: "Scale Equipe",
    monthlyPrice: 249,
    annualMonthlyPrice: 199,
    description: "Para operações com equipe ampliada, comissões e análise de lucro real.",
    ctaLabel: "Começar Agora no Scale",
    features: [
      "Operadores de caixa ilimitados",
      "Tudo do plano Pro Multi-Canal",
      "CMV, relatório de lucro, Curva ABC e comissões",
      "Papéis personalizados e auditoria imutável",
    ],
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: "Preciso informar cartão de crédito para testar o LumosPDV por 14 dias?",
    answer:
      "Não. Você cria sua conta, testa os módulos de PDV, ERP e CRM no seu ritmo por 14 dias e só escolhe um plano quando quiser continuar.",
  },
  {
    question: "O LumosPDV funciona com impressora térmica de cupom e leitor de código de barras?",
    answer:
      "Sim. O sistema conta com configuração de impressão térmica e fluxo rápido por SKU ou código de barras no PDV.",
  },
  {
    question: "Como funciona a cobrança de sinal via PIX na agenda?",
    answer:
      "Ao agendar pelo link público, o cliente pode pagar o sinal via Mercado Pago. O sistema atualiza o status automaticamente por webhook e permite que o cliente gerencie o agendamento pelo token do link.",
  },
  {
    question: "Os pedidos feitos no catálogo online vão direto para o caixa?",
    answer:
      "Sim. O catálogo público reserva o estoque e envia os pedidos para a gestão de pedidos do catálogo integrada ao fluxo do PDV.",
  },
  {
    question: "Consigo controlar comissões, descontos de equipe e permissões?",
    answer:
      "Sim. É possível configurar papéis e permissões por usuário, regras de desconto para funcionários e acompanhamento de comissões.",
  },
  {
    question: "Posso cancelar quando quiser?",
    answer:
      "Sim. Nos planos mensais não há fidelidade forçada; você pode gerenciar ou cancelar sua assinatura quando desejar.",
  },
];
