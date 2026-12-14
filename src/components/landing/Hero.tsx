import { APP_REGISTER_URL, TRIAL_LABEL, TRIAL_NOTE } from "@/data/lumosData";
import { PriceReceipt } from "./PriceReceipt";

export function Hero() {
  return (
    <section className="lm-hero" id="topo">
      <div className="lm-wrap">
        <div className="lm-hero-top">
          <span className="lm-eyebrow">PDV, ERP e CRM para quem vende no balcão</span>
          <h1 className="lm-h1">
            Descubra o <em>lucro real</em> de cada venda que você faz
          </h1>
          <p className="lm-lead">
            O Lumos calcula o preço pelo custo de verdade e acompanha a venda até o fim: caixa, estoque, comissão,
            cashback e margem. Um sistema para preço, operação e decisão.
          </p>
          <div className="lm-hero-cta">
            <a className="lm-btn" href={APP_REGISTER_URL}>
              {TRIAL_LABEL}
            </a>
            <a className="lm-btn lm-btn--ghost" href="#precificacao">
              Ver a calculadora
            </a>
          </div>
          <p className="lm-hero-note">{TRIAL_NOTE}</p>
          <div className="lm-chips" aria-label="Destaques">
            <span className="lm-pill lm-pill--violet">Precificação pela margem</span>
            <span className="lm-pill lm-pill--ok">Curva ABC e CMV</span>
            <span className="lm-pill lm-pill--warn">Cashback e inativos</span>
            <span className="lm-pill">Agenda com sinal PIX</span>
          </div>
        </div>

        <PriceReceipt />
      </div>
    </section>
  );
}
