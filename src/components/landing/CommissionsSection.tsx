"use client";

import { useState } from "react";
import { brl, pct } from "./format";

const profissionais = [
  { nome: "Júlia", servico: 1840, produto: 620, regraServico: 40, regraProduto: 10 },
  { nome: "Rafa", servico: 2260, produto: 310, regraServico: 40, regraProduto: 10 },
  { nome: "Sofia", servico: 1320, produto: 480, regraServico: 35, regraProduto: 10 },
];

export function CommissionsSection() {
  const [pago, setPago] = useState(false);

  const linhas = profissionais.map((item) => ({
    ...item,
    comissao: (item.servico * item.regraServico) / 100 + (item.produto * item.regraProduto) / 100,
  }));
  const total = linhas.reduce((soma, item) => soma + item.comissao, 0);
  const maior = Math.max(...linhas.map((item) => item.comissao));

  return (
    <section className="lm-section lm-section--tint" id="comissoes">
      <div className="lm-wrap lm-split">
        <div className="lm-sticky">
          <span className="lm-eyebrow">Comissões</span>
          <h2 className="lm-h2">Quanto cada um ganhou, sem discussão no fim do mês</h2>
          <p className="lm-lead">
            A comissão nasce da venda e do atendimento concluído, com regra diferente para serviço e para produto. O
            fechamento mostra o total por profissional e o pagamento fica registrado.
          </p>
          <div className="lm-tiles">
            <div className="lm-tile">
              <b>{brl(total, 0)}</b>
              <span>a pagar no período</span>
            </div>
            <div className="lm-tile">
              <b>{pct(12.6)}</b>
              <span>do faturamento em comissão</span>
            </div>
          </div>
        </div>

        <div className="lm-app">
          <div className="lm-app-bar">
            <span className="lm-sample">Comissão do mês · dados de exemplo</span>
            <button type="button" className="lm-tab" aria-pressed={pago} onClick={() => setPago((atual) => !atual)}>
              {pago ? "Pagamento registrado" : "Marcar como pago"}
            </button>
          </div>
          <div className="lm-app-body">
            {linhas.map((item) => (
              <div className="lm-bar-row" key={item.nome}>
                <div className="lm-bar-top">
                  <span>
                    {item.nome} <small style={{ color: "var(--ink-3)", fontWeight: 500 }}>· {item.regraServico}% serviço / {item.regraProduto}% produto</small>
                  </span>
                  <span>{brl(item.comissao, 0)}</span>
                </div>
                <div className="lm-bar">
                  <i className={pago ? "is-mint" : ""} style={{ width: (item.comissao / maior) * 100 + "%" }} />
                </div>
              </div>
            ))}

            <div className="lm-row" style={{ borderTop: "1px solid var(--line)", marginTop: 8 }}>
              <span>
                <b>Total do período</b>
              </span>
              <b>{brl(total, 2)}</b>
            </div>

            <div className="lm-insight">
              Cancelou a venda? A comissão é estornada sozinha. Serviço concluído e produto vendido entram na mesma
              conta, com regras separadas.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
