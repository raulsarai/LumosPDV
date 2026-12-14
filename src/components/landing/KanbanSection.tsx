"use client";

import { useState } from "react";
import { brl } from "./format";

type Etapa = "novo" | "separacao" | "pronto" | "faturado";

type Pedido = {
  id: string;
  numero: number;
  cliente: string;
  entrega: string;
  total: number;
  itens: string;
  etapa: Etapa;
  reserva: string;
};

const colunas: { id: Etapa; titulo: string; dica: string }[] = [
  { id: "novo", titulo: "Novo", dica: "chegou do catálogo" },
  { id: "separacao", titulo: "Em separação", dica: "estoque reservado" },
  { id: "pronto", titulo: "Pronto", dica: "cliente avisado" },
  { id: "faturado", titulo: "Faturado", dica: "virou venda no PDV" },
];

const pedidosIniciais: Pedido[] = [
  { id: "p1", numero: 482, cliente: "Marina Alves", entrega: "Retirada", total: 148.9, itens: "2 itens", etapa: "novo", reserva: "reserva 24h" },
  { id: "p2", numero: 481, cliente: "Camila Duarte", entrega: "Entrega", total: 279.7, itens: "3 itens", etapa: "novo", reserva: "reserva 24h" },
  { id: "p3", numero: 480, cliente: "Bruna Lima", entrega: "Retirada", total: 89.9, itens: "1 item", etapa: "separacao", reserva: "separando" },
  { id: "p4", numero: 479, cliente: "Ana Beatriz", entrega: "Retirada", total: 212.4, itens: "2 itens", etapa: "pronto", reserva: "avisada" },
  { id: "p5", numero: 478, cliente: "Gabriela Nunes", entrega: "Entrega", total: 64.9, itens: "1 item", etapa: "faturado", reserva: "baixa no estoque" },
];

const proxima: Record<Etapa, Etapa | null> = {
  novo: "separacao",
  separacao: "pronto",
  pronto: "faturado",
  faturado: null,
};

const rotuloAcao: Record<Etapa, string> = {
  novo: "Separar",
  separacao: "Marcar pronto",
  pronto: "Faturar no PDV",
  faturado: "",
};

export function KanbanSection() {
  const [pedidos, setPedidos] = useState<Pedido[]>(pedidosIniciais);

  function avancar(id: string) {
    setPedidos((atual) =>
      atual.map((pedido) => {
        if (pedido.id !== id) return pedido;

        const destino = proxima[pedido.etapa];

        return destino ? { ...pedido, etapa: destino } : pedido;
      }),
    );
  }

  return (
    <section className="lm-section" id="catalogo">
      <div className="lm-wrap">
        <div className="lm-center">
          <span className="lm-eyebrow">Catálogo e pedidos</span>
          <h2 className="lm-h2">O pedido do Instagram cai na fila do caixa</h2>
          <p className="lm-lead">
            Vitrine pública com os seus produtos, estoque reservado no pedido e um quadro por etapa: novo, em
            separação, pronto e faturado. Faturar abre o pedido no PDV, e a baixa no estoque acontece uma vez só.
          </p>
        </div>

        <div className="lm-kanban" aria-label="Quadro de pedidos do catálogo">
          {colunas.map((coluna) => {
            const lista = pedidos.filter((pedido) => pedido.etapa === coluna.id);

            return (
              <div className="lm-kcol" key={coluna.id}>
                <div className="lm-kcol-head">
                  <b>{coluna.titulo}</b>
                  <span>{lista.length}</span>
                </div>
                <p className="lm-kcol-hint">{coluna.dica}</p>

                {lista.map((pedido) => (
                  <article className="lm-kcard" key={pedido.id}>
                    <div className="lm-kcard-top">
                      <b>#{pedido.numero}</b>
                      <span>{brl(pedido.total)}</span>
                    </div>
                    <p>
                      {pedido.cliente}
                      <span>
                        {pedido.itens} · {pedido.entrega}
                      </span>
                    </p>
                    <div className="lm-kcard-foot">
                      <small>{pedido.reserva}</small>
                      {proxima[pedido.etapa] ? (
                        <button type="button" onClick={() => avancar(pedido.id)}>
                          {rotuloAcao[pedido.etapa]} →
                        </button>
                      ) : (
                        <small style={{ color: "var(--mint)" }}>concluído</small>
                      )}
                    </div>
                  </article>
                ))}

                {lista.length === 0 ? <p className="lm-kempty">nada aqui</p> : null}
              </div>
            );
          })}
        </div>

        <div className="lm-chips" style={{ marginTop: 22 }}>
          <span className="lm-pill lm-pill--ok">estoque reservado no pedido</span>
          <span className="lm-pill">reserva com prazo renovável</span>
          <span className="lm-pill">aviso no WhatsApp por etapa</span>
          <span className="lm-pill lm-pill--violet">cancelamento com motivo</span>
          <span className="lm-pill">retirada ou entrega</span>
        </div>
      </div>
    </section>
  );
}
