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

export interface ReportEntry {
  name: string;
  hint: string;
}

const RAW_APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://app.lumospdv.com.br";

export const APP_BASE_URL = RAW_APP_URL.replace(/\/+$/, "");
export const APP_LOGIN_URL = `${APP_BASE_URL}/login`;

const SIGNUP_URL = (process.env.NEXT_PUBLIC_SIGNUP_URL || "").trim();
const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP || "").replace(/\D/g, "");
const WHATSAPP_URL = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Quero conhecer o LumosPDV.")}`
  : "";

// Destino dos botões de teste: cadastro próprio, WhatsApp comercial ou, na falta de ambos, o login.
export const APP_REGISTER_URL = SIGNUP_URL || WHATSAPP_URL || APP_LOGIN_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://lumospdv.com.br"
).replace(/\/+$/, "");
export const PRIVACY_URL = (process.env.NEXT_PUBLIC_PRIVACY_URL || "").trim();
export const TERMS_URL = (process.env.NEXT_PUBLIC_TERMS_URL || "").trim();

// Texto da oferta em um só lugar: ajuste aqui quando o modelo de teste for definido.
export const TRIAL_LABEL = "Testar grátis por 14 dias";
export const TRIAL_NOTE = "14 dias para testar, sem cartão de crédito.";

export const MARQUEE_ITEMS: string[] = [
  "Preço pela margem real",
  "Curva ABC",
  "CMV e giro de estoque",
  "Cashback e fidelidade",
  "Clientes inativos",
  "Agenda com sinal PIX",
  "Estoque mínimo e sugestão de compra",
  "Kits e insumos",
  "Comissões",
  "Papéis e permissões",
  "Catálogo online",
  "Caixa com sangria e suprimento",
  "Promoções com piso de margem",
  "Auditoria",
];

export const FLOW_STEPS: { title: string; text: string }[] = [
  {
    title: "O preço já nasce do custo real",
    text: "Compra, frete, embalagem e insumos viram o custo unitário. Taxa de cartão, imposto, custo fixo e margem entram na conta antes de o produto chegar ao balcão.",
  },
  {
    title: "O desconto respeita o papel",
    text: "Cada papel tem o seu teto de desconto. Passou do limite, a venda pede autorização em vez de passar em branco.",
  },
  {
    title: "O estoque baixa sozinho",
    text: "Variações, kits e insumos descontam na hora. O alerta de estoque mínimo e a sugestão de compra já enxergam a venda.",
  },
  {
    title: "Cashback e pontos entram no caixa",
    text: "O cliente acumula e usa o saldo na própria venda. O estorno acontece sozinho se a venda for cancelada.",
  },
  {
    title: "A comissão fica calculada",
    text: "Quem vendeu, quanto vendeu e quanto ganha. Sem planilha paralela no fim do mês.",
  },
  {
    title: "O custo fica congelado",
    text: "A venda guarda o custo do momento. Se o fornecedor reajustar depois, os relatórios antigos não mudam.",
  },
  {
    title: "Tudo deixa rastro",
    text: "Cancelar uma venda exige motivo e confirmação de senha, e fica registrado: quem, quando e por quê.",
  },
];

