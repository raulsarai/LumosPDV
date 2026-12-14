import { FLOW_STEPS } from "@/data/lumosData";

export function FlowSection() {
  return (
    <section className="lm-section lm-section--tint" id="venda">
      <div className="lm-wrap lm-split">
        <div className="lm-sticky">
          <span className="lm-eyebrow">Uma venda, sete efeitos</span>
          <h2 className="lm-h2">O caixa registra. O resto acontece junto.</h2>
          <p className="lm-lead">
            Quando uma venda entra, o sistema já sabe o custo, o estoque, a comissão e o cashback daquele cliente. Sem
            digitar duas vezes, sem planilha paralela.
          </p>
          <div className="lm-tiles">
            <div className="lm-tile">
              <b>0</b>
              <span>planilhas paralelas</span>
            </div>
            <div className="lm-tile">
              <b>1 clique</b>
              <span>para cancelar com motivo e senha</span>
            </div>
          </div>
        </div>

        <ol className="lm-steps">
          {FLOW_STEPS.map((passo) => (
            <li className="lm-step" key={passo.title}>
              <div>
                <h3>{passo.title}</h3>
                <p>{passo.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
