"use client";

import { useState } from "react";

type Cenario = "lembrete" | "espera" | "inativo" | "pedido";

const cenarios: { id: Cenario; rotulo: string; contexto: string; mensagem: string; nota: string }[] = [
  {
    id: "lembrete",
    rotulo: "Lembrete de horário",
    contexto: "Ana Beatriz · amanhã às 11:15",
    mensagem:
      "Oi, Ana! Passando para lembrar do seu horário amanhã às 11:15 na Lumos. Se precisar remarcar, é só responder aqui.",
    nota: "Enviado um dia antes. Reduz falta sem ninguém precisar ligar.",
  },
  {
    id: "espera",
    rotulo: "Lista de espera",
    contexto: "3 pessoas aguardando vaga",
    mensagem:
      "Oi, Bruna! Abriu uma vaga hoje às 14:00 com o Rafa. Quer ficar com ela? Responda SIM que eu já reservo.",
    nota: "A vaga liberada por cancelamento é oferecida a quem está na fila.",
  },
  {
    id: "inativo",
    rotulo: "Cliente inativo",
    contexto: "34 dias sem comprar",
    mensagem:
      "Oi, Gabriela! Faz um tempinho que você não aparece. Separei 10% de cashback no seu saldo para usar nesta semana.",
    nota: "A janela é escolhida pelo dono ou gerente: 30, 60 ou 90 dias.",
  },
  {
    id: "pedido",
    rotulo: "Pedido do catálogo",
    contexto: "Pedido nº 482 · pronto para retirada",
    mensagem:
      "Oi, Marina! Seu pedido nº 482 está pronto para retirada. Pode passar até as 18h, estamos te esperando.",
    nota: "Um clique no pedido gera a mensagem com o texto certo para cada etapa.",
  },
];

export function WhatsappSection() {
  const [ativo, setAtivo] = useState<Cenario>("lembrete");
  const atual = cenarios.find((item) => item.id === ativo) ?? cenarios[0];

  return (
    <section className="lm-section lm-section--tint" id="whatsapp">
      <div className="lm-wrap lm-split lm-split--rev">
        <div className="lm-app">
          <div className="lm-app-bar">
            <span className="lm-sample">Conversa · dados de exemplo</span>
            <span className="lm-pill lm-pill--ok">conectado</span>
          </div>
          <div className="lm-chat-head">
            <span className="lm-chat-avatar">L</span>
            <span>
              <b>Lumos Atendimento</b>
              <small>{atual.contexto}</small>
            </span>
          </div>
          <div className="lm-chat">
            <div className="lm-bubble lm-bubble--in">{atual.mensagem}</div>
            <div className="lm-bubble lm-bubble--out">Pode ser, obrigada!</div>
          </div>
          <p className="lm-sample" style={{ padding: "0 18px 18px" }}>
            {atual.nota}
          </p>
        </div>

        <div>
          <span className="lm-eyebrow">WhatsApp</span>
          <h2 className="lm-h2">O cliente é avisado onde ele já conversa</h2>
          <p className="lm-lead">
            Lembrete de horário, vaga na lista de espera, convite para cliente inativo e aviso de pedido pronto. As
            mensagens saem pela conexão de WhatsApp que você configura no sistema, com opt-out respeitado.
          </p>

          <div className="lm-tabs" style={{ marginTop: 26 }} role="group" aria-label="Exemplos de mensagem">
            {cenarios.map((item) => (
              <button
                key={item.id}
                type="button"
                className="lm-tab"
                aria-pressed={ativo === item.id}
                onClick={() => setAtivo(item.id)}
              >
                {item.rotulo}
              </button>
            ))}
          </div>

          <ul className="lm-bullets" style={{ marginTop: 26 }}>
            <li>
              <span>
                <b>Um número da loja</b>, com histórico do cliente no mesmo lugar.
              </span>
            </li>
            <li>
              <span>
                <b>Quem pediu para sair não recebe</b>: a lista de envio respeita o opt-out.
              </span>
            </li>
            <li>
              <span>
                <b>Sem disparo em massa</b>: só mensagem com motivo, para quem tem histórico.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
