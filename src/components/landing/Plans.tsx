"use client";

import { useState } from "react";
import { APP_REGISTER_URL, PRICING_PLANS } from "@/data/lumosData";
import { brl } from "./format";

export function Plans() {
  const [anual, setAnual] = useState(false);

  return (
    <section className="lm-section" id="planos">
      <div className="lm-wrap">
        <span className="lm-eyebrow">Planos</span>
        <h2 className="lm-h2">
          Escolha pelo tamanho do <em>seu balcão.</em>
        </h2>
        <p className="lm-lead">Todos os planos incluem a precificação pela margem real. O que muda é o quanto do negócio o sistema cobre.</p>

        <div className="lm-toggle" role="group" aria-label="Periodicidade da cobrança">
          <button type="button" aria-pressed={!anual} onClick={() => setAnual(false)}>
            Mensal
          </button>
          <button type="button" aria-pressed={anual} onClick={() => setAnual(true)}>
            Anual · 20% off
          </button>
        </div>

        <div className="lm-plans">
          {PRICING_PLANS.map((plano) => {
            const preco = anual ? plano.annualMonthlyPrice : plano.monthlyPrice;

            return (
              <article className={"lm-plan" + (plano.highlighted ? " lm-plan--hi" : "")} key={plano.id}>
                {plano.highlighted ? <span className="lm-ribbon">Recomendado</span> : null}
                <h3>{plano.name}</h3>
                <p>{plano.description}</p>
                <div className="lm-price">
                  R$ {preco} <small>/mês</small>
                </div>
                <div className="lm-year">{anual ? brl(plano.annualMonthlyPrice * 12, 0) + " cobrados por ano" : ""}</div>
                <ul className="lm-feat">
                  {plano.features.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a className={"lm-btn lm-btn--full" + (plano.highlighted ? "" : " lm-btn--ghost")} href={APP_REGISTER_URL}>
                  {plano.ctaLabel}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
