import { APP_REGISTER_URL, TRIAL_LABEL, TRIAL_NOTE } from "@/data/lumosData";

const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP || "").replace(/\D/g, "");
const CONTACT_EMAIL = (process.env.NEXT_PUBLIC_CONTACT_EMAIL || "").trim();

export function FinalCta() {
  return (
    <section className="lm-final" id="comecar">
      <div className="lm-wrap">
        <h2>
          Na próxima venda, saiba <em>quanto sobrou</em>
        </h2>
        <p>
          Coloque o seu custo, a sua margem e as suas taxas no Lumos e veja o preço que fecha a conta. {TRIAL_NOTE}
        </p>
        <a className="lm-btn" href={APP_REGISTER_URL}>
          {TRIAL_LABEL}
        </a>

        {WHATSAPP || CONTACT_EMAIL ? (
          <span className="lm-final-alt">
            Prefere conversar?{" "}
            {WHATSAPP ? (
              <a href={"https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Olá! Quero conhecer o LumosPDV.")}>
                Fale com a gente no WhatsApp
              </a>
            ) : null}
            {WHATSAPP && CONTACT_EMAIL ? " ou " : null}
            {CONTACT_EMAIL ? <a href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a> : null}
          </span>
        ) : null}
      </div>
    </section>
  );
}
