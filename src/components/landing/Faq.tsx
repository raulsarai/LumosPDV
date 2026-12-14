import { FAQ_ITEMS } from "@/data/lumosData";

export function Faq() {
  return (
    <section className="lm-section lm-section--tint" id="faq">
      <div className="lm-wrap">
        <span className="lm-eyebrow">Dúvidas</span>
        <h2 className="lm-h2">
          O que todo mundo pergunta <em>antes de testar.</em>
        </h2>

        <div className="lm-faq">
          {FAQ_ITEMS.map((item, indice) => (
            <details key={item.question} open={indice === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
