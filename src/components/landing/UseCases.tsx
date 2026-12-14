import { USE_CASES } from "@/data/lumosData";

const grupos: { id: "Loja" | "Serviço" | "Revenda"; titulo: string; texto: string }[] = [
  { id: "Loja", titulo: "Lojas", texto: "Balcão, estoque com variação e catálogo online." },
  { id: "Serviço", titulo: "Serviços", texto: "Agenda, profissional, sinal e comissão." },
  { id: "Revenda", titulo: "Revenda", texto: "Varejo e atacado com margem separada." },
];

export function UseCases() {
  return (
    <section className="lm-section" id="para-quem">
      <div className="lm-wrap">
        <div className="lm-center">
          <span className="lm-eyebrow">Para quem é</span>
          <h2 className="lm-h2">Um sistema, vários tipos de negócio</h2>
          <p className="lm-lead">
            Do quiosque com um caixa à clínica com equipe e agenda. A lógica é a mesma: custo real, preço certo e
            cada venda registrada.
          </p>
        </div>

        {grupos.map((grupo) => (
          <div className="lm-group" key={grupo.id}>
            <div className="lm-group-head">
              <h3>{grupo.titulo}</h3>
              <p>{grupo.texto}</p>
            </div>
            <div className="lm-uses">
              {USE_CASES.filter((item) => item.grupo === grupo.id).map((item) => (
                <article className="lm-use" key={item.title}>
                  <span className="lm-use-mark">{grupo.id}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
