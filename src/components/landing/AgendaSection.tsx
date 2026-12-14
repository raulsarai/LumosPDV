"use client";

import { useState } from "react";
import { brl } from "./format";

type Status = "pago" | "pendente" | "livre" | "confirmado";

const horarios: { hora: string; cliente: string; servico: string; profissional: string; valor: number; status: Status }[] = [
  { hora: "09:00", cliente: "Marina Alves", servico: "Escova + hidratação", profissional: "Júlia", valor: 120, status: "pago" },
  { hora: "10:30", cliente: "Camila Duarte", servico: "Coloração", profissional: "Rafa", valor: 280, status: "pendente" },
  { hora: "11:15", cliente: "Ana Beatriz", servico: "Corte", profissional: "Júlia", valor: 80, status: "confirmado" },
  { hora: "14:00", cliente: "—", servico: "vaga liberada por cancelamento", profissional: "Rafa", valor: 0, status: "livre" },
  { hora: "15:30", cliente: "Bruna Lima", servico: "Manicure", profissional: "Sofia", valor: 65, status: "pago" },
];

const rotulos: Record<Status, { texto: string; classe: string }> = {
  pago: { texto: "sinal pago", classe: "lm-pill--ok" },
  pendente: { texto: "aguardando PIX", classe: "lm-pill--warn" },
  confirmado: { texto: "confirmado", classe: "lm-pill--violet" },
  livre: { texto: "lista de espera", classe: "" },
};

export function AgendaSection() {
  const [dia, setDia] = useState("hoje");
  const confirmados = horarios.filter((item) => item.status === "pago" || item.status === "confirmado");
  const total = confirmados.reduce((soma, item) => soma + item.valor, 0);

  return (
    <section className="lm-section" id="agenda">
      <div className="lm-wrap lm-split lm-split--rev">
        <div className="lm-app">
          <div className="lm-app-bar">
            <div className="lm-tabs" role="group" aria-label="Dia da agenda">
              <button type="button" className="lm-tab" aria-pressed={dia === "hoje"} onClick={() => setDia("hoje")}>
                Hoje
              </button>
              <button type="button" className="lm-tab" aria-pressed={dia === "amanha"} onClick={() => setDia("amanha")}>
                Amanhã
              </button>
            </div>
            <span className="lm-sample">dados de exemplo</span>
          </div>

          <div className="lm-app-body">
            <div className="lm-kpis" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
              <div className="lm-kpi">
                <small>Horários do dia</small>
                <b>{horarios.length}</b>
                <span>{confirmados.length} confirmados</span>
              </div>
              <div className="lm-kpi lm-kpi--good">
                <small>Sinal recebido</small>
                <b>{brl(200, 0)}</b>
                <span>via Mercado Pago</span>
              </div>
              <div className="lm-kpi">
                <small>Previsto</small>
                <b>{brl(total, 0)}</b>
                <span>em serviços do dia</span>
              </div>
            </div>

            <div style={{ marginTop: 12 }}>
              {horarios.map((item) => (
                <div className="lm-row" key={item.hora}>
                  <span style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
                    <b style={{ fontFamily: "var(--font-mono), monospace", fontSize: 13 }}>{item.hora}</b>
                    <span>
                      {item.cliente}
                      <small>
                        {item.servico} · {item.profissional}
                      </small>
                    </span>
                  </span>
                  <span className={"lm-pill " + rotulos[item.status].classe}>{rotulos[item.status].texto}</span>
                </div>
              ))}
            </div>

            <div className="lm-insight">
              Cancelou? A vaga entra na lista de espera e o cliente é avisado pelo WhatsApp. Só entra na agenda quem
              confirmou o sinal.
            </div>
          </div>
        </div>

        <div className="lm-sticky">
          <span className="lm-eyebrow">Agendamentos</span>
          <h2 className="lm-h2">Horário marcado, cliente comprometido</h2>
          <p className="lm-lead">
            Agenda por profissional, com link público de agendamento, cobrança de sinal via PIX e espelho no Google
            Agenda. O horário só fica confirmado quando o sinal cai.
          </p>
          <ul className="lm-list" style={{ marginTop: 24, maxWidth: 520 }}>
            <li>
              <span>Sinal via Mercado Pago, com status atualizado na hora</span>
              <span className="lm-pill lm-pill--ok">webhook</span>
            </li>
            <li>
              <span>Cliente reagenda e cancela pelo próprio link</span>
              <span className="lm-pill">24h</span>
            </li>
            <li>
              <span>Lista de espera ocupa a vaga liberada</span>
              <span className="lm-pill lm-pill--warn">aviso</span>
            </li>
            <li>
              <span>Comissão do profissional sai do atendimento concluído</span>
              <span className="lm-pill lm-pill--violet">automática</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
