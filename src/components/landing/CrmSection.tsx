"use client";

import { useState } from "react";
import { brl } from "./format";

type Aba = "inativos" | "cashback" | "ranking";
type Janela = 30 | 60 | 90;

const clientes = [
  { nome: "Gabriela Nunes", dias: 28, opt: true },
  { nome: "Ana Beatriz", dias: 34, opt: true },
  { nome: "Bruna Lima", dias: 47, opt: true },
  { nome: "Camila Duarte", dias: 63, opt: true },
  { nome: "Daniela Rocha", dias: 71, opt: false },
  { nome: "Eduarda Matos", dias: 95, opt: true },
  { nome: "Fernanda Alves", dias: 118, opt: true },
];

const ranking = [
  { nome: "Camila Duarte", compras: 14, total: 1893 },
  { nome: "Ana Beatriz", compras: 11, total: 1420 },
  { nome: "Gabriela Nunes", compras: 9, total: 1104 },
  { nome: "Bruna Lima", compras: 6, total: 612 },
];

const abas: { id: Aba; rotulo: string }[] = [
  { id: "inativos", rotulo: "Inativos" },
  { id: "cashback", rotulo: "Cashback" },
  { id: "ranking", rotulo: "Ranking" },
];

export function CrmSection() {
  const [aba, setAba] = useState<Aba>("inativos");
  const [janela, setJanela] = useState<Janela>(60);

  const lista = clientes.filter((cliente) => cliente.dias >= janela).sort((a, b) => b.dias - a.dias);
  const enviaveis = lista.filter((cliente) => cliente.opt).length;

  return (
    <section className="lm-section lm-section--tint" id="crm">
      <div className="lm-wrap lm-split">
        <div className="lm-sticky">
          <span className="lm-eyebrow">CRM</span>
          <h2 className="lm-h2">
            Quem sumiu <em>volta</em> mais rápido quando alguém lembra.
          </h2>
          <p className="lm-lead">
            Cada compra alimenta o histórico do cliente. A partir dele o Lumos mostra quem está há 30, 60 ou 90 dias
            sem aparecer, quem acumula cashback, quem mais compra e quem se cadastrou e nunca comprou.
          </p>
          <ul className="lm-list" style={{ marginTop: 22, maxWidth: 540 }}>
            <li>
              <span>
                <b>Cashback com saldo e resgate</b> aplicado direto no PDV.
              </span>
            </li>
            <li>
              <span>
                <b>Fidelidade por pontos</b> para premiar a recorrência.
              </span>
            </li>
            <li>
              <span>
                <b>Opt-out respeitado</b>: quem pediu para sair não recebe mensagem.
              </span>
            </li>
            <li>
              <span>
                <b>Janela de inatividade</b> definida pelo dono ou gerente.
              </span>
            </li>
          </ul>
        </div>

        <div className="lm-app">
          <div className="lm-app-bar">
            <span className="lm-dots3" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <div className="lm-tabs" role="group" aria-label="Visões do CRM">
              {abas.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="lm-tab"
                  aria-pressed={aba === item.id}
                  onClick={() => setAba(item.id)}
                >
                  {item.rotulo}
                </button>
              ))}
            </div>
            <span className="lm-sample">dados de exemplo</span>
          </div>

          {aba === "inativos" ? (
            <div>
              <div className="lm-app-body" style={{ paddingBottom: 6 }}>
                <div className="lm-tabs" role="group" aria-label="Janela de inatividade">
                  {([30, 60, 90] as Janela[]).map((dias) => (
                    <button
                      key={dias}
                      type="button"
                      className="lm-tab"
                      aria-pressed={janela === dias}
                      onClick={() => setJanela(dias)}
                    >
                      {dias} dias
                    </button>
                  ))}
                </div>
              </div>
              {lista.map((cliente) => (
                <div className={"lm-row" + (cliente.opt ? "" : " is-off")} key={cliente.nome}>
                  <span>
                    {cliente.nome}
                    <small>{cliente.dias} dias sem comprar</small>
                  </span>
                  <span className={"lm-pill " + (cliente.opt ? "lm-pill--ok" : "")}>
                    {cliente.opt ? "pode receber" : "pediu para sair"}
                  </span>
                </div>
              ))}
              <div className="lm-msg">
                <b>{enviaveis}</b> {enviaveis === 1 ? "cliente pronto" : "clientes prontos"} para receber:{" "}
                &ldquo;Sentimos sua falta! Que tal agendar um horário esta semana?&rdquo;
              </div>
            </div>
          ) : null}

          {aba === "cashback" ? (
            <div className="lm-app-body">
              <div className="lm-kpis" style={{ gridTemplateColumns: "1fr 1fr" }}>
                <div className="lm-kpi lm-kpi--good">
                  <small>Saldo de cashback</small>
                  <b>{brl(18.4)}</b>
                  <span>Camila Duarte</span>
                </div>
                <div className="lm-kpi">
                  <small>Pontos de fidelidade</small>
                  <b>240</b>
                  <span>faltam 60 para o próximo prêmio</span>
                </div>
              </div>
              <div style={{ marginTop: 16 }}>
                <div className="lm-bar-top">
                  <span>Próximo prêmio</span>
                  <span>240 / 300</span>
                </div>
                <div className="lm-meter">
                  <i style={{ width: "80%" }} />
                </div>
              </div>
              <div className="lm-insight">
                No PDV, o saldo entra como forma de pagamento. Se a venda for cancelada, o cashback volta e o crédito
                ganho é estornado, automaticamente.
              </div>
            </div>
          ) : null}

          {aba === "ranking" ? (
            <div>
              {ranking.map((cliente, indice) => (
                <div className="lm-row" key={cliente.nome}>
                  <span>
                    {indice + 1}. {cliente.nome}
                    <small>
                      {cliente.compras} compras · ticket {brl(cliente.total / cliente.compras, 0)}
                    </small>
                  </span>
                  <b>{brl(cliente.total, 0)}</b>
                </div>
              ))}
              <div className="lm-msg" style={{ background: "var(--lamp-l)" }}>
                Também aparecem os <b>cadastrados que nunca compraram</b> no período: a lista mais barata de
                reativar.
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
