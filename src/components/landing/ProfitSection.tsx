"use client";

import { brl, pct } from "./format";
import { useInView } from "./useInView";

const faturamento = 48320;
const cmv = 21744;
const embutidos = 7731;
const comissoes = 3770;
const lucroBruto = faturamento - cmv;
const antesComissoes = lucroBruto - embutidos;
const lucroReal = antesComissoes - comissoes;

const linhas: { rotulo: string; valor: number; classe: string }[] = [
  { rotulo: "Faturamento", valor: faturamento, classe: "" },
  { rotulo: "− CMV (custo do que foi vendido)", valor: cmv, classe: "is-gray" },
  { rotulo: "= Lucro bruto", valor: lucroBruto, classe: "is-mint" },
  { rotulo: "− Custos embutidos (cartão, impostos, fixos)", valor: embutidos, classe: "is-lamp" },
  { rotulo: "= Lucro antes das comissões", valor: antesComissoes, classe: "is-mint" },
  { rotulo: "− Comissões", valor: comissoes, classe: "is-rose" },
  { rotulo: "= Lucro real", valor: lucroReal, classe: "is-mint" },
];

export function ProfitSection() {
  const [ref, visto] = useInView<HTMLDivElement>(0.2);

  return (
    <section className="lm-section lm-section--tint" id="lucro">
      <div className="lm-wrap lm-split">
        <div className="lm-sticky">
          <span className="lm-eyebrow">Lucro real e CMV</span>
          <h2 className="lm-h2">
            Para onde foi <em>cada real</em> que você vendeu?
          </h2>
          <p className="lm-lead">
            O relatório de lucro desce do faturamento até o lucro real, passando pelo custo do que foi vendido, pelas
            taxas embutidas e pelas comissões. E o mesmo cálculo pode ser aberto por produto, categoria, vendedor ou
            dia.
          </p>

          <div className="lm-tiles">
            <div className="lm-tile">
              <b>2,4x</b>
              <span>giro do estoque no período</span>
            </div>
            <div className="lm-tile">
              <b>~13 dias</b>
              <span>de estoque, no ritmo atual</span>
            </div>
            <div className="lm-tile">
              <b>{pct((lucroBruto / faturamento) * 100)}</b>
              <span>margem bruta</span>
            </div>
            <div className="lm-tile">
              <b>{pct((faturamento / cmv - 1) * 100, 0)}</b>
              <span>markup médio sobre o custo</span>
            </div>
          </div>
        </div>

        <div className="lm-app" ref={ref}>
          <div className="lm-app-bar">
            <span className="lm-dots3" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="lm-sample">Do faturamento ao lucro · dados de exemplo</span>
          </div>
          <div className="lm-app-body">
            {linhas.map((linha) => (
              <div className="lm-bar-row" key={linha.rotulo}>
                <div className="lm-bar-top">
                  <span>{linha.rotulo}</span>
                  <span>
                    {brl(linha.valor, 0)} <small style={{ color: "var(--ink-3)" }}>{pct((linha.valor / faturamento) * 100)}</small>
                  </span>
                </div>
                <div className="lm-bar">
                  <i className={linha.classe} style={{ width: visto ? (linha.valor / faturamento) * 100 + "%" : "0%" }} />
                </div>
              </div>
            ))}

            <div className="lm-insight">
              O custo usado é o <b>registrado no momento de cada venda</b>. Reajuste de fornecedor depois não reescreve
              o seu histórico.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
