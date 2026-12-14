import { PILLARS } from "@/data/lumosData";

export function Pillars() {
  return (
    <section className="lm-section" id="recursos">
      <div className="lm-wrap">
        <div className="lm-center">
          <span className="lm-eyebrow">O que tem dentro</span>
          <h2 className="lm-h2">Um sistema completo para a rotina da loja</h2>
          <p className="lm-lead">
            Cada parte resolve uma dor concreta do dia a dia e conversa com as outras. O preço alimenta o PDV, o PDV
            alimenta o estoque, o estoque alimenta a compra.
          </p>
        </div>

        <div className="lm-pillars">
          {PILLARS.map((pilar, indice) => (
            <article className={"lm-pillar" + (pilar.wide ? " lm-pillar--wide" : "")} key={pilar.id}>
              <div>
                <span className="lm-pillar-ico">{String(indice + 1).padStart(2, "0")}</span>
                <h3 style={{ marginTop: 14 }}>{pilar.title}</h3>
                <p>{pilar.text}</p>
              </div>
              {pilar.wide ? (
                <a className="lm-btn lm-btn--lime" href="#precificacao">
                  Começar pelo preço
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
