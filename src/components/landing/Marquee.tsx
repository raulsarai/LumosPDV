import { MARQUEE_ITEMS } from "@/data/lumosData";

export function Marquee() {
  const itens = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="lm-marquee" aria-hidden="true">
      <div className="lm-marquee-track">
        {itens.map((item, indice) => (
          <span key={item + indice}>{item}</span>
        ))}
      </div>
    </div>
  );
}
