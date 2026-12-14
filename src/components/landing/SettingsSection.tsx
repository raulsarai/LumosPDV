"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

type Tema = "violeta" | "oceano" | "floresta" | "grafite";

const temas: Record<Tema, { nome: string; primaria: string; secundaria: string; fundo: string }> = {
  violeta: { nome: "Violeta", primaria: "#4a2ce0", secundaria: "#8f7bff", fundo: "#f6f6fa" },
  oceano: { nome: "Oceano", primaria: "#0f6fde", secundaria: "#33b6c9", fundo: "#f2f8fd" },
  floresta: { nome: "Floresta", primaria: "#0b8a5c", secundaria: "#7bbe3f", fundo: "#f2f9f4" },
  grafite: { nome: "Grafite", primaria: "#2f3448", secundaria: "#7d849c", fundo: "#f5f5f7" },
};

const cantos = ["reto", "padrao", "arredondado"] as const;

export function SettingsSection() {
  const [tema, setTema] = useState<Tema>("violeta");
  const [canto, setCanto] = useState<(typeof cantos)[number]>("padrao");
  const atual = temas[tema];
  const raio = canto === "reto" ? "2px" : canto === "arredondado" ? "22px" : "10px";

  const estilo = {
    "--p": atual.primaria,
    "--s": atual.secundaria,
    "--f": atual.fundo,
    "--r": raio,
  } as CSSProperties;

  return (
    <section className="lm-section lm-section--tint" id="configuracoes">
      <div className="lm-wrap lm-split">
        <div className="lm-sticky">
          <span className="lm-eyebrow">Configurações</span>
          <h2 className="lm-h2">O sistema com a cara da sua loja</h2>
          <p className="lm-lead">
            Logo, cores, cantos, textos do cupom, tela de login, formas de pagamento, limites de desconto e custos
            fixos da empresa. Tudo editável pelo dono, sem pedir alteração para ninguém.
          </p>

          <ul className="lm-list" style={{ marginTop: 24, maxWidth: 520 }}>
            <li>
              <span>Cores por família, com prévia antes de aplicar</span>
              <span className="lm-pill lm-pill--violet">tema</span>
            </li>
            <li>
              <span>Login próprio com logo, slogan e imagem de fundo</span>
              <span className="lm-pill">marca</span>
            </li>
            <li>
              <span>Custos fixos, impostos e taxa de cartão entram na precificação</span>
              <span className="lm-pill lm-pill--ok">margem</span>
            </li>
            <li>
              <span>Teto de desconto por papel e regras de autorização</span>
              <span className="lm-pill lm-pill--warn">equipe</span>
            </li>
          </ul>
        </div>

        <div className="lm-app" style={estilo}>
          <div className="lm-app-bar">
            <span className="lm-sample">Aparência e custos</span>
            <span className="lm-sample">prévia</span>
          </div>

          <div className="lm-app-body">
            <div className="lm-theme" style={{ background: atual.fundo }}>
              <div className="lm-theme-head" style={{ background: atual.primaria }}>
                <span className="lm-theme-logo">sua loja</span>
                <span className="lm-theme-dot" style={{ background: atual.secundaria }} />
              </div>
              <div className="lm-theme-body">
                <div className="lm-theme-card" style={{ borderRadius: raio }}>
                  <b>Preço sugerido</b>
                  <strong style={{ color: atual.primaria }}>R$ 55,32</strong>
                  <small>margem de 35% sobre a venda</small>
                </div>
                <button type="button" className="lm-theme-btn" style={{ background: atual.primaria, borderRadius: raio }}>
                  Finalizar venda
                </button>
              </div>
            </div>

            <div className="lm-ctrl" style={{ marginTop: 16 }}>
              <label>
                Tema
                <div className="lm-tabs">
                  {(Object.keys(temas) as Tema[]).map((chave) => (
                    <button
                      key={chave}
                      type="button"
                      className="lm-tab"
                      aria-pressed={tema === chave}
                      onClick={() => setTema(chave)}
                    >
                      {temas[chave].nome}
                    </button>
                  ))}
                </div>
              </label>
              <label>
                Cantos
                <div className="lm-tabs">
                  {cantos.map((opcao) => (
                    <button
                      key={opcao}
                      type="button"
                      className="lm-tab"
                      aria-pressed={canto === opcao}
                      onClick={() => setCanto(opcao)}
                    >
                      {opcao}
                    </button>
                  ))}
                </div>
              </label>
            </div>

            <div className="lm-box" style={{ marginTop: 16 }}>
              <h4>Custos fixos da empresa na conta do preço</h4>
              <ul className="lm-list">
                <li>
                  <span>Taxa de cartão</span>
                  <b>3,99%</b>
                </li>
                <li>
                  <span>Impostos</span>
                  <b>6,00%</b>
                </li>
                <li>
                  <span>Custo fixo rateado por venda</span>
                  <b>10,00%</b>
                </li>
                <li>
                  <span>Margem padrão de varejo</span>
                  <b>35,00%</b>
                </li>
              </ul>
              <p className="lm-sample" style={{ marginTop: 10 }}>
                Muda aqui, muda em todo preço sugerido do sistema.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
