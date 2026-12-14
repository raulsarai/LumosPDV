import { APP_LOGIN_URL, PRIVACY_URL, TERMS_URL } from "@/data/lumosData";

export function Footer() {
  return (
    <footer className="lm-footer">
      <div className="lm-wrap lm-foot">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="lm-logo" src="/lumos-logo-header.png" alt="LumosPDV" />
          <p style={{ margin: "10px 0 0" }}>LumosPDV · Sua gestão, tudo em um só lugar.</p>
        </div>

        <nav aria-label="Rodapé">
          <a href={APP_LOGIN_URL}>Entrar</a>
          <a href="#planos">Planos</a>
          <a href="#faq">Dúvidas</a>
          {TERMS_URL ? <a href={TERMS_URL}>Termos de uso</a> : null}
          {PRIVACY_URL ? <a href={PRIVACY_URL}>Política de privacidade</a> : null}
        </nav>
      </div>
    </footer>
  );
}
