const margens = [20, 30, 40, 50];

const explicacoes: { tag: string; titulo: string; texto: string }[] = [
  {
    tag: "01 · Custo",
    titulo: "O custo é o de verdade",
    texto:
      "Compra, frete e embalagem divididos pela quantidade, mais o custo dos insumos de cada unidade. O insumo vem da embalagem: preço ÷ quantidade.",
  },
  {
    tag: "02 · Margem",
    titulo: "Margem sobre o preço de venda",
    texto:
      "Cartão, imposto, custo fixo e lucro são percentuais do preço que o cliente paga. É a conta que bate com o extrato.",
  },
  {
    tag: "03 · Canal",
    titulo: "Varejo e atacado, dois preços",
    texto:
      "Cada produto tem margem de varejo e de atacado. O sistema sugere os dois preços e mostra a diferença para o que você cobra hoje.",
  },
  {
    tag: "04 · Ação",
    titulo: "Aplicar o preço sugerido",
    texto:
      "Um clique leva o preço calculado para o produto. Mudou o fornecedor ou o frete? O custo muda, a sugestão acompanha.",
  },
];

export function PricingSection() {
  return (
    <section className="lm-section" id="precificacao">
      <div className="lm-wrap">
        <div className="lm-center">
          <span className="lm-eyebrow">Precificação</span>
          <h2 className="lm-h2">A tela que tira o achismo do preço</h2>
          <p className="lm-lead">
            No Lumos, tudo começa pela precificação. O preço que você cadastra é o mesmo que aparece no caixa e
            alimenta os relatórios de lucro.
          </p>
        </div>

        <div className="lm-bento">
          {explicacoes.map((item) => (
            <article className="lm-card" key={item.tag}>
              <span className="lm-tag">{item.tag}</span>
              <h3>{item.titulo}</h3>
              <p>{item.texto}</p>
            </article>
          ))}
        </div>

        <div className="lm-split lm-split--rev" style={{ marginTop: 64 }}>
          <div className="lm-app">
            <div className="lm-app-bar">
              <span className="lm-dots3" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="lm-sample">Markup × margem</span>
            </div>
            <div className="lm-app-body">
              <ul className="lm-list">
                <li>
                  <span>
                    <b>Margem desejada</b>
                  </span>
                  <span>
                    <b>Markup necessário</b>
                  </span>
                </li>
                {margens.map((margem) => (
                  <li key={margem}>
                    <span>{margem}% do preço</span>
                    <b>{((margem / (100 - margem)) * 100).toFixed(1).replace(".", ",")}% sobre o custo</b>
                  </li>
                ))}
              </ul>
              <p className="lm-sample" style={{ marginTop: 14 }}>
                Antes de cartão, imposto e custo fixo. Com eles, o markup sobe ainda mais.
              </p>
            </div>
          </div>

          <div>
            <h3 className="lm-h2" style={{ fontSize: "clamp(26px,3.2vw,38px)", maxWidth: "20ch" }}>
              Quer 40% de lucro? Some 67% ao custo, no mínimo.
            </h3>
            <p className="lm-lead">
              É por isso que tanta loja vende bem e termina o mês no zero a zero. O Lumos faz essa conta por produto,
              por variação e por canal, e mostra a diferença entre o preço que você pratica e o sugerido.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
