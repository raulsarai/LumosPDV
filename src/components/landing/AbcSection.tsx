"use client";

import { useMemo, useState } from "react";
import { brl, numero, pct } from "./format";

type Criterio = "faturamento" | "lucro" | "quantidade";
type Classe = "A" | "B" | "C";

const produtos: { nome: string; faturamento: number; lucro: number; quantidade: number }[] = [
  { nome: "Corrente prata", faturamento: 3980, lucro: 1710, quantidade: 96 },
  { nome: "Brilho labial morango", faturamento: 3412, lucro: 1560, quantidade: 142 },
  { nome: "Presilha preta", faturamento: 2870, lucro: 940, quantidade: 210 },
  { nome: "Pincel kabuki P", faturamento: 2215, lucro: 1105, quantidade: 58 },
  { nome: "Esponja rosa", faturamento: 1640, lucro: 390, quantidade: 164 },
  { nome: "Brinco argola dourado", faturamento: 1388, lucro: 710, quantidade: 47 },
  { nome: "Base líquida 30 ml", faturamento: 1210, lucro: 205, quantidade: 22 },
  { nome: "Espelho de bolsa", faturamento: 880, lucro: 420, quantidade: 40 },
  { nome: "Batom matte nude", faturamento: 760, lucro: 330, quantidade: 31 },
  { nome: "Pulseira trançada", faturamento: 540, lucro: 90, quantidade: 36 },
  { nome: "Sombra quarteto", faturamento: 410, lucro: 150, quantidade: 12 },
  { nome: "Colar choker", faturamento: 295, lucro: 40, quantidade: 15 },
];

const criterios: { id: Criterio; rotulo: string }[] = [
  { id: "faturamento", rotulo: "Faturamento" },
  { id: "lucro", rotulo: "Lucro" },
  { id: "quantidade", rotulo: "Quantidade" },
];

function classificar(criterio: Criterio, limiteA: number, limiteB: number) {
  const ordenados = [...produtos].sort((a, b) => b[criterio] - a[criterio]);
  const total = ordenados.reduce((soma, item) => soma + item[criterio], 0);
  let acumulado = 0;

  return ordenados.map((item) => {
    const antes = acumulado;
    const parte = (item[criterio] / total) * 100;

    acumulado += parte;

    const classe: Classe = antes < limiteA ? "A" : antes < limiteB ? "B" : "C";

    return { ...item, valor: item[criterio], parte, acumulado: Math.min(100, acumulado), classe };
  });
}

function posicao(criterio: Criterio, nome: string) {
  const ordem = [...produtos].sort((a, b) => b[criterio] - a[criterio]);
  return ordem.findIndex((item) => item.nome === nome) + 1;
}

