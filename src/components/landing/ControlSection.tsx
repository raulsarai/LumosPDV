"use client";

import { useState } from "react";

const modulos = ["PDV", "Caixa", "Clientes", "Agenda", "Produtos", "Compras", "Relatórios", "Equipe", "Segurança", "Pagamentos"];

const papeis: { id: string; nome: string; ve: string[] }[] = [
  { id: "recepcao", nome: "Recepção", ve: ["PDV", "Clientes", "Agenda"] },
  { id: "estoquista", nome: "Estoquista", ve: ["Produtos", "Compras"] },
  { id: "gerente", nome: "Gerente", ve: ["PDV", "Caixa", "Clientes", "Agenda", "Produtos", "Compras", "Relatórios", "Equipe"] },
  { id: "dono", nome: "Dono", ve: modulos },
];

const eventos: { hora: string; texto: React.ReactNode }[] = [
  {
    hora: "14:02",
    texto: (
      <>
        <em>Marina (gerente)</em> cancelou o cupom 000482. Motivo: troca de cor. Senha confirmada.
      </>
    ),
  },
  {
    hora: "13:47",
    texto: (
      <>
        <em>Caixa fechado</em> com o resumo por forma de pagamento: Pix, cartão e dinheiro.
      </>
    ),
  },
  {
    hora: "13:20",
    texto: (
      <>
        <em>Sangria de R$ 300,00</em> registrada no caixa, com data, hora e responsável.
      </>
    ),
  },
  {
    hora: "12:55",
    texto: (
      <>
        <em>Desconto de equipe de 30%</em> aplicado por Júlia, dentro do limite do papel dela.
      </>
    ),
  },
  {
    hora: "12:10",
    texto: (
      <>
        <em>Cortesia registrada:</em> 1 brilho labial, custo R$ 8,40, lançado como uso interno e não como venda.
      </>
    ),
  },
];

export function ControlSection() {
  const [papel, setPapel] = useState("recepcao");
  const atual = papeis.find((item) => item.id === papel) ?? papeis[0];

  return (
    <section className="lm-section lm-dark" id="controle">
      <div className="lm-wrap lm-split">
        <div>
          <span className="lm-eyebrow">Controle</span>
          <h2 className="lm-h2">
            Cada <em>centavo</em> e cada clique deixam rastro.
          </h2>
          <p className="lm-lead">
            Dinheiro mexe com confiança, e confiança se mede em registro. O Lumos controla o caixa, o desconto, o
            cancelamento e o acesso de cada pessoa da equipe, sem você precisar vigiar.
          </p>

          <ul className="lm-bullets">
            <li>
              <span>
                <b>Caixa com abertura, fechamento, sangria e suprimento</b>, e relatório por forma de pagamento.
              </span>
            </li>
            <li>
              <span>
                <b>Cancelamento com motivo e senha</b>. Estoque, comissão e cashback voltam sozinhos.
              </span>
            </li>
            <li>
              <span>
                <b>Desconto de equipe com teto por papel</b>, configurável pelo dono.
              </span>
            </li>
            <li>
              <span>
                <b>Cortesia vira custo real</b>, não sumiço: entra no relatório de uso interno.
              </span>
            </li>
            <li>
              <span>
                <b>Papéis sob medida</b>: o dono cria o cargo e marca o que ele enxerga no sistema.
              </span>
            </li>
          </ul>
        </div>

        <div style={{ display: "grid", gap: 18 }}>
          <div className="lm-dcard">
            <div className="lm-dcard-h">
              <span>Trilha do dia</span>
              <span>exemplo</span>
            </div>
            <ul className="lm-feed">
              {eventos.map((evento) => (
                <li key={evento.hora}>
                  <time>{evento.hora}</time>
                  <span>{evento.texto}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lm-dcard">
            <div className="lm-dcard-h">
              <span>Quem enxerga o quê</span>
              <span>exemplo</span>
            </div>
            <div className="lm-roles" role="group" aria-label="Escolha um papel">
              {papeis.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="lm-role"
                  aria-pressed={papel === item.id}
                  onClick={() => setPapel(item.id)}
                >
                  {item.nome}
                </button>
              ))}
            </div>
            <div className="lm-mods">
              {modulos.map((modulo) => (
                <span key={modulo} className="lm-mod" data-on={atual.ve.includes(modulo)}>
                  {modulo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