export const REPORTS: ReportEntry[] = [
  { name: "Vendas", hint: "Faturamento, ticket e forma de pagamento" },
  { name: "Lucro real", hint: "Por produto, categoria, vendedor e dia" },
  { name: "CMV", hint: "Custo vendido, giro e dias de estoque" },
  { name: "Curva ABC", hint: "Onde está o peso do seu resultado" },
  { name: "Estoque", hint: "Saldo e valor a custo por variação" },
  { name: "Reposição", hint: "O que comprar, quanto e de quem" },
  { name: "Perdas", hint: "Quebra, vencimento e extravio" },
  { name: "Uso interno", hint: "Cortesias com custo real" },
  { name: "Cancelamentos", hint: "Quem cancelou e por quê" },
  { name: "Caixa", hint: "Fechamento por forma de pagamento" },
  { name: "Clientes", hint: "Ranking e cadastrados sem compra" },
  { name: "Promoções", hint: "Resultado de cada campanha" },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "essencial",
    name: "Essencial",
    monthlyPrice: 89,
    annualMonthlyPrice: 71,
    description: "Para organizar preço, caixa e vendas do balcão.",
    ctaLabel: "Começar no Essencial",
    features: [
      "1 operador de caixa incluso",
      "Precificação pela margem real",
      "PDV com impressão térmica, sangria e suprimento",
      "Produtos com variações, categorias e estoque",
      "Relatórios de vendas e fechamento de caixa",
    ],
  },
  {
    id: "pro",
    name: "Pro Multi-Canal",
    monthlyPrice: 149,
    annualMonthlyPrice: 119,
    description: "Para quem junta balcão, estoque inteligente, agenda e relacionamento.",
    ctaLabel: "Escolher o Pro",
    highlighted: true,
    features: [
      "Até 3 operadores de caixa",
      "Insumos, kits, estoque mínimo e sugestão de compra",
      "Catálogo online integrado ao PDV",
      "Agenda com sinal via PIX e Google Agenda",
      "CRM com cashback, fidelidade e clientes inativos",
    ],
  },
  {
    id: "scale",
    name: "Scale Equipe",
    monthlyPrice: 249,
    annualMonthlyPrice: 199,
    description: "Para equipe maior, comissões e análise de lucro a fundo.",
    ctaLabel: "Falar sobre o Scale",
    features: [
      "Operadores de caixa ilimitados",
      "Tudo do plano Pro Multi-Canal",
      "CMV, lucro real, Curva ABC e comissões",
      "Papéis personalizados e auditoria",
    ],
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: "Como o Lumos calcula o preço de venda?",
    answer:
      "Ele parte do custo unitário real (compra, frete, embalagem e insumos, divididos pela quantidade) e divide por 1 menos a soma de taxa de cartão, impostos, custo fixo rateado e margem desejada. Assim a margem é sobre o preço de venda, que é a conta que bate com o seu caixa. Varejo e atacado têm margens separadas.",
  },
  {
    question: "Qual a diferença entre markup e margem?",
    answer:
      "Markup é o percentual somado ao custo; margem é a parte do preço que sobra como lucro. Somar 35% ao custo não entrega 35% de lucro, porque taxa de cartão, imposto e custo fixo saem do preço de venda. A calculadora no topo da página mostra a diferença com os seus números.",
  },
  {
    question: "Preciso informar cartão de crédito para testar?",
    answer:
      "Não. Você cria sua conta, usa o sistema no seu ritmo durante o período de teste e só escolhe um plano quando quiser continuar.",
  },
  {
    question: "Funciona com impressora térmica e leitor de código de barras?",
    answer:
      "Sim. O PDV tem configuração de impressão térmica de comprovante e fluxo rápido por SKU ou código de barras.",
  },
  {
    question: "Como funciona o sinal via PIX na agenda?",
    answer:
      "Ao agendar pelo link público, o cliente paga o sinal pelo Mercado Pago. O sistema atualiza o status do agendamento automaticamente, e o cliente pode gerenciar o horário pelo próprio link.",
  },
  {
    question: "Os avisos de WhatsApp são automáticos?",
    answer:
      "Lembrete de horário, convite da lista de espera e mensagem para clientes inativos saem pela conexão de WhatsApp que você configura no sistema. Você escolhe a janela de inatividade: 30, 60 ou 90 dias.",
  },
  {
    question: "Posso controlar o que cada pessoa da equipe enxerga?",
    answer:
      "Sim. O dono cria papéis, escolhe o que cada um vê e edita no sistema e atribui a cada pessoa. Também há limites de desconto por papel e cancelamento de venda com motivo e senha.",
  },
  {
    question: "Posso cancelar quando quiser?",
    answer:
      "Sim. Nos planos mensais não há fidelidade forçada; você pode gerenciar ou cancelar a assinatura quando desejar.",
  },
];


export interface Pillar {
  id: string;
  title: string;
  text: string;
  wide?: boolean;
}