export function AbcSection() {
  const [criterio, setCriterio] = useState<Criterio>("faturamento");
  const [limiteA, setLimiteA] = useState(80);
  const [limiteB, setLimiteB] = useState(95);

  const itens = useMemo(() => classificar(criterio, limiteA, limiteB), [criterio, limiteA, limiteB]);
  const total = itens.reduce((soma, item) => soma + item.valor, 0);

  const resumo = (["A", "B", "C"] as Classe[]).map((classe) => {
    const grupo = itens.filter((item) => item.classe === classe);
    const valor = grupo.reduce((soma, item) => soma + item.valor, 0);

    return {
      classe,
      quantidade: grupo.length,
      pctItens: (grupo.length / itens.length) * 100,
      pctValor: total > 0 ? (valor / total) * 100 : 0,
    };
  });

  const maiorQueda = produtos
    .map((item) => ({
      nome: item.nome,
      queda: posicao("lucro", item.nome) - posicao("faturamento", item.nome),
      porFaturamento: posicao("faturamento", item.nome),
      porLucro: posicao("lucro", item.nome),
    }))
    .sort((a, b) => b.queda - a.queda)[0];

  const largura = 640;
  const altura = 250;
  const margemX = 34;
  const margemTopo = 14;
  const base = altura - 36;
  const areaY = base - margemTopo;
  const passo = (largura - margemX * 2) / itens.length;
  const maior = Math.max(...itens.map((item) => item.valor));
  const pontos = itens
    .map((item, indice) => {
      const x = margemX + passo * indice + passo / 2;
      const y = base - (item.acumulado / 100) * areaY;
      return x + "," + y;
    })
    .join(" ");

  const formatar = (valor: number) => (criterio === "quantidade" ? numero(valor) + " un." : brl(valor, 0));

  return (
    <section className="lm-section" id="abc">
      <div className="lm-wrap lm-split lm-split--rev">
        <div className="lm-app">
          <div className="lm-app-bar">
            <span className="lm-dots3" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <div className="lm-tabs" role="group" aria-label="Critério da curva ABC">
              {criterios.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="lm-tab"
                  aria-pressed={criterio === item.id}
                  onClick={() => setCriterio(item.id)}
                >
                  {item.rotulo}
                </button>
              ))}
            </div>
            <span className="lm-sample">dados de exemplo</span>
          </div>

          <div className="lm-app-body">
            <div className="lm-ctrl">
              <label>
                Classe A até {limiteA}%
                <input
                  type="range"
                  min={50}
                  max={90}
                  step={5}
                  value={limiteA}
                  onChange={(evento) => {
                    const valor = Number(evento.target.value);
                    setLimiteA(valor);
                    if (limiteB < valor + 5) setLimiteB(Math.min(100, valor + 5));
                  }}
                />
              </label>
              <label>
                Classe B até {limiteB}%
                <input
                  type="range"
                  min={55}
                  max={100}
                  step={5}
                  value={limiteB}
                  onChange={(evento) => setLimiteB(Math.max(Number(evento.target.value), limiteA + 5))}
                />
              </label>
            </div>

            <svg
              className="lm-abc-svg"
              viewBox={"0 0 " + largura + " " + altura}
              role="img"
              aria-label="Gráfico da Curva ABC: barras por produto e linha do percentual acumulado"
            >
              {[0, 50, 100].map((marca) => (
                <g key={marca}>
                  <line
                    x1={margemX}
                    x2={largura - margemX}
                    y1={base - (marca / 100) * areaY}
                    y2={base - (marca / 100) * areaY}
                    stroke="#15122b"
                    strokeOpacity="0.15"
                  />
                  <text x={4} y={base - (marca / 100) * areaY + 3}>
                    {marca}%
                  </text>
                </g>
              ))}

              {itens.map((item, indice) => {
                const x = margemX + passo * indice + passo * 0.14;
                const alturaBarra = (item.valor / maior) * (areaY * 0.82);

                return (
                  <g key={item.nome}>
                    <rect
                      className={"abc-" + item.classe}
                      x={x}
                      y={base - alturaBarra}
                      width={passo * 0.72}
                      height={alturaBarra}
                      stroke="#15122b"
                      strokeWidth="1.2"
                      rx="2"
                    />
                    <text x={x + passo * 0.36} y={base + 14} textAnchor="middle">
                      {indice + 1}
                    </text>
                  </g>
                );
              })}

              <polyline points={pontos} fill="none" stroke="#5b46e8" strokeWidth="2.5" strokeLinejoin="round" />
              {itens.map((item, indice) => (
                <circle
                  key={"p" + item.nome}
                  cx={margemX + passo * indice + passo / 2}
                  cy={base - (item.acumulado / 100) * areaY}
                  r="3.5"
                  fill="#fffdf8"
                  stroke="#5b46e8"
                  strokeWidth="2"
                />
              ))}
              <line
                x1={margemX}
                x2={largura - margemX}
                y1={base - (limiteA / 100) * areaY}
                y2={base - (limiteA / 100) * areaY}
                stroke="#12875a"
                strokeDasharray="5 4"
              />
              <line
                x1={margemX}
                x2={largura - margemX}
                y1={base - (limiteB / 100) * areaY}
                y2={base - (limiteB / 100) * areaY}
                stroke="#b88700"
                strokeDasharray="5 4"
              />
            </svg>

            <div className="lm-abc-summary">
              {resumo.map((item) => (
                <div key={item.classe}>
                  <span className={"lm-pill " + (item.classe === "A" ? "lm-pill--ok" : item.classe === "B" ? "lm-pill--warn" : "")}>
                    Classe {item.classe}
                  </span>
                  <b>{pct(item.pctValor, 0)}</b>
                  <small>
                    do total · {item.quantidade} {item.quantidade === 1 ? "item" : "itens"} ({pct(item.pctItens, 0)} do mix)
                  </small>
                </div>
              ))}
            </div>

            <ul className="lm-list" style={{ marginTop: 14 }}>
              {itens.slice(0, 5).map((item, indice) => (
                <li key={item.nome}>
                  <span>
                    {indice + 1}. {item.nome}
                  </span>
                  <span>
                    <b>{formatar(item.valor)}</b>{" "}
                    <span className={"lm-pill " + (item.classe === "A" ? "lm-pill--ok" : item.classe === "B" ? "lm-pill--warn" : "")}>
                      {item.classe}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            {maiorQueda && maiorQueda.queda > 0 ? (
              <div className="lm-insight">
                <b>{maiorQueda.nome}</b> é o {maiorQueda.porFaturamento}º em faturamento, mas só o{" "}
                {maiorQueda.porLucro}º em lucro. Venda grande não é venda boa.
              </div>
            ) : null}
          </div>
        </div>

        <div className="lm-sticky">
          <span className="lm-eyebrow">Curva ABC</span>
          <h2 className="lm-h2">
            Poucos itens pagam <em>a conta</em> de todos.
          </h2>
          <p className="lm-lead">
            Rankeie produtos ou variações por faturamento, lucro ou quantidade e veja a classe A (os que carregam o
            resultado), a B e a longa cauda C. Os limites de 80% e 95% são só o ponto de partida: você ajusta.
          </p>
          <ul className="lm-list" style={{ marginTop: 22, maxWidth: 520 }}>
            <li>
              <span>Mexa nos controles ao lado e veja a classificação mudar. A mesma lógica roda nos seus dados.</span>
            </li>
            <li>
              <span>Troque o critério para <b>lucro</b> e descubra quem vende muito e sobra pouco.</span>
            </li>
            <li>
              <span>Vale para produto ou variação (cor, tamanho, sabor).</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
