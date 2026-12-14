import { APP_REGISTER_URL, MODULAR_MODULES } from "@/data/lumosData";

export function ModularSection() {
  return (
    <section className="lm-section lm-section--tint" id="modulos">
      <div className="lm-wrap">
        <div className="lm-center">
          <span className="lm-eyebrow">Monte do seu jeito</span>
          <h2 className="lm-h2">Você não precisa do PDV para usar o Lumos</h2>
          <p className="lm-lead">
            Cada bloco funciona sozinho e conversa com os outros quando você quiser. Quem só precisa organizar preço
            e estoque contrata só isso.
          </p>
        </div>

        <div className="lm-uses lm-uses--three">
          {MODULAR_MODULES.map((modulo) => (
            <article className="lm-use lm-use--mod" key={modulo.nome}>
              <h3>{modulo.nome}</h3>
              <p>{modulo.texto}</p>
            </article>
          ))}
        </div>

        <div className="lm-pillar lm-pillar--wide" style={{ marginTop: 22 }}>
          <div>
            <h3 style={{ margin: 0 }}>PDV e caixa entram quando o balcão pedir</h3>
            <p style={{ margin: "8px 0 0", color: "#c8c3e8" }}>
              Sem PDV: precificação, estoque, agenda, catálogo, CRM e relatórios continuam funcionando. Com PDV, a
              venda baixa estoque, calcula comissão e alimenta o caixa.
            </p>
          </div>
          <a className="lm-btn lm-btn--lime" href={APP_REGISTER_URL}>
            Falar sobre módulos
          </a>
        </div>
      </div>
    </section>
  );
}
