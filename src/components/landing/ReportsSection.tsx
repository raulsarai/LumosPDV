import { REPORTS } from "@/data/lumosData";

export function ReportsSection() {
  return (
    <section className="lm-section lm-section--tint" id="relatorios">
      <div className="lm-wrap">
        <span className="lm-eyebrow">Relatórios</span>
        <h2 className="lm-h2">
          {REPORTS.length} relatórios prontos. <em>Zero planilha.</em>
        </h2>
        <p className="lm-lead">
          Todos filtram por período e respondem a uma pergunta que o dono faz toda semana.
        </p>

        <div className="lm-reports">
          {REPORTS.map((relatorio, indice) => (
            <div className="lm-report" key={relatorio.name}>
              <small>{String(indice + 1).padStart(2, "0")}</small>
              <b>{relatorio.name}</b>
              <span>{relatorio.hint}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
