#!/usr/bin/env python3
# Limpa componentes antigos da landing e completa o .env.example. Rode na raiz do LumosPDV.
from pathlib import Path

raiz = Path.cwd()

if not (raiz / "package.json").exists():
    raise SystemExit("Rode na raiz do projeto (package.json nao encontrado).")

antigos = [
    "src/components/landing/HeroAndDemoSection.tsx",
    "src/components/landing/ConversionSections.tsx",
    "src/components/landing/LandingStyles.tsx",
]

for caminho in antigos:
    arquivo = raiz / caminho
    if arquivo.exists():
        arquivo.unlink()
        print("Removido:", caminho)

env = raiz / ".env.example"
atual = env.read_text(encoding="utf-8") if env.exists() else ""
linhas = [
    "NEXT_PUBLIC_SITE_URL=https://lumospdv.com.br",
    "NEXT_PUBLIC_SIGNUP_URL=",
    "NEXT_PUBLIC_WHATSAPP=",
    "NEXT_PUBLIC_CONTACT_EMAIL=",
    "NEXT_PUBLIC_PRIVACY_URL=",
    "NEXT_PUBLIC_TERMS_URL=",
]
faltando = [l for l in linhas if l.split("=")[0] not in atual]

if faltando:
    if atual and not atual.endswith("\n"):
        atual += "\n"
    env.write_text(atual + "\n".join(faltando) + "\n", encoding="utf-8")
    print("Atualizado: .env.example")

Path(__file__).unlink()
print("Pronto. O script se removeu. Rode: npm run build")
