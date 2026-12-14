"use client";

import { useState } from "react";
import { brl, numero, pct } from "./format";
import { useInView } from "./useInView";

type Periodo = "hoje" | "7d" | "mes";

const periodos: { id: Periodo; rotulo: string; fator: number; vendas: number; margem: number }[] = [
  { id: "hoje", rotulo: "Hoje", fator: 0.038, vendas: 19, margem: 29.4 },
  { id: "7d", rotulo: "7 dias", fator: 0.233, vendas: 118, margem: 30.1 },
  { id: "mes", rotulo: "Mês", fator: 1, vendas: 497, margem: 31.2 },
];

const faturamentoMes = 48320;

const categorias = [
  { nome: "Maquiagem", valor: 18900 },
  { nome: "Bijuteria", valor: 15240 },
  { nome: "Utensílios de beleza", valor: 8180 },
  { nome: "Cuidados com a pele", valor: 6000 },
];

const variacoes = [
  { nome: "Corrente · Prata", valor: 3980 },
  { nome: "Brilho labial · Morango", valor: 3412 },
  { nome: "Presilha · Preta", valor: 2870 },
  { nome: "Pincel kabuki · P", valor: 2215 },
];

const baixos = [
  { nome: "Brilho labial · Cereja", saldo: 2 },
  { nome: "Brinco argola · Dourado", saldo: 1 },
  { nome: "Esponja · Rosa", saldo: 0 },
];

export function DashboardSection() {
  const [periodo, setPeriodo] = useState<Periodo>("mes");
  const [ref, visto] = useInView<HTMLDivElement>(0.2);
  const atual = periodos.find((item) => item.id === periodo) ?? periodos[2];

  const faturamento = faturamentoMes * atual.fator;
  const ticket = faturamento / atual.vendas;
  const maior = categorias[0].valor;

  return (
    <section className="lm-section" id="painel">
      <div className="lm-wrap">
        <span className="lm-eyebrow">Dashboard</span>
        <h2 className="lm-h2">
          Abriu o sistema, <em>já sabe</em> como o dia está.
        </h2>
        <p className="lm-lead">
          Faturamento, margem bruta e líquida, ticket médio, o que mais vende por categoria e variação, o valor
          parado em estoque e o que está acabando. Tudo no mesmo painel, por período.
        </p>

        <div className="lm-app" style={{ marginTop: 40 }} ref={ref}>
          <div className="lm-app-bar">
            <span className="lm-dots3" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <div className="lm-tabs" role="group" aria-label="Período do painel">
              {periodos.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="lm-tab"
                  aria-pressed={periodo === item.id}
                  onClick={() => setPeriodo(item.id)}
                >
                  {item.rotulo}
                </button>
              ))}
            </div>
            <span className="lm-sample">dados de exemplo</span>
          </div>

          <div className="lm-app-body">
            <div className="lm-kpis">
              <div className="lm-kpi">
                <small>Faturamento</small>
                <b>{brl(faturamento, 0)}</b>
                <span>{numero(atual.vendas)} vendas</span>
              </div>
              <div className="lm-kpi lm-kpi--good">
                <small>Margem líquida</small>
                <b>{pct(atual.margem)}</b>
                <span>depois de custo e taxas</span>
              </div>
              <div className="lm-kpi">
                <small>Ticket médio</small>
                <b>{brl(ticket, 0)}</b>
                <span>por venda</span>
              </div>
              <div className="lm-kpi">
                <small>Estoque a custo</small>
                <b>{brl(9060, 0)}</b>
                <span>3 itens no limite</span>
              </div>
            </div>

            <div className="lm-grid2">
              <div className="lm-box">
                <h4>Vendas por categoria</h4>
                {categorias.map((item) => (
                  <div className="lm-bar-row" key={item.nome}>
                    <div className="lm-bar-top">
                      <span>{item.nome}</span>
                      <span>{brl(item.valor * atual.fator, 0)}</span>
                    </div>
                    <div className="lm-bar">
                      <i style={{ width: visto ? (item.valor / maior) * 100 + "%" : "0%" }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="lm-box">
                <h4>Melhores variações</h4>
                <ul className="lm-list">
                  {variacoes.map((item) => (
                    <li key={item.nome}>
                      <span>{item.nome}</span>
                      <b>{brl(item.valor * atual.fator, 0)}</b>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lm-box" style={{ marginTop: 14 }}>
              <h4>Estoque no limite</h4>
              <ul className="lm-list">
                {baixos.map((item) => (
                  <li key={item.nome}>
                    <span>{item.nome}</span>
                    <span className={item.saldo === 0 ? "lm-pill lm-pill--bad" : "lm-pill lm-pill--warn"}>
                      {item.saldo === 0 ? "esgotado" : item.saldo + " un."}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
