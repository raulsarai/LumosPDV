import { APP_LOGIN_URL, APP_REGISTER_URL } from "@/data/lumosData";

const links: [string, string][] = [
  ["#recursos", "Recursos"],
  ["#precificacao", "Precificação"],
  ["#agenda", "Agenda"],
  ["#catalogo", "Catálogo"],
  ["#para-quem", "Para quem"],
  ["#planos", "Planos"],
];

export function Header() {
  return (
    <header className="lm-header">
      <div className="lm-wrap lm-header-in">
        <a href="#topo" aria-label="LumosPDV, voltar ao topo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="lm-logo" src="/lumos-logo-header.png" alt="LumosPDV" />
        </a>

        <nav className="lm-nav" aria-label="Seções da página">
          {links.map(([href, rotulo]) => (
            <a key={href} href={href}>
              {rotulo}
            </a>
          ))}
        </nav>

        <div className="lm-header-cta">
          <a className="lm-link lm-hide-sm" href={APP_LOGIN_URL}>
            Entrar
          </a>
          <a className="lm-btn" href={APP_REGISTER_URL}>
            Testar grátis
          </a>
        </div>
      </div>
    </header>
  );
}