export const PILLARS: Pillar[] = [
  {
    id: "preco",
    title: "Precificação pela margem real",
    text: "Custo de compra, frete, embalagem e insumos viram o custo unitário. O preço nasce dele, com cartão, imposto, custo fixo e lucro na conta certa.",
  },
  {
    id: "pdv",
    title: "PDV com fechamento por forma de pagamento",
    text: "Venda por SKU ou código de barras, cupom térmico, sangria, suprimento e cancelamento com motivo.",
  },
  {
    id: "lucro",
    title: "Lucro real, CMV e Curva ABC",
    text: "Do faturamento ao lucro, item por item. Descubra quais poucos produtos pagam a conta de todos.",
  },
  {
    id: "estoque",
    title: "Estoque que avisa o que comprar",
    text: "Estoque mínimo, giro e prazo do fornecedor viram sugestão de compra. Kits e insumos baixam na venda.",
  },
  {
    id: "crm",
    title: "CRM com cashback e clientes inativos",
    text: "Saldo de cashback aplicado no caixa, fidelidade por pontos e a lista de quem parou de comprar.",
  },
  {
    id: "controle",
    title: "Controle de equipe e caixa",
    text: "Papéis sob medida, teto de desconto por papel, cancelamento com senha e trilha de auditoria.",
  },
  {
    id: "completo",
    title: "Tudo junto: PDV, ERP e CRM",
    text: "Um só sistema para balcão, estoque, agenda, catálogo online, promoções e financeiro operacional.",
    wide: true,
  },
];

export interface UseCase {
  title: string;
  text: string;
  grupo: "Loja" | "Serviço" | "Revenda";
}

export const USE_CASES: UseCase[] = [
  { grupo: "Loja", title: "Bijuteria e acessórios", text: "Muitas variações de cor e tamanho, ticket baixo e giro alto. A Curva ABC mostra o que paga a prateleira." },
  { grupo: "Loja", title: "Maquiagem e cosméticos", text: "Insumos, kits e promoções com piso de margem para não vender volume no prejuízo." },
  { grupo: "Loja", title: "Pet shop", text: "Ração, medicamento e banho e tosa no mesmo caixa, com agenda e comissão do banhista." },
  { grupo: "Loja", title: "Loja de suplementos", text: "Alto giro, validade curta e cliente recorrente: fidelidade e cashback no balcão." },
  { grupo: "Loja", title: "Conveniência e quiosque", text: "Fechamento por turno, sangria registrada e conferência por forma de pagamento." },
  { grupo: "Loja", title: "Papelaria e presentes", text: "Kits montados, datas sazonais e catálogo online com retirada na loja." },
  { grupo: "Serviço", title: "Salão de beleza", text: "Agenda com sinal via PIX, comissão por profissional e produto vendido no mesmo caixa do serviço." },
  { grupo: "Serviço", title: "Barbearia", text: "Horário garantido, lista de espera avisada e comissão calculada por atendimento." },
  { grupo: "Serviço", title: "Clínica de estética", text: "Procedimentos, pacotes e recompra: histórico do cliente e retorno agendado." },
  { grupo: "Serviço", title: "Estúdio de tatuagem e piercing", text: "Sinal para reservar a sessão, materiais como insumo e orçamento com margem." },
  { grupo: "Revenda", title: "Atacado e revenda", text: "Dois preços por produto, varejo e atacado, com margem separada e cliente em cada venda." },
  { grupo: "Revenda", title: "Loja com catálogo online", text: "Pedidos do Instagram e do site entram na fila do PDV, com estoque reservado." },
];

export interface ModularModule {
  nome: string;
  texto: string;
}

export const MODULAR_MODULES: ModularModule[] = [
  { nome: "Precificação e cadastro", texto: "Custo real, margem, varejo e atacado, insumos e fornecedores. Funciona sem caixa." },
  { nome: "Estoque e compras", texto: "Saldo por variação, mínimo, sugestão de compra, entrada de mercadoria e perdas." },
  { nome: "Agenda e serviços", texto: "Profissionais, horários, sinal via PIX, Google Agenda e lista de espera." },
  { nome: "Catálogo online", texto: "Vitrine pública com pedidos que caem direto na fila do PDV." },
  { nome: "CRM e fidelidade", texto: "Clientes, histórico, cashback, pontos e inativos." },
  { nome: "Financeiro e comissões", texto: "Lucro real, CMV, Curva ABC, comissões e fechamento de caixa." },
];

export interface StatItem {
  valor: string;
  rotulo: string;
}

export const STATS: StatItem[] = [
  { valor: "27", rotulo: "módulos no mesmo sistema" },
  { valor: "12", rotulo: "relatórios prontos, sem planilha" },
  { valor: "7", rotulo: "efeitos de cada venda registrada" },
  { valor: "1", rotulo: "lugar para preço, caixa e lucro" },
];
