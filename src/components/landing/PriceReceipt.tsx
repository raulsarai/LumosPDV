"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { brl, pct } from "./format";

function lerNumero(texto: string) {
  const valor = Number(texto);
  return Number.isFinite(valor) && valor >= 0 ? valor : 0;
}

type CampoProps = {
  rotulo: string;
  valor: number;
  aoMudar: (valor: number) => void;
};

function Campo({ rotulo, valor, aoMudar }: CampoProps) {
  return (
    <input
      className="lm-rin"
      type="number"
      inputMode="decimal"
      min={0}
      step={0.01}
      value={valor}
      aria-label={rotulo}
      onChange={(evento) => aoMudar(lerNumero(evento.target.value))}
    />
  );
}

function Linha({
  rotulo,
  valor,
  campo,
}: {
  rotulo: string;
  valor: string;
  campo: React.ReactNode;
}) {
  return (
    <div className="lm-rrow">
      <span>{rotulo}</span>
      {campo}
      <span className="lm-rval">{valor}</span>
    </div>
  );
}

export function PriceReceipt() {
  const [custo, setCusto] = useState(24.9);
  const [cartao, setCartao] = useState(3.99);
  const [impostos, setImpostos] = useState(6);
  const [fixo, setFixo] = useState(10);
  const [margem, setMargem] = useState(35);

  const embutidosPct = cartao + impostos + fixo;
  const soma = embutidosPct + margem;
  const divisor = 1 - soma / 100;
  const valido = divisor > 0.02 && custo > 0;
  const preco = valido ? custo / divisor : 0;

  const vCartao = (preco * cartao) / 100;
  const vImpostos = (preco * impostos) / 100;
  const vFixo = (preco * fixo) / 100;
  const vLucro = (preco * margem) / 100;

  const ingenuo = custo * (1 + margem / 100);
  const lucroIngenuo = ingenuo - custo - (ingenuo * embutidosPct) / 100;
  const margemIngenua = ingenuo > 0 ? (lucroIngenuo / ingenuo) * 100 : 0;

  const segmentos: { nome: string; largura: number; cor: string }[] = [
    { nome: "Custo", largura: valido ? divisor * 100 : 0, cor: "#a7a2c2" },
    { nome: "Cartão", largura: valido ? cartao : 0, cor: "#e5b700" },
    { nome: "Impostos", largura: valido ? impostos : 0, cor: "#d43a5e" },
    { nome: "Custo fixo", largura: valido ? fixo : 0, cor: "#2a178f" },
    { nome: "Lucro", largura: valido ? margem : 0, cor: "#0b8a5c" },
  ];

  return (
    <div>
      <div className="lm-receipt-wrap">
        <div className="lm-receipt">
          <div className="lm-rhead">
            <strong>Calculadora de preço</strong>
            <span>edite os valores</span>
          </div>

          <Linha
            rotulo="Custo unitário (R$)"
            valor={brl(custo)}
            campo={<Campo rotulo="Custo unitário em reais" valor={custo} aoMudar={setCusto} />}
          />
          <Linha
            rotulo="Taxa de cartão (%)"
            valor={valido ? brl(vCartao) : "—"}
            campo={<Campo rotulo="Taxa de cartão em percentual" valor={cartao} aoMudar={setCartao} />}
          />
          <Linha
            rotulo="Impostos (%)"
            valor={valido ? brl(vImpostos) : "—"}
            campo={<Campo rotulo="Impostos em percentual" valor={impostos} aoMudar={setImpostos} />}
          />
          <Linha
            rotulo="Custo fixo rateado (%)"
            valor={valido ? brl(vFixo) : "—"}
            campo={<Campo rotulo="Custo fixo rateado em percentual" valor={fixo} aoMudar={setFixo} />}
          />
          <Linha
            rotulo="Margem de lucro desejada (%)"
            valor={valido ? brl(vLucro) : "—"}
            campo={<Campo rotulo="Margem de lucro desejada em percentual" valor={margem} aoMudar={setMargem} />}
          />

          <div className="lm-rtotal">
            <span>Preço de venda</span>
            <b>{valido ? brl(preco) : "—"}</b>
          </div>

          <div className="lm-stack" aria-hidden="true">
            {segmentos.map((segmento) => (
              <i key={segmento.nome} style={{ width: segmento.largura + "%", background: segmento.cor }} />
            ))}
          </div>
          <div className="lm-legend">
            {segmentos.map((segmento) => (
              <span key={segmento.nome} style={{ "--c": segmento.cor } as CSSProperties}>
                {segmento.nome}
              </span>
            ))}
          </div>

          {valido ? (
            <div className="lm-warn">
              Só somando <b>{pct(margem, 0)}</b> ao custo você cobraria <b>{brl(ingenuo)}</b> e ficaria com{" "}
              <b>{pct(margemIngenua)}</b> de lucro real, não {pct(margem, 0)}.
            </div>
          ) : (
            <div className="lm-warn">
              Custos e margem somam {pct(soma, 0)} do preço. Reduza algum percentual para a conta fechar.
            </div>
          )}
        </div>
      </div>
      <p className="lm-formula">preço = custo ÷ (1 − cartão − impostos − custo fixo − margem)</p>
    </div>
  );
}
