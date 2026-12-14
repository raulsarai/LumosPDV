import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { JsonLd } from "@/components/landing/JsonLd";
import { SITE_URL } from "@/data/lumosData";
import "./landing.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const TITLE = "LumosPDV | Descubra o lucro real de cada venda";
const DESCRIPTION =
  "PDV, ERP e CRM que calculam o preço pelo custo real e mostram o lucro de cada venda: precificação pela margem, Curva ABC, CMV, cashback, estoque e controle de caixa.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "LumosPDV",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/lumos-logo-full.png", alt: "LumosPDV" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/lumos-logo-full.png"],
  },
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
    <html lang="pt-BR" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
