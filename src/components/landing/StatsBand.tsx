import { STATS } from "@/data/lumosData";

export function StatsBand() {
  return (
    <section className="lm-stats">
      <div className="lm-wrap">
        <div className="lm-stats-grid">
          {STATS.map((item) => (
            <div className="lm-stat" key={item.rotulo}>
              <b>{item.valor}</b>
              <span>{item.rotulo}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
