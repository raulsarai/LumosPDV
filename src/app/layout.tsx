import type { Metadata } from "next";
import StyledComponentsRegistry from "@/lib/styled-registry";

export const metadata: Metadata = {
  title: "LumosPDV | Pare de perder dinheiro no caixa, no estoque e nas faltas",
  description:
    "PDV, ERP e CRM integrados: feche o caixa no centavo, elimine rupturas de estoque e combos, receba sinal via PIX na agenda e acompanhe o lucro real com o LumosPDV.",
  icons: {
    icon: "/lumos-logo-header.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, backgroundColor: "#04081A" }}>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
