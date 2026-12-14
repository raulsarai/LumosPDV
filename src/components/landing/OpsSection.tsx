export function OpsSection() {
  return (
    <section className="lm-section" id="operacao">
      <div className="lm-wrap">
        <span className="lm-eyebrow">Operação</span>
        <h2 className="lm-h2">
          Estoque, agenda, catálogo e promoção <em>no mesmo cérebro.</em>
        </h2>
        <p className="lm-lead">
          Quando tudo mora no mesmo sistema, a compra enxerga a venda, a promoção respeita a margem e a agenda
          sabe quem pagou o sinal.
        </p>

        <div className="lm-bento">
          <article className="lm-card">
            <span className="lm-tag">Estoque</span>
            <h3>O sistema avisa o que comprar, e quanto.</h3>
            <p>
              Mínimo por variação, giro dos últimos 90 dias e prazo de cada fornecedor viram uma sugestão de compra.
              Kits e insumos baixam junto com a venda, e as perdas viram relatório.
            </p>
            <div className="lm-mini">
              <div className="lm-row">
                <span>
                  Brilho labial · Cereja<small>estoque 2 · mínimo 6 · giro 0,6/dia · prazo 7 dias</small>
                </span>
                <span className="lm-pill lm-pill--warn">comprar 13</span>
              </div>
              <div className="lm-row">
                <span>
                  Kit presente<small>baixa os componentes na venda</small>
                </span>
                <span className="lm-pill lm-pill--ok">ok</span>
              </div>
            </div>
          </article>

          <article className="lm-card">
            <span className="lm-tag">Agenda</span>
            <h3>Horário garantido com sinal via PIX.</h3>
            <p>
              O cliente agenda pelo link, paga o sinal pelo Mercado Pago e o horário se confirma sozinho. A agenda
              espelha no Google Agenda e a lista de espera pode ser avisada quando alguém cancela.
            </p>
            <div className="lm-mini">
              <div className="lm-row">
                <span>
                  09:00 · Escova<small>sinal pago</small>
                </span>
                <span className="lm-pill lm-pill--ok">confirmado</span>
              </div>
              <div className="lm-row">
                <span>
                  10:30 · Coloração<small>aguardando o PIX</small>
                </span>
                <span className="lm-pill lm-pill--warn">pendente</span>
              </div>
              <div className="lm-row">
                <span>
                  14:00 · Manicure<small>vaga liberada por cancelamento</small>
                </span>
                <span className="lm-pill lm-pill--violet">lista de espera</span>
              </div>
            </div>
          </article>

          <article className="lm-card">
            <span className="lm-tag">Promoções</span>
            <h3>Desconto que não come a margem.</h3>
            <p>
              Promoção por percentual ou preço fixo, para uma variação, um produto ou uma categoria inteira. Tem piso
              de margem, teto de campanha, limite por venda e relatório de resultado.
            </p>
            <div className="lm-mini">
              <div className="lm-row">
                <span>
                  Brilho labial · Morango
                  <small>
                    <span className="lm-strike">R$ 24,90</span> por R$ 21,90
                  </small>
                </span>
                <span className="lm-pill lm-pill--ok">acima do piso</span>
              </div>
              <div className="lm-row">
                <span>
                  Pincel kabuki · P<small>desconto de 35% pretendido</small>
                </span>
                <span className="lm-pill lm-pill--bad">barrada pelo piso</span>
              </div>
            </div>
          </article>

          <article className="lm-card">
            <span className="lm-tag">Catálogo online</span>
            <h3>O pedido do Instagram cai na fila do caixa.</h3>
            <p>
              Uma vitrine pública com os seus produtos. Cada pedido entra direto na fila do PDV, onde você aceita,
              imprime e entrega. Nada de copiar mensagem de WhatsApp.
            </p>
            <div className="lm-mini">
              <div className="lm-row">
                <span>
                  Pedido do catálogo<small>2 itens · retirada na loja</small>
                </span>
                <span className="lm-pill lm-pill--warn">novo</span>
              </div>
              <div className="lm-row">
                <span>
                  Pedido do catálogo<small>1 item · aceito e impresso</small>
                </span>
                <span className="lm-pill lm-pill--ok">na fila</span>
              </div>
            </div>
          </article>
        </div>

        <div className="lm-skills" aria-label="Também incluído">
          <span className="lm-pill">Variações por cor, tamanho e sabor</span>
          <span className="lm-pill">Kits compostos</span>
          <span className="lm-pill">Insumos com ficha técnica</span>
          <span className="lm-pill">Fornecedores e custo por fornecedor</span>
          <span className="lm-pill">Entrada de mercadoria</span>
          <span className="lm-pill">Baixa de perdas</span>
          <span className="lm-pill">Comissões por venda</span>
          <span className="lm-pill">Impressão térmica</span>
        </div>
      </div>
    </section>
  );
}
